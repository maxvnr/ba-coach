// Loading, saving, migrating and backing up progress.
// - State per course lives in IndexedDB under "state:<courseId>"; reviews in the revlog store.
// - First start after the IndexedDB switch: the old localStorage progress ("bacoach.v1",
//   with ids like W04/N19) is converted once to semantic ids, its answer history becomes
//   revlog entries, and the old key is left untouched as an extra safety net.
import { kvGet, kvSet, revlogAddMany, revlogAll, revlogReplace } from "./db.js";
import { LEGACY_IDS, BY_ID } from "./course.js";

const LEGACY_LS_KEY = "bacoach.v1";
const stateKey = (courseId) => `state:${courseId}`;
const migratedKey = (courseId) => `migrated-localstorage:${courseId}`;

/** Map item keys from legacy authoring ids (W04, N19) to semantic ids; unknown ids are kept aside, never dropped. */
export function remapItems(items = {}) {
  const out = {};
  const orphans = {};
  for (const [id, p] of Object.entries(items)) {
    const nid = BY_ID[id] ? id : LEGACY_IDS[id];
    if (nid && BY_ID[nid]) out[nid] = p;
    else orphans[id] = p;
  }
  return { items: out, orphans };
}

/** Review-log entries keep the id they were written with; read them under the current id. */
async function loadRevlog(courseId) {
  const rl = await revlogAll(courseId);
  return rl.map((e) => (e.questionId && !BY_ID[e.questionId] && LEGACY_IDS[e.questionId] ? { ...e, questionId: LEGACY_IDS[e.questionId] } : e));
}

/** Old per-item histories → append-only revlog entries (cbm unknown for old answers). */
export function historyToRevlog(items, courseId) {
  const entries = [];
  for (const [questionId, p] of Object.entries(items)) {
    for (const h of p.history || []) {
      if (!h || typeof h.ts !== "number") continue;
      entries.push({
        ts: h.ts, courseId, questionId, correct: !!h.exact, score: h.score ?? (h.exact ? 1 : 0),
        cbm: h.cbm ?? null, responseTimeSec: h.sec ?? h.rt ?? null, selectedOptions: h.selected ?? null,
        mock: !!h.mock, migrated: true,
      });
    }
  }
  return entries.sort((a, b) => a.ts - b.ts);
}

/** Returns { state, revlog, migratedFrom } for a course. */
export async function loadPersisted(courseId, defaultState) {
  const stored = await kvGet(stateKey(courseId));
  if (stored && typeof stored === "object") {
    const { items, orphans } = remapItems(stored.items);
    const state = { ...defaultState(), ...stored, items, orphans: { ...(stored.orphans || {}), ...orphans } };
    return { state, revlog: await loadRevlog(courseId), migratedFrom: null };
  }
  let legacy = null;
  if (!(await kvGet(migratedKey(courseId)))) {
    try { legacy = JSON.parse(localStorage.getItem(LEGACY_LS_KEY)); } catch { legacy = null; }
  }
  if (legacy && typeof legacy === "object" && courseId === "business-analytics") {
    const { items, orphans } = remapItems(legacy.items);
    const state = {
      ...defaultState(), ...legacy, items, orphans,
      totalAnswered: Number.isFinite(legacy.totalAnswered) ? legacy.totalAnswered : Number.isFinite(legacy.step) ? legacy.step : 0,
      round: null, // old rounds hold old ids
    };
    delete state.step;
    const revlog = historyToRevlog(items, courseId);
    await revlogAddMany(revlog);
    await kvSet(stateKey(courseId), state);
    await kvSet(migratedKey(courseId), { at: Date.now(), items: Object.keys(items).length, reviews: revlog.length });
    return { state, revlog: await loadRevlog(courseId), migratedFrom: { items: Object.keys(items).length, reviews: revlog.length } };
  }
  return { state: defaultState(), revlog: await loadRevlog(courseId), migratedFrom: null };
}

let saveTimer = null;
let pending = null;
/** Debounced save (250 ms); errors are logged, never thrown. */
export function saveState(courseId, state) {
  pending = state;
  clearTimeout(saveTimer);
  saveTimer = setTimeout(() => { kvSet(stateKey(courseId), pending); }, 250);
}
export function flushState(courseId) {
  if (pending) { clearTimeout(saveTimer); return kvSet(stateKey(courseId), pending); }
  return Promise.resolve(true);
}

export function exportBackup(courseId, state, revlog) {
  const data = { app: "ba-coach", format: 3, exportedAt: new Date().toISOString(), courseId, state, revlog };
  const blob = new Blob([JSON.stringify(data)], { type: "application/json" });
  const a = document.createElement("a");
  a.href = URL.createObjectURL(blob);
  a.download = `ba-coach-backup-${courseId}-${new Date().toISOString().slice(0, 16).replace(/[:T]/g, "-")}.json`;
  document.body.appendChild(a);
  a.click();
  a.remove();
  setTimeout(() => URL.revokeObjectURL(a.href), 1000);
}

/** Parse and validate a backup file. Throws with a readable message when it is not a BA Coach backup. */
export async function readBackup(file, courseId) {
  const data = JSON.parse(await file.text());
  if (data?.app !== "ba-coach" || typeof data.state !== "object") throw new Error("Dit is geen BA Coach-back-up.");
  if (data.courseId && data.courseId !== courseId) throw new Error(`Deze back-up hoort bij vak '${data.courseId}', niet bij '${courseId}'.`);
  return data;
}

export async function restoreBackup(courseId, data, defaultState) {
  const { items, orphans } = remapItems(data.state.items);
  const state = { ...defaultState(), ...data.state, items, orphans };
  const revlog = (Array.isArray(data.revlog) ? data.revlog : historyToRevlog(items, courseId)).map((e) => ({ ...e, courseId }));
  await revlogReplace(courseId, revlog);
  await kvSet(stateKey(courseId), state);
  await kvSet(migratedKey(courseId), { at: Date.now(), restored: true });
  return { state, revlog };
}
