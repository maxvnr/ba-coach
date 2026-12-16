// Verifies the 8 procedural generators (src/lib/generators.js):
//  1. known cases from the slides, Wooclap and Utts (report §3.2 / verification list)
//  2. 300 random tasks per generator, each recomputed here with an independent
//     implementation: the option marked correct must match, every distractor must differ,
//     and every option needs feedback whose Goed/Fout label matches.
// Run: node verify_generators.mjs   (exit code 0 = all correct)
import * as G from "./src/lib/generators.js";

let fails = 0, checks = 0;
const ok = (cond, msg) => { checks++; if (!cond) { fails++; console.log(`FAIL ${msg}`); } };
const near = (a, b, tol = 0.0006) => Math.abs(a - b) <= tol;
const show = (msg) => console.log(`PASS ${msg}`);

// ------------------------------------------------------------------ independent reference implementations
const ref = {
  confusion(M, k, orientation) {
    const rowsPred = orientation === "rows_actual" ? M[0].map((_, j) => M.map((r) => r[j])) : M;
    const tp = rowsPred[k][k];
    let predicted = 0, actual = 0, diag = 0, total = 0;
    rowsPred.forEach((row, i) => row.forEach((v, j) => { total += v; if (i === k) predicted += v; if (j === k) actual += v; if (i === j) diag += v; }));
    const p = tp / predicted, r = tp / actual;
    return { precision: p, recall: r, f1: (2 * p * r) / (p + r), accuracy: diag / total };
  },
  kappa([[a, b], [c, d]]) {
    const n = a + b + c + d, po = (a + d) / n;
    const pe = ((a + b) * (a + c) + (c + d) * (b + d)) / (n * n);
    const k = (po - pe) / (1 - pe);
    const label = k < 0 ? "disagreement" : k === 0 ? "no agreement beyond chance" : k <= 0.2 ? "slight" : k <= 0.4 ? "fair" : k <= 0.6 ? "moderate" : k <= 0.8 ? "substantial" : "almost perfect";
    return { k, label, po, pe };
  },
  rank(ranks, metric) {
    const q = ranks.length;
    if (metric === "mrr") return ranks.reduce((s, r) => s + (r ? 1 / r : 0), 0) / q;
    if (metric === "acc@1") return ranks.filter((r) => r === 1).length / q;
    const n = Number(metric.split("@")[1]);
    return ranks.filter((r) => r != null && r <= n).length / q;
  },
  tfidf: (N, df, tc) => (tc === 0 ? 0 : (1 + Math.log(tc) / Math.LN10) * (Math.log(N / df) / Math.LN10)),
  scale: ({ x, min, max, mean, std }) => [(x - min) / (max - min), (x - mean) / std],
  neuron: ({ x, w, b }) => x[0] * w[0] + x[1] * w[1] + b,
  softmax: (z, i) => Math.exp(z[i]) / z.reduce((s, v) => s + Math.exp(v), 0),
  xor: ([x1, x2]) => { const h1 = Math.max(x1 + x2, 0), h2 = Math.max(x1 + x2 - 1, 0); return [h1, h2, h1 - 2 * h2]; },
  bayes: ({ prevalence, sensitivity, fpr }) => {
    const sick = Math.round(1e5 * prevalence), tp = Math.round(sick * sensitivity), fp = Math.round((1e5 - sick) * fpr);
    return tp / (tp + fp);
  },
  alpha(traces) {
    const follows = new Set();
    traces.forEach((t) => t.split("").forEach((c, i) => { if (i < t.length - 1) follows.add(`${c}${t[i + 1]}`); }));
    const acts = [...new Set(traces.join("").split(""))].sort();
    const rel = (x, y) => (follows.has(x + y) ? (follows.has(y + x) ? "∥" : "→") : follows.has(y + x) ? "←" : "#");
    const sets = [];
    for (let m = 1; m < 2 ** acts.length; m++) sets.push(acts.filter((_, i) => (m >> i) & 1));
    const free = (S) => S.every((x) => S.every((y) => rel(x, y) === "#"));
    const X = [];
    sets.filter(free).forEach((A) => sets.filter(free).forEach((B) => { if (A.every((a) => B.every((b) => rel(a, b) === "→"))) X.push([A, B]); }));
    const contains = (big, small) => small.every((s) => big.includes(s));
    const Y = X.filter(([A, B]) => !X.some(([A2, B2]) => (A2.length > A.length || B2.length > B.length) && contains(A2, A) && contains(B2, B)));
    return { rel, X, Y, places: Y.length + 2, key: (A, B) => `(${`{${A.join(", ")}}`}, ${`{${B.join(", ")}}`})` };
  },
};

