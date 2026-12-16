// Scheduler-facing state helpers. The course is loaded at startup (course.js),
// progress is persisted in IndexedDB (persistence.js), the rules live in schedule.js.
import { QUESTIONS, BY_ID, CLUSTERS } from "./course.js";
import * as S from "./schedule.js";

export { QUESTIONS, BY_ID, MODULES, MODULE_NAMES, CLUSTERS, COURSE_ID } from "./course.js";

const STATE_VERSION = 3;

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

/** The 5 discrimination drills (high-similarity clusters) as extra filters. */
export const drillFilters = () => Object.entries(CLUSTERS).map(([k, label]) => [`drill:${k}`, label]);

export function inFilter(q, f, state) {
  if (f === "all") return true;
  if (f === "spoed") return q.source !== "Extra";
  if (f === "wooclap") return q.source === "Wooclap";
  if (f === "calc") return q.calc;
  if (f === "leech") return !!state && S.normalize(state.items[q.id], state.examAt).leech;
  if (f.startsWith("drill:")) return q.cluster === f.slice(6);
  return q.module === f;
}

export const poolFor = (filter, state) => QUESTIONS.filter((q) => inFilter(q, filter, state));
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
    mode: "interleaved", dueOnly: false, round: null, block: null, sinceMaintenance: 0, lastGroup: null, lastKind: null,
    coverMode: "auto", mockScoring: "ans", includeGenerated: false,
  };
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
 * Record an attempt. opts: { mock, kind (why the question was picked), filter, now, cbm (1|2|3), rt (seconds) }.
 * Returns { state, msg, flags }.
 */
export function applyResult(state, id, result, { mock = false, kind = null, filter = "all", now = Date.now(), cbm = 2, rt = null } = {}) {
  const totalAnswered = (state.totalAnswered ?? 0) + 1;
  const q = BY_ID[id];
  const { item, msg, flags } = S.applyAnswer(state.items[id], result, {
    now, examAt: state.examAt, totalAnswered, poolSize: poolFor(filter, state).length, mock, cbm, rt, isCalc: !!q?.calc,
  });
  const rts = [...(state.recentRT || []), rt].filter((x) => typeof x === "number").slice(-20);
  return {
    state: {
      ...state, totalAnswered, recentRT: rts, lastGroup: q?.conceptGroup ?? null, lastKind: kind,
      sinceMaintenance: kind === "maintenance" ? 0 : (state.sinceMaintenance ?? 0) + 1,
      items: { ...state.items, [id]: item },
    },
    msg,
    flags,
  };
}

/** Median seconds per question (answer time + ~20 s reading feedback), for the anti-starvation estimate. */
function secPerTrial(state) {
  const r = (state.recentRT || []).slice().sort((a, b) => a - b);
  return r.length >= 3 ? r[Math.floor(r.length / 2)] + 20 : 60;
}

/** Pick the next question within the filter. Returns { id, reason, kind, round?, block? } or null. */
export function pickNext(state, filter, currentId, now = Date.now()) {
  const mode = filter === "all" ? state.mode ?? "interleaved" : state.mode === "microblock" ? "microblock" : "ordered";
  return S.pickNext({
    pool: poolFor(filter, state), items: state.items, totalAnswered: state.totalAnswered ?? 0, now, examAt: state.examAt,
    mode, dueOnly: !!state.dueOnly, round: state.round, block: state.block, sinceMaintenance: state.sinceMaintenance ?? 0,
    currentId, spoed: filter === "spoed", lastGroup: state.lastGroup, lastKind: state.lastKind, secPerTrial: secPerTrial(state),
  });
}

export function stats(state, filter = "all", now = Date.now()) {
  return S.countStatuses(poolFor(filter, state), state.items, now, state.examAt);
}

/** Fisher–Yates order of option ids for one attempt; "All/None of the above" stays last. */
export function shuffledOrder(q, rnd = Math.random) {
  const anchored = (o) => /\b(all|none) of the above\b/i.test(o.text);
  const free = q.options.filter((o) => !anchored(o)).map((o) => o.id);
  for (let i = free.length - 1; i > 0; i--) {
    const j = Math.floor(rnd() * (i + 1));
    [free[i], free[j]] = [free[j], free[i]];
  }
  return [...free, ...q.options.filter(anchored).map((o) => o.id)];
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
