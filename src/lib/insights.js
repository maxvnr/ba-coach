// Psychometrics and metacognition (report §4.3 and §5). Pure functions over the course,
// the progress state and the append-only revlog.
import { normalize, projectR } from "./schedule.js";

// ------------------------------------------------------------------ Leiden grade conversions
export const GUESS_4 = 0.25;

/** Knowledge-threshold correction (Leiden, guess rate 1/4): 1 + 9·max(0, (raw − 0.25)/0.75). */
export const gradeThreshold = (raw, g = GUESS_4) => clamp(1 + 9 * Math.max(0, (raw - g) / (1 - g)));

/** Cesuur 55% mastery with guess correction: 5.5 at g + 0.55·(1 − g) (= 66.25% for 4 options). */
export function gradeCesuur(raw, g = GUESS_4) {
  const c = g + 0.55 * (1 - g);
  return clamp(raw <= c ? 1 + 4.5 * (raw / c) : 5.5 + 4.5 * ((raw - c) / (1 - c)));
}
const clamp = (x) => Math.round(Math.min(10, Math.max(1, x)) * 10) / 10;

/** Guess probability per question type: 1/k for single choice, conservative 0.08 for multi-select. */
export const guessRate = (q) => (q.type === "multi" ? 0.08 : 1 / Math.max(2, q.options.length));

/**
 * Expected score at the exam: ŝ = Σ w·[R̂ + (1 − R̂)·g] / Σ w (unseen items: R̂ = 0).
 * Returns the raw expected proportion and both Leiden grades.
 */
export function expectedGrade(questions, items, examAt) {
  let sw = 0, s = 0, risky = 0, seen = 0;
  for (const q of questions) {
    const p = normalize(items[q.id], examAt);
    const R = projectR(p, examAt);
    const g = guessRate(q);
    s += R + (1 - R) * g;
    sw += 1;
    if (p.status !== "new") { seen++; if (R < 0.8) risky++; }
  }
  const raw = sw ? s / sw : 0;
  return { raw, threshold: gradeThreshold(raw), cesuur: gradeCesuur(raw), risky, seen };
}

// ------------------------------------------------------------------ multi-select scoring
/**
 * Ans formula (Terwisscha van Scheltinga, weight a = 2.0):
 * score = (c/C)·(1 − (w/(N − C))·d), d = 1/a + ((N − C)/N)·(1 − 1/a), floored at 0.
 * N options, C correct, c correct ticked, w wrong ticked.
 */
export function ansScore(N, C, c, w, a = 2) {
  if (N <= C) return c === C ? 1 : 0;
  const d = 1 / a + ((N - C) / N) * (1 - 1 / a);
  return Math.max(0, (c / C) * (1 - (w / (N - C)) * d));
}
export const allOrNothing = (C, c, w) => (c === C && w === 0 ? 1 : 0);

/** Score of one answered question under a multi-select rule ('ans' | 'aon'). Single choice: 1 or 0. */
export function scoreQuestion(q, selected, rule = "ans") {
  const C = q.correct.length;
  const c = selected.filter((id) => q.correct.includes(id)).length;
  const w = selected.length - c;
  if (q.type !== "multi") return c === 1 && w === 0 ? 1 : 0;
  return rule === "aon" ? allOrNothing(C, c, w) : ansScore(q.options.length, C, c, w);
}

// ------------------------------------------------------------------ calibration (CBM → probability)
export const CBM_PROB = { 1: 0.5, 2: 0.75, 3: 0.9 };

/**
 * Brier score with Murphy (1973) decomposition: BS = Reliability − Resolution + Uncertainty.
 * Only answers with a certainty level (not "Geen idee") count.
 */
export function brier(revlog) {
  const rows = revlog.filter((e) => CBM_PROB[e.cbm] != null && !e.unknown);
  const N = rows.length;
  const levels = { 1: { n: 0, ok: 0 }, 2: { n: 0, ok: 0 }, 3: { n: 0, ok: 0 } };
  let bs = 0, okAll = 0;
  for (const e of rows) {
    const o = e.correct ? 1 : 0;
    bs += (CBM_PROB[e.cbm] - o) ** 2;
    levels[e.cbm].n++;
    levels[e.cbm].ok += o;
    okAll += o;
  }
  if (!N) return { N: 0, levels };
  const obar = okAll / N;
  let rel = 0, res = 0;
  for (const c of [1, 2, 3]) {
    const L = levels[c];
    if (!L.n) continue;
    const ok = L.ok / L.n;
    rel += L.n * (CBM_PROB[c] - ok) ** 2;
    res += L.n * (ok - obar) ** 2;
  }
  rel /= N; res /= N;
  const unc = obar * (1 - obar);
  for (const c of [1, 2, 3]) levels[c].acc = levels[c].n ? levels[c].ok / levels[c].n : null;
  const sure = levels[3];
  return { N, bs: bs / N, rel, res, unc, obar, levels, overconfident: sure.n >= 5 && sure.acc < 0.8 };
}

// ------------------------------------------------------------------ concept confusion
/** Which distractor concepts you pick for which target concept: [{ target, chosen, n }]. */
export function conceptConfusion(revlog, byId) {
  const counts = new Map();
  for (const e of revlog) {
    if (e.correct || !Array.isArray(e.selectedOptions)) continue;
    const q = byId[e.questionId];
    if (!q) continue;
    for (const id of e.selectedOptions) {
      if (q.correct.includes(id)) continue;
      const chosen = q.options.find((o) => o.id === id)?.concept;
      if (!chosen || chosen === q.targetConcept) continue;
      const key = `${q.targetConcept}\u0000${chosen}`;
      counts.set(key, (counts.get(key) ?? 0) + 1);
    }
  }
  return [...counts.entries()].map(([k, n]) => { const [target, chosen] = k.split("\u0000"); return { target, chosen, n }; }).sort((a, b) => b.n - a.n);
}

// ------------------------------------------------------------------ risk list
/** Seen questions with R̂(T_exam) < 0.80, ≥ 2 lapses or a confident error, riskiest first. */
export function riskQuestions(questions, items, examAt) {
  return questions.map((q) => {
    const p = normalize(items[q.id], examAt);
    return { q, p, R: projectR(p, examAt) };
  }).filter(({ p, R }) => p.status !== "new" && (R < 0.8 || p.lapseCount >= 2 || p.highConfidenceError))
    .sort((a, b) => Number(b.p.highConfidenceError) - Number(a.p.highConfidenceError) || b.p.lapseCount - a.p.lapseCount || a.R - b.R);
}