// ------------------------------------------------------------------ 1. known cases
console.log("--- known cases");
let m = G.cmMetrics([[8, 2], [5, 45]], 0, "rows_predicted");
ok(near(m.precision, 0.8) && near(m.recall, 8 / 13), "L03 spam matrix: P = 0.8, R = 0.615"); show(`L03 spam matrix: P = ${m.precision.toFixed(3)}, R = ${m.recall.toFixed(3)}`);
m = G.cmMetrics([[183, 13], [141, 663]], 0, "rows_actual");
ok(near(m.precision, 0.565, 0.0005) && near(m.recall, 0.934, 0.0005), "L04 [183,13; 141,663] sklearn: P = 0.565, R = 0.934");
show(`L04 [183, 13; 141, 663] (rows = actual): P = ${m.precision.toFixed(3)}, R = ${m.recall.toFixed(3)}`);
m = G.cmMetrics([[183, 141], [13, 663]], 0, "rows_predicted");
ok(near(m.precision, 0.565, 0.0005) && near(m.recall, 0.934, 0.0005), "same slide as drawn (rows = predicted)"); show("same matrix as drawn on the slide (rows = predicted): identical P and R");
let k = G.kappaParts(20, 5, 10, 15);
ok(near(k.kappa, 0.4), "kappa L03 slide = 0.40"); show(`Kappa L03 slide example = ${k.kappa.toFixed(3)} (${G.kappaLabel(k.kappa)})`);
k = G.kappaParts(45, 15, 10, 30);
ok(near(k.kappa, 0.49, 0.001), "kappa L03 exercise = 0.49"); show(`Kappa L03 exercise = ${k.kappa.toFixed(3)} (${G.kappaLabel(k.kappa)})`);
const rk = G.rankMetrics([2, 1, 3, null]);
ok(near(rk.mrr, 11 / 24), "MRR L03 = 11/24"); show(`MRR L03 example = ${rk.mrr.toFixed(4)} (11/24 = ${(11 / 24).toFixed(4)})`);
const tf = G.tfidf(1e6, 100, 3);
ok(near(tf, 5.908, 0.001), "TF-IDF L05 = 5.91"); show(`TF-IDF L05 exercise = ${tf.toFixed(3)}`);
const sm = G.softmax([0.5, 3.6, -1.2]);
ok(near(sm[0], 0.043, 0.001) && near(sm[1], 0.949, 0.001) && near(sm[2], 0.008, 0.001), "softmax L02"); show(`Softmax [0.5, 3.6, −1.2] = [${sm.map((x) => x.toFixed(3)).join(", ")}]`);
const by = G.bayesTable(0.01, 0.8, 0.9);
ok(by.tp === 800 && by.tp + by.fp === 10700 && near(by.ppv, 0.0748, 0.0001), "Utts 800/10700"); show(`Utts mammography: ${by.tp}/${by.tp + by.fp} = ${(by.ppv * 100).toFixed(2)}%`);
const xr = [[0, 0], [0, 1], [1, 0], [1, 1]].map(([a, b]) => G.xorNet(a, b).y);
ok(xr.join() === "0,1,1,0", "XOR network"); show(`XOR network outputs: ${xr.join(", ")}`);
const L1 = G.alphaAnalyse(["abcd", "acbd", "aed"].map((s) => s.split("")));
const yl1 = L1.YL.map(([A, B]) => `${A.join("")}>${B.join("")}`).sort().join(" ");
ok(yl1 === "a>be a>ce be>d ce>d" && L1.places === 6, `α on L1: ${yl1}`); show(`α(L1): Y_L = ${yl1}, ${L1.places} places`);
const L5 = G.alphaAnalyse(["abef", "abecdbf", "abcedbf", "abcdebf", "aebcdbf"].map((s) => s.split("")));
const yl5 = L5.YL.map(([A, B]) => `${A.join("")}>${B.join("")}`).sort().join(" ");
ok(yl5 === "a>e ad>b b>cf c>d e>f" && L5.places === 7, `α on L5: ${yl5}`); show(`α(L5): Y_L = ${yl5}, ${L5.places} places`);

