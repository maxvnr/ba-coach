// Question bank + progress in localStorage. Everything is static and local.
import bank from "../../data/ba_questions.json";

export const QUESTIONS = bank.questions;
export const BY_ID = Object.fromEntries(QUESTIONS.map((q) => [q.id, q]));
export const MODULES = bank.modules;
export const MODULE_NAMES = bank.module_names;

const KEY = "bacoach.v1";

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

export const isMulti = (q) => q.type === "multi";

/** Next Thursday 12:00 (the exam), or today if it is Thursday before noon. */
function defaultExamTime() {
  const d = new Date();
  d.setHours(12, 0, 0, 0);
  while (d.getDay() !== 4 || d.getTime() < Date.now()) d.setDate(d.getDate() + 1);
  return d.getTime();
}

export function defaultState() {
  return { items: {}, step: 0, examAt: defaultExamTime(), filter: "all", mockHistory: [] };
}

export function loadState() {
  try {
    const raw = JSON.parse(localStorage.getItem(KEY));
    return raw ? { ...defaultState(), ...raw } : defaultState();
  } catch {
    return defaultState();
  }
}

export function saveState(s) {
  localStorage.setItem(KEY, JSON.stringify(s));
}

export const progressOf = (state, id) => state.items[id] || { history: [] };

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

/** new | weak | mid | ready. Ready = the last two attempts fully correct. Partly right counts as weak. */
export function statusOf(p) {
  const h = p.history || [];
  if (!h.length) return "new";
  if (!h.at(-1).exact) return "weak";
  if (h.length >= 2 && h.at(-2).exact) return "ready";
  return "mid";
}

export const STATUS_LABEL = { new: "Nieuw", weak: "Zwak", mid: "Bijna", ready: "Tentamenklaar" };
export const STATUS_CHIP = {
  new: "bg-surface-2 text-fg-2",
  weak: "bg-bad/12 text-red-term",
  mid: "bg-warn/12 text-warn",
  ready: "bg-ok/12 text-ok",
};
export const STATUS_BAR = { new: "bg-surface-3", weak: "bg-bad", mid: "bg-warn", ready: "bg-ok" };

const WEAK_GAP = 2; // a wrong answer comes back after 2 other questions
const MID_GAP = 8; // one correct answer: back after 8 other questions

/** Record an attempt. Returns { state, msg }. */
export function applyResult(state, id, result, { mock = false } = {}) {
  const prev = progressOf(state, id);
  const step = state.step + 1;
  const history = [...(prev.history || []), { ts: Date.now(), exact: result.exact, score: result.score, mock }].slice(-20);
  const status = statusOf({ history });
  let dueStep = null;
  let msg;
  if (status === "weak") {
    dueStep = step + WEAK_GAP;
    msg = result.partial
      ? "Deels goed telt als zwak: deze vraag komt na 2 andere vragen terug, zodat je alle instinkers leert herkennen."
      : "Fout: deze vraag komt na 2 andere vragen terug.";
  } else if (status === "mid") {
    dueStep = step + MID_GAP;
    msg = "Goed! Nog één keer goed en hij is tentamenklaar. Hij komt over een paar vragen terug.";
  } else {
    msg = "Twee keer achter elkaar goed: tentamenklaar. Hij komt alleen nog terug als er niets anders te doen is.";
  }
  return { state: { ...state, step, items: { ...state.items, [id]: { history, dueStep } } }, msg };
}

const lastSeen = (p) => p.history?.at(-1)?.ts ?? 0;

/** Pick the next question within the filter. Returns { id, reason } or null. */
export function pickNext(state, filter, currentId) {
  const pool = QUESTIONS.filter((q) => inFilter(q, filter));
  const P = (q) => progressOf(state, q.id);
  const S = (q) => statusOf(P(q));
  const due = (q) => (P(q).dueStep ?? 0) <= state.step;
  const byDue = (a, b) => (P(a).dueStep ?? 0) - (P(b).dueStep ?? 0);
  const tiers = [
    [pool.filter((q) => S(q) === "weak" && due(q)).sort(byDue), "Zwakke vraag komt terug"],
    [pool.filter((q) => S(q) === "new"), "Nieuwe vraag"],
    [pool.filter((q) => S(q) === "mid" && due(q)).sort(byDue), "Herhaling"],
    [pool.filter((q) => S(q) === "weak").sort(byDue), "Zwakke vraag (eerder dan gepland)"],
    [pool.filter((q) => S(q) === "mid").sort(byDue), "Herhaling (eerder dan gepland)"],
    [pool.filter((q) => S(q) === "ready").sort((a, b) => lastSeen(P(a)) - lastSeen(P(b))), "Onderhoud: al tentamenklaar"],
  ];
  let fallback = null;
  for (const [list, reason] of tiers) {
    for (const q of list) {
      if (q.id !== currentId) return { id: q.id, reason };
      fallback ??= { id: q.id, reason };
    }
  }
  return fallback;
}

export function stats(state, filter = "all") {
  const pool = QUESTIONS.filter((q) => inFilter(q, filter));
  const c = { new: 0, weak: 0, mid: 0, ready: 0 };
  for (const q of pool) c[statusOf(progressOf(state, q.id))]++;
  const readiness = pool.length ? Math.round(((c.ready + 0.5 * c.mid) / pool.length) * 100) : 0;
  return { ...c, total: pool.length, readiness };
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
