// Question bank + progress in localStorage. Everything is static and local.
// The scheduling rules live in schedule.js (pure functions, testable without a browser).
import bank from "../../data/ba_questions.json";
import * as S from "./schedule.js";

export const QUESTIONS = bank.questions;
export const BY_ID = Object.fromEntries(QUESTIONS.map((q) => [q.id, q]));
export const MODULES = bank.modules;
export const MODULE_NAMES = bank.module_names;

const KEY = "bacoach.v1"; // same key as before: old progress is migrated in place
const STATE_VERSION = 2;

export const FILTERS = [
  ["all", "Alles"],
  ["wooclap", "Wooclap 37"],
  ["L01-L02", "L01–L02"],
  ["L03", "L03"],
  ["L04", "L04"],
  ["L05", "L05"],
  ["L06-L07", "L06–L07 Process Mining"],
  ["Papers", "Papers"],
  ["calc", "Alle rekenvragen"],
];

export function inFilter(q, f) {
  if (f === "all") return true;
  if (f === "wooclap") return q.source === "Wooclap";
  if (f === "calc") return q.calc;
  return q.module === f;
}

export const poolFor = (filter) => QUESTIONS.filter((q) => inFilter(q, filter));
export const isMulti = (q) => q.type === "multi";

/** Next Thursday 12:00 (the exam), or today if it is Thursday before noon. */
function defaultExamTime() {
  const d = new Date();
  d.setHours(12, 0, 0, 0);
  while (d.getDay() !== 4 || d.getTime() < Date.now()) d.setDate(d.getDate() + 1);
  return d.getTime();
}

export function defaultState() {
  return {
    v: STATE_VERSION, items: {}, totalAnswered: 0, examAt: defaultExamTime(), filter: "all", mockHistory: [],
    interleave: true, dueOnly: false, round: null, sinceMaintenance: 0,
  };
}

/** v1 → v2: answer counter renamed, items get explicit status/nextDueAt/sessionsPassed/lapseCount. */
function migrate(raw) {
  const s = { ...defaultState(), ...raw };
  if ((raw.v ?? 1) < 2) {
    s.totalAnswered = Number.isFinite(raw.step) ? raw.step : 0;
    delete s.step;
  }
  const items = {};
  for (const [id, p] of Object.entries(s.items || {})) {
    if (!BY_ID[id]) continue; // question no longer in the bank
    items[id] = S.normalize(p, s.examAt);
  }
  return { ...s, items, v: STATE_VERSION };
}

export function loadState() {
  try {
    const raw = JSON.parse(localStorage.getItem(KEY));
    return raw && typeof raw === "object" ? migrate(raw) : defaultState();
  } catch {
    return defaultState();
  }
}

export function saveState(s) {
  localStorage.setItem(KEY, JSON.stringify(s));
}

export const progressOf = (state, id) => S.normalize(state.items[id], state.examAt);

/**
 * Grade a selection. Multi-select gets partial credit (right picks minus wrong picks),
 * but only a fully correct answer counts as "exact".
 */
export function grade(q, selected) {
  const correct = new Set(q.correct);
  const sel = new Set(selected);
  const hits = [...sel].filter((x) => correct.has(x)).length;
  const wrong = sel.size - hits;
  const exact = hits === correct.size && wrong === 0;
  const score = isMulti(q) ? Math.max(0, (hits - wrong) / correct.size) : exact ? 1 : 0;
  return { exact, score, partial: !exact && hits > 0, hits, wrong, missed: correct.size - hits };
}

/** new | weak | learning | exam_ready */
export const statusOf = (p) => p.status;

export const STATUS_LABEL = { new: "Nieuw", weak: "Zwak", learning: "Wacht op herhaling", exam_ready: "Tentamenklaar" };
export const STATUS_CHIP = {
  new: "bg-surface-2 text-fg-2",
  weak: "bg-bad/12 text-red-term",
  learning: "bg-warn/12 text-warn",
  exam_ready: "bg-ok/12 text-ok",
};
export const STATUS_BAR = { new: "bg-surface-3", weak: "bg-bad", learning: "bg-warn", exam_ready: "bg-ok" };

/**
 * Record an attempt. opts: { mock, kind (why the question was picked), filter, now }.
 * Returns { state, msg }.
 */
export function applyResult(state, id, result, { mock = false, kind = null, filter = "all", now = Date.now() } = {}) {
  const totalAnswered = (state.totalAnswered ?? 0) + 1;
  const { item, msg } = S.applyAnswer(state.items[id], result, {
    now, examAt: state.examAt, totalAnswered, poolSize: poolFor(filter).length, mock,
  });
  return {
    state: {
      ...state, totalAnswered,
      sinceMaintenance: kind === "maintenance" ? 0 : (state.sinceMaintenance ?? 0) + 1,
      items: { ...state.items, [id]: item },
    },
    msg,
  };
}

/** Pick the next question within the filter. Returns { id, reason, kind, round? } or null. */
export function pickNext(state, filter, currentId, now = Date.now()) {
  return S.pickNext({
    pool: poolFor(filter), items: state.items, totalAnswered: state.totalAnswered ?? 0, now, examAt: state.examAt,
    interleave: state.interleave !== false && filter === "all", dueOnly: !!state.dueOnly,
    round: state.round, sinceMaintenance: state.sinceMaintenance ?? 0, currentId,
  });
}

export function stats(state, filter = "all", now = Date.now()) {
  return S.countStatuses(poolFor(filter), state.items, now, state.examAt);
}

/** Mock exam: weighted random sample across modules (process mining counts extra). */
const MOCK_WEIGHT = { "L01-L02": 1, L03: 1.1, L04: 1, L05: 1, "L06-L07": 1.4, Papers: 0.9 };

export function sampleMock(n) {
  const keyed = QUESTIONS.map((q) => ({ q, k: Math.random() ** (1 / (MOCK_WEIGHT[q.module] ?? 1)) }));
  keyed.sort((a, b) => b.k - a.k);
  const pick = keyed.slice(0, n).map((x) => x.q);
  for (let i = pick.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [pick[i], pick[j]] = [pick[j], pick[i]];
  }
  return pick.map((q) => q.id);
}