// ------------------------------------------------------------------ 2. random tasks, independently recomputed
console.log("--- 300 random tasks per generator");
const valOf = (q, id) => q.options.find((o) => o.id === id).val;
for (const [type, { fn }] of Object.entries(G.GENERATORS)) {
  let n = 0;
  for (let seed = 1; seed <= 300; seed++) {
    let q;
    try { q = fn(seed * 7919 + type.length); } catch (e) { ok(false, `${type} seed ${seed} threw: ${e.message}`); continue; }
    const tag = `${type} seed ${seed}`;
    ok(q.options.length >= 3 && new Set(q.options.map((o) => o.text)).size === q.options.length, `${tag}: ≥ 3 distinct options`);
    ok(q.correct.length === 1, `${tag}: exactly one correct option`);
    for (const o of q.options) {
      const fb = q.option_feedback[o.id] || "";
      ok(fb.startsWith(q.correct.includes(o.id) ? "Goed:" : "Fout:") && fb.length > 15, `${tag}: feedback for ${o.id}`);
    }
    ok(!!q.explanation && !!q.simple_example && (!q.calc || !!q.steps), `${tag}: explanation, example, steps`);
    const c = q.check;
    if (!c) { n++; continue; } // conceptual variant (scaling leakage)
    let truth;
    if (c.kind === "confusion") truth = ref.confusion(c.matrix, c.cls, c.orientation)[c.metrics[0]];
    else if (c.kind === "kappa") { const r = ref.kappa(c.table); truth = [r.k, r.label]; }
    else if (c.kind === "rank") truth = ref.rank(c.ranks, c.metrics[0]);
    else if (c.kind === "tfidf") truth = ref.tfidf(c.N, c.terms[0].df, c.terms[0].tc);
    else if (c.kind === "scale") truth = ref.scale(c)[q.question.includes("standardized") ? 1 : 0];
    else if (c.kind === "neuron") { const z = ref.neuron(c); truth = q.neuronOutput === "ReLU" ? Math.max(0, z) : 1 / (1 + Math.exp(-z)); }
    else if (c.kind === "softmax") truth = ref.softmax(c.z, c.i);
    else if (c.kind === "xor") truth = ref.xor(c.x);
    else if (c.kind === "bayes") truth = ref.bayes(c);
    else if (c.kind === "alpha") {
      const A = ref.alpha(c.log.map(([t]) => t));
      if (c.relation) truth = A.rel(...c.relation);
      else if (c.output === "places") truth = A.places;
      else truth = A.Y.map(([P, Q]) => A.key(P, Q));
    }
    const same = (v) => {
      if (Array.isArray(truth) && c.kind === "alpha") return truth.includes(v);
      if (Array.isArray(truth)) return Array.isArray(v) && v.every((x, i) => (typeof x === "number" ? near(x, truth[i], 0.006) : x === truth[i]));
      return typeof truth === "number" ? near(v, truth, 0.0006) : v === truth;
    };
    ok(same(valOf(q, q.correct[0])), `${tag}: marked answer ${JSON.stringify(valOf(q, q.correct[0]))} = recomputed ${JSON.stringify(truth)}`);
    for (const o of q.options) if (!q.correct.includes(o.id)) ok(!same(o.val), `${tag}: distractor ${o.text} differs from the answer`);
    n++;
  }
  show(`${G.GENERATORS[type].label}: ${n} tasks recomputed independently`);
}

console.log(`\n${checks} checks, ${fails} failed`);
process.exit(fails ? 1 : 0);
