// Checks src/lib/analytics.js against the numbers in the research report (§4.3, §5).
// Run: npm run test:analytics
import * as A from "../src/lib/analytics.js";

let fails = 0;
const ok = (cond, msg) => { console.log(`${cond ? "PASS" : "FAIL"} ${msg}`); if (!cond) fails++; };
const near = (a, b, t = 0.006) => Math.abs(a - b) <= t;

console.log("--- Leiden grades (4-choice, guess rate 25%)");
ok(A.gradeThreshold(0.55) === 4.6, `55% raw, knowledge threshold -> ${A.gradeThreshold(0.55)} (report: 4.60)`);
ok(A.gradeCesuur(0.55) === 4.7, `55% raw, cesuur 55% -> ${A.gradeCesuur(0.55)} (report: 4.74)`);
ok(A.gradeCesuur(0.6625) === 5.5, `66.25% raw, cesuur -> ${A.gradeCesuur(0.6625)} (pass mark)`);
ok(A.gradeThreshold(1) === 10 && A.gradeCesuur(1) === 10 && A.gradeThreshold(0.2) === 1, "100% -> 10, below guessing -> 1");
ok(A.gradeCesuur(0.85) === 8 && A.gradeCesuur(0.84) < 8, `cesuur: ≈ 85% raw needed for an 8.0 (84% -> ${A.gradeCesuur(0.84)}, 85% -> ${A.gradeCesuur(0.85)})`);

console.log("--- Ans multi-select (a = 2.0) vs all-or-nothing");
ok(A.ansScore(4, 2, 2, 1) === 0.625, `N=4, C=2, both right + 1 wrong -> ${A.ansScore(4, 2, 2, 1)} (−37.5%)`);
ok(A.ansScore(4, 2, 2, 2) === 0.25, `N=4, C=2, everything ticked -> ${A.ansScore(4, 2, 2, 2)}`);
const pstar = (N, C, c) => { const cur = A.ansScore(N, C, c, 0), up = A.ansScore(N, C, c + 1, 0), down = A.ansScore(N, C, c, 1); return (cur - down) / (up - down); };
const expected = [[4, 2, 1, 0.273], [5, 2, 1, 0.211], [5, 3, 1, 0.259], [5, 3, 2, 0.412], [6, 3, 1, 0.2], [6, 3, 2, 0.333], [7, 3, 1, 0.164], [7, 3, 2, 0.282]];
for (const [N, C, c, p] of expected) ok(near(pstar(N, C, c), p, 0.001), `break-even p* N=${N} C=${C} c=${c}: ${pstar(N, C, c).toFixed(3)} (report ${p})`);
ok(A.allOrNothing(2, 2, 1) === 0 && A.allOrNothing(2, 2, 0) === 1, "all-or-nothing: any wrong tick -> 0");

console.log("--- Brier score and Murphy decomposition");
const log = [];
const add = (cbm, n, okN) => { for (let i = 0; i < n; i++) log.push({ cbm, correct: i < okN }); };
add(1, 10, 6); add(2, 20, 15); add(3, 30, 21);
const b = A.brier(log);
const direct = log.reduce((s, e) => s + (A.CBM_PROB[e.cbm] - (e.correct ? 1 : 0)) ** 2, 0) / log.length;
ok(near(b.bs, direct, 1e-12), `BS = ${b.bs.toFixed(4)} equals the direct mean squared error`);
ok(near(b.rel - b.res + b.unc, b.bs, 1e-12), `REL − RES + UNC = ${(b.rel - b.res + b.unc).toFixed(4)} = BS (exact for discrete forecasts)`);
ok(b.overconfident && near(b.levels[3].acc, 0.7), `'Zeker' accuracy 70% < 80% -> overconfidence alert`);
ok(A.brier([{ cbm: 3, correct: true }, { cbm: 2, correct: false, unknown: true }]).N === 1, "'Geen idee' answers are left out");

console.log("--- concept confusion");
const byId = { q1: { correct: ["A"], targetConcept: "Precision", options: [{ id: "A", concept: "Precision" }, { id: "B", concept: "Recall" }, { id: "C", concept: "Accuracy" }] } };
const cc = A.conceptConfusion([{ questionId: "q1", correct: false, selectedOptions: ["B"] }, { questionId: "q1", correct: false, selectedOptions: ["B"] }, { questionId: "q1", correct: false, selectedOptions: ["C"] }], byId);
ok(cc[0].target === "Precision" && cc[0].chosen === "Recall" && cc[0].n === 2, `Precision confused with Recall ${cc[0].n}×, Accuracy ${cc[1].n}×`);

console.log(fails ? `\n${fails} FAILED` : "\nall analytics checks pass");
process.exit(fails ? 1 : 0);
