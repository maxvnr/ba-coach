// Procedural item generation (AIG, report §3.2): eight generators for every quantitative
// question type in the course. Each returns a question in the same shape as the course
// JSON (options, correct, explanation, option_feedback, steps, simple_example), with
// distractors computed from known student bugs. Pure and seedable, so verify_generators.mjs
// can check them in Node.

// ------------------------------------------------------------------ seeded randomness
export function mulberry32(seed) {
  let a = seed >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = a;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}
const int = (rnd, lo, hi) => lo + Math.floor(rnd() * (hi - lo + 1));
const pick = (rnd, arr) => arr[Math.floor(rnd() * arr.length)];
const shuffle = (rnd, arr) => {
  const a = arr.slice();
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(rnd() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
};
export const r3 = (x) => Math.round(x * 1000) / 1000;
const fmt = (x, d = 3) => (Number.isInteger(x) ? String(x) : (Math.round(x * 10 ** d) / 10 ** d).toFixed(d).replace(/0+$/, "").replace(/\.$/, ""));
const LETTERS = "ABCDEFGH";

/** Two option values count as the same answer when they are within 0.01 (or equal strings/labels). */
const sameVal = (a, b) => {
  if (Array.isArray(a) && Array.isArray(b)) return a.length === b.length && a.every((x, i) => sameVal(x, b[i]));
  if (typeof a === "number" && typeof b === "number") return Math.abs(a - b) < 0.01;
  return a === b;
};

/**
 * Assemble options from { text, val, fb, correct } candidates: duplicates (same text or a value
 * within 0.01 of an earlier one) are removed, the correct one is kept, at most `max` are returned.
 */
function assemble(rnd, cands, max = 4) {
  const seen = new Set();
  const uniq = [];
  for (const c of [cands.find((x) => x.correct), ...shuffle(rnd, cands.filter((x) => !x.correct))]) {
    if (!c || seen.has(c.text) || uniq.some((u) => sameVal(u.val, c.val))) continue;
    seen.add(c.text);
    uniq.push(c);
    if (uniq.length === max) break;
  }
  if (uniq.length < 3) throw new RetryError();
  const ordered = shuffle(rnd, uniq);
  return {
    options: ordered.map((c, i) => ({ id: LETTERS[i], text: c.text, val: c.val })),
    correct: ordered.map((c, i) => (c.correct ? LETTERS[i] : null)).filter(Boolean),
    option_feedback: Object.fromEntries(ordered.map((c, i) => [LETTERS[i], `${c.correct ? "Goed" : "Fout"}: ${c.fb}`])),
  };
}

class RetryError extends Error {}
/** Run a generator body until it yields a task with ≥ 3 clearly distinct options. */
function retrying(name, body) {
  for (let attempt = 0; attempt < 100; attempt++) {
    try {
      const q = body(attempt);
      if (q) return q;
    } catch (e) {
      if (!(e instanceof RetryError)) throw e;
    }
  }
  throw new Error(`${name}: no distinct options`);
}

const base = (type, seed, topic, module, conceptGroup) => ({
  id: `gen-${type}-${seed.toString(36)}`, generated: true, genType: type, type: "calc", calc: true, topic, module,
  conceptGroup, source: "Generator", ref: "Oneindig oefenen (procedureel gegenereerd)", remap_letters: false, figure: null, visuals: [],
});

const table = (corner, rows, cols, m) =>
  `| ${corner} | ${cols.join(" | ")} |\n|---|${"---|".repeat(cols.length)}\n` + rows.map((r, i) => `| **${r}** | ${m[i].join(" | ")} |`).join("\n");

// ------------------------------------------------------------------ 1. confusion matrix
/** Metrics for class k. orientation: 'rows_predicted' (L03/L04 slides, Wooclap) or 'rows_actual' (sklearn). */
export function cmMetrics(M, k, orientation = "rows_predicted") {
  const P = orientation === "rows_actual" ? M[0].map((_, j) => M.map((row) => row[j])) : M; // rows = predicted
  const n = P.length;
  const tp = P[k][k];
  const predicted = P[k].reduce((a, b) => a + b, 0);
  const actual = P.reduce((a, row) => a + row[k], 0);
  const total = P.reduce((a, row) => a + row.reduce((x, y) => x + y, 0), 0);
  const diag = P.reduce((a, row, i) => a + row[i], 0);
  const precision = predicted ? tp / predicted : 0;
  const recall = actual ? tp / actual : 0;
  const f1 = precision + recall ? (2 * precision * recall) / (precision + recall) : 0;
  return { tp, fp: predicted - tp, fn: actual - tp, precision, recall, f1, accuracy: diag / total, diag, total, n };
}

export function genConfusion(seed) {
  const rnd = mulberry32(seed);
  for (let attempt = 0; attempt < 50; attempt++) {
    const n = rnd() < 0.65 ? 2 : pick(rnd, [3, 4]);
    const orientation = rnd() < 0.5 ? "rows_predicted" : "rows_actual";
    const names = n === 2 ? pick(rnd, [["spam", "no spam"], ["fraud", "legit"], ["cat", "dog"], ["Class1", "Class2"], ["sick", "healthy"]])
      : ["A", "B", "C", "D"].slice(0, n);
    // counts in "truth" space: T[a][p] = actual a predicted p
    const T = Array.from({ length: n }, (_, a) => Array.from({ length: n }, (_, p) => (a === p ? int(rnd, 20, 200) : int(rnd, 1, 40))));
    const M = orientation === "rows_actual" ? T : T[0].map((_, p) => T.map((row) => row[p])); // displayed matrix
    const k = int(rnd, 0, n - 1);
    const metric = pick(rnd, ["precision", "recall", "f1", "accuracy"]);
    const m = cmMetrics(M, k, orientation);
    const swapped = cmMetrics(M, k, orientation === "rows_actual" ? "rows_predicted" : "rows_actual");
    const correctVal = m[metric];
    const cands = [{ text: fmt(r3(correctVal)), val: r3(correctVal), correct: true, fb: `${metric === "accuracy" ? "de diagonaal gedeeld door het totaal" : `de ${metric} van ${names[k]}`}, gelezen met de juiste oriëntatie.` }];
    if (metric === "precision") cands.push({ text: fmt(r3(m.recall)), val: r3(m.recall), fb: "dit is de recall: je hebt de andere as genomen (oriëntatie-swap)." });
    if (metric === "recall") cands.push({ text: fmt(r3(m.precision)), val: r3(m.precision), fb: "dit is de precision: je hebt de andere as genomen (oriëntatie-swap)." });
    if (metric === "f1") cands.push({ text: fmt(r3((m.precision + m.recall) / 2)), val: r3((m.precision + m.recall) / 2), fb: "dit is het gewone gemiddelde van P en R; F1 is het harmonische gemiddelde." });
    if (metric !== "accuracy") cands.push({ text: fmt(r3(m.accuracy)), val: r3(m.accuracy), fb: "dit is de accuracy over alle klassen, geen maat voor één klasse." });
    else cands.push({ text: fmt(r3(m.precision)), val: r3(m.precision), fb: `dit is de precision van ${names[k]}, niet de accuracy.` });
    if (metric === "precision" && n > 2) cands.push({ text: fmt(r3(m.diag / (m.diag + m.fp))), val: r3(m.diag / (m.diag + m.fp)), fb: "de diagonaalsom-valkuil (Wooclap Q4): de hele diagonaal gebruikt als TP." });
    if (metric === "recall" && n > 2) cands.push({ text: fmt(r3(m.diag / (m.diag + m.fn))), val: r3(m.diag / (m.diag + m.fn)), fb: "de diagonaalsom-valkuil: de hele diagonaal gebruikt als TP." });
    if (metric === "f1") cands.push({ text: fmt(r3(swapped.f1 === m.f1 ? m.precision : swapped.f1)), val: r3(swapped.f1 === m.f1 ? m.precision : swapped.f1), fb: swapped.f1 === m.f1 ? "dit is alleen de precision, zonder recall." : "dit is de F1 met de assen verwisseld." });
    cands.push({ text: fmt(r3(m.tp / m.total)), val: r3(m.tp / m.total), fb: "TP gedeeld door alle items is geen standaardmaat." });
    const vals = cands.map((c) => c.val);
    if (new Set(vals).size < 4 || vals.slice(1).some((v) => Math.abs(v - correctVal) < 0.006)) continue;
    const rowNames = orientation === "rows_actual" ? names.map((x) => `True ${x}`) : names.map((x) => `Predicted ${x}`);
    const colNames = orientation === "rows_actual" ? names.map((x) => `Predicted ${x}`) : names.map((x) => `Actual ${x}`);
    const metricName = { precision: "precision", recall: "recall", f1: "F1-score", accuracy: "accuracy" }[metric];
    const axisNote = orientation === "rows_actual" ? "rows = true label, columns = predicted (scikit-learn orientation)" : "rows = predicted, columns = actual (L03/L04-slide orientation)";
    const steps = [
      `- Oriëntatie: ${orientation === "rows_actual" ? "rijen = echte klasse, kolommen = voorspeld" : "rijen = voorspeld, kolommen = echte klasse"}`,
      `- TP(${names[k]}) = ${m.tp}; FP = ${m.fp} (voorspeld ${names[k]}, echt iets anders); FN = ${m.fn} (echt ${names[k]}, anders voorspeld)`,
      `- Precision = ${m.tp} / ${m.tp + m.fp} = ${fmt(r3(m.precision))}`,
      `- Recall = ${m.tp} / ${m.tp + m.fn} = ${fmt(r3(m.recall))}`,
      `- F1 = 2·P·R / (P + R) = ${fmt(r3(m.f1))}; accuracy = ${m.diag} / ${m.total} = ${fmt(r3(m.accuracy))}`,
      `- Gevraagd (${metricName}): **${fmt(r3(correctVal))}**`,
    ].join("\n");
    return {
      ...base("confusion", seed, "Confusion matrix (gegenereerd)", "L03", "confusion-matrix"), cluster: "metrics",
      question: `Confusion matrix (${axisNote}). What is the **${metricName}**${metric === "accuracy" ? "" : ` of class **${names[k]}**`}? Round to 3 decimals.\n\n${table("", rowNames, colNames, M)}`,
      ...assemble(rnd, cands),
      explanation: `Lees eerst de assen: ${orientation === "rows_actual" ? "hier staan de échte klassen op de rijen (sklearn), dus precision lees je in de kolom en recall in de rij" : "hier staan de voorspellingen op de rijen (zoals in L03 en op de L04-slide), dus precision lees je in de rij en recall in de kolom"}. De meest gemaakte fout is precision en recall omdraaien door de oriëntatie te missen.`,
      steps, hint: "Precision = TP / (alles wat als die klasse voorspeld is); recall = TP / (alles wat echt die klasse is).",
      simple_example: "Precision: 'als het alarm afgaat, klopt het dan?' Recall: 'van alle echte gevallen, hoeveel vond het alarm?' Zoek eerst waar 'Predicted' staat.",
      matrix: { cells: M, rows: rowNames, cols: colNames, orientation, cls: k, metric },
      check: { kind: "confusion", matrix: M, cls: k, metrics: [metric], orientation },
    };
  }
  throw new Error("genConfusion: no distinct options");
}

// ------------------------------------------------------------------ 2. Cohen's kappa
export function kappaParts(a, b, c, d) {
  const n = a + b + c + d;
  const prA = (a + d) / n;
  const y1 = (a + b) / n, y2 = (a + c) / n;
  const prE = y1 * y2 + (1 - y1) * (1 - y2);
  return { n, prA, prE, y1, y2, kappa: prE === 1 ? 0 : (prA - prE) / (1 - prE) };
}
export function kappaLabel(k) {
  if (k <= 0) return k < 0 ? "disagreement" : "no agreement beyond chance";
  if (k <= 0.2) return "slight";
  if (k <= 0.4) return "fair";
  if (k <= 0.6) return "moderate";
  if (k <= 0.8) return "substantial";
  return "almost perfect";
}
const BANDS = ["disagreement", "slight", "fair", "moderate", "substantial", "almost perfect"];

export function genKappa(seed) {
  const rnd = mulberry32(seed);
  for (let attempt = 0; attempt < 80; attempt++) {
    const n = pick(rnd, [50, 100, 200]);
    const negative = rnd() < 0.2;
    let a, b, c, d;
    if (negative) { a = int(rnd, 1, n / 10); d = int(rnd, 1, n / 10); b = int(rnd, 1, n - a - d - 1); c = n - a - b - d; }
    else { a = int(rnd, n / 10, n / 2); d = int(rnd, n / 10, n - a - 2); b = int(rnd, 1, n - a - d - 1); c = n - a - b - d; }
    if ([a, b, c, d].some((x) => x < 1)) continue;
    const k = kappaParts(a, b, c, d);
    const kr = Math.round(k.kappa * 100) / 100;
    if (Math.abs(k.kappa - kr) > 0.004 && Math.abs(k.kappa * 100 - Math.round(k.kappa * 100)) > 0.4) { /* fine */ }
    // avoid band edges so the interpretation is unambiguous
    if ([0, 0.2, 0.4, 0.6, 0.8].some((e) => Math.abs(k.kappa - e) < 0.015)) continue;
    const label = kappaLabel(k.kappa);
    const forgotNo = (k.prA - k.y1 * k.y2) / (1 - k.y1 * k.y2);
    const rowBug = ((a + b) / n) * ((c + d) / n) * 2;
    const rowKappa = (k.prA - rowBug) / (1 - rowBug);
    const wrongBand = BANDS[Math.min(5, Math.max(0, BANDS.indexOf(label === "no agreement beyond chance" ? "slight" : label) + (rnd() < 0.5 ? 1 : -1)))];
    const t = (val, lab) => `κ ≈ ${fmt(Math.round(val * 100) / 100, 2)} (${lab})`;
    const cands = [
      { text: t(k.kappa, label), val: [r3(k.kappa), label], correct: true, fb: "Pr(a) en Pr(e) correct berekend en op de schaal gelegd." },
      { text: t(k.prA, kappaLabel(k.prA)), val: [r3(k.prA), kappaLabel(k.prA)], fb: "dit is de ruwe overeenstemming Pr(a), zonder correctie voor toeval." },
      { text: t(forgotNo, kappaLabel(forgotNo)), val: [r3(forgotNo), kappaLabel(forgotNo)], fb: "hier is alleen Pr(e, ja) meegenomen; de No-term ontbreekt in Pr(e)." },
      { text: t(rowKappa, kappaLabel(rowKappa)), val: [r3(rowKappa), kappaLabel(rowKappa)], fb: "hier zijn de rijtotalen met elkaar vermenigvuldigd in plaats van rij × kolom." },
      { text: t(k.kappa, wrongBand), val: [r3(k.kappa), wrongBand], fb: `de waarde klopt, maar ${fmt(Math.round(k.kappa * 100) / 100, 2)} valt niet in de band '${wrongBand}'.` },
    ];
    if (new Set(cands.map((x) => x.text)).size < 4) continue;
    return {
      ...base("kappa", seed, "Cohen's Kappa (gegenereerd)", "L03", "cohens-kappa"),
      question: `Two annotators labelled ${n} items. What is Cohen's kappa, and how is it interpreted?\n\n${table("", ["A1: Yes", "A1: No"], ["A2: Yes", "A2: No"], [[a, b], [c, d]])}`,
      ...assemble(rnd, cands),
      explanation: `Kappa corrigeert de gemeten overeenstemming Pr(a) = ${fmt(r3(k.prA))} voor toevallige overeenstemming Pr(e) = ${fmt(r3(k.prE))}. ${k.kappa < 0 ? "Hier zijn de annotators het minder vaak eens dan toeval: κ < 0." : `Dat geeft κ ≈ ${fmt(Math.round(k.kappa * 100) / 100, 2)}: ${label}.`}`,
      steps: [`- Pr(a) = (${a} + ${d}) / ${n} = ${fmt(r3(k.prA))}`, `- A1 ja = ${a + b}/${n} = ${fmt(r3(k.y1))}; A2 ja = ${a + c}/${n} = ${fmt(r3(k.y2))}`,
        `- Pr(e) = ${fmt(r3(k.y1))}·${fmt(r3(k.y2))} + ${fmt(r3(1 - k.y1))}·${fmt(r3(1 - k.y2))} = ${fmt(r3(k.prE))}`,
        `- κ = (${fmt(r3(k.prA))} − ${fmt(r3(k.prE))}) / (1 − ${fmt(r3(k.prE))}) = **${fmt(r3(k.kappa))}** → ${label}`].join("\n"),
      hint: "κ = (Pr(a) − Pr(e)) / (1 − Pr(e)); Pr(e) = P(A1 ja)·P(A2 ja) + P(A1 nee)·P(A2 nee). Schaal: ≤0.20 slight, ≤0.40 fair, ≤0.60 moderate, ≤0.80 substantial.",
      simple_example: "Twee docenten die allebei bijna altijd een 6 geven, zijn het vaak eens zonder echt hetzelfde te vinden. Kappa trekt dat toeval eraf.",
      check: { kind: "kappa", table: [[a, b], [c, d]], outputs: ["kappa", "label"] },
    };
  }
  throw new Error("genKappa: no distinct options");
}

// ------------------------------------------------------------------ 3. ranking
export function rankMetrics(ranks, n = 3) {
  const q = ranks.length;
  const rr = ranks.map((r) => (r ? 1 / r : 0));
  return { mrr: rr.reduce((a, b) => a + b, 0) / q, acc1: ranks.filter((r) => r === 1).length / q, success: ranks.filter((r) => r && r <= n).length / q, rr };
}

export function genRanking(seed) {
  const rnd = mulberry32(seed);
  for (let attempt = 0; attempt < 80; attempt++) {
    const qn = int(rnd, 4, 5);
    const ranks = Array.from({ length: qn }, () => (rnd() < 0.18 ? null : int(rnd, 1, 5)));
    if (!ranks.some((r) => r == null)) ranks[int(rnd, 0, qn - 1)] = null;
    if (ranks.filter(Boolean).length < 2) continue;
    const n = pick(rnd, [2, 3]);
    const m = rankMetrics(ranks, n);
    const metric = pick(rnd, ["mrr", "mrr", "success", "acc1"]);
    const found = ranks.filter(Boolean);
    const meanRank = found.reduce((a, b) => a + b, 0) / found.length;
    const mrrNoZero = m.rr.reduce((a, b) => a + b, 0) / found.length;
    const cands = metric === "mrr" ? [
      { text: fmt(r3(m.mrr)), val: r3(m.mrr), correct: true, fb: "gemiddelde reciprocal rank over álle queries, gemist = 0." },
      { text: fmt(r3(mrrNoZero)), val: r3(mrrNoZero), fb: "hier is de gemiste query weggelaten (delen door het aantal gevonden queries)." },
      { text: fmt(r3(meanRank)), val: r3(meanRank), fb: "dit is de gemiddelde rank, niet de gemiddelde reciproke rank." },
      { text: fmt(r3(1 / meanRank)), val: r3(1 / meanRank), fb: "1 / gemiddelde rank is niet hetzelfde als het gemiddelde van 1/rank." },
      { text: fmt(r3(m.acc1)), val: r3(m.acc1), fb: "dit is accuracy@1." },
    ] : metric === "success" ? [
      { text: fmt(r3(m.success)), val: r3(m.success), correct: true, fb: `aandeel queries met het juiste antwoord in de top ${n}.` },
      { text: fmt(r3(m.acc1)), val: r3(m.acc1), fb: "dit is accuracy@1 (alleen plek 1)." },
      { text: fmt(r3(rankMetrics(ranks, 5).success)), val: r3(rankMetrics(ranks, 5).success), fb: "dit is success@5, niet de gevraagde n." },
      { text: fmt(r3(m.mrr)), val: r3(m.mrr), fb: "dit is de MRR." },
      { text: fmt(r3(rankMetrics(ranks, n - 1).success)), val: r3(rankMetrics(ranks, n - 1).success), fb: `dit is success@${n - 1}: rank ${n} telt ook mee.` },
    ] : [
      { text: fmt(r3(m.acc1)), val: r3(m.acc1), correct: true, fb: "alleen queries met het juiste antwoord op plek 1 tellen." },
      { text: fmt(r3(m.success)), val: r3(m.success), fb: `dit is success@${n}.` },
      { text: fmt(r3(m.mrr)), val: r3(m.mrr), fb: "dit is de MRR." },
      { text: fmt(r3(ranks.filter((r) => r === 1).length / found.length)), val: r3(ranks.filter((r) => r === 1).length / found.length), fb: "hier is de gemiste query weggelaten." },
    ];
    if (new Set(cands.map((c) => c.text)).size < 4 || cands.slice(1).some((c) => c.text === cands[0].text)) continue;
    const label = { mrr: "the Mean Reciprocal Rank (MRR)", success: `success@${n}`, acc1: "accuracy@1" }[metric];
    const rankText = ranks.map((r) => (r ? String(r) : "not found")).join(", ");
    return {
      ...base("ranking", seed, "Ranking-evaluatie (gegenereerd)", "L03", "ranking-evaluatie"), cluster: "metrics",
      question: `A search system is evaluated on ${qn} queries, each with exactly one correct answer. The correct answer appears at rank: ${rankText}. What is ${label}?`,
      ...assemble(rnd, cands),
      explanation: "Reciprocal rank = 1/positie van het juiste antwoord, 0 als het niet gevonden is; MRR is het gemiddelde over álle queries. accuracy@1 telt alleen plek 1, success@n alles in de top n.",
      steps: [`- RR per query: ${m.rr.map((x) => (x ? (x === 1 ? "1" : `1/${Math.round(1 / x)}`) : "0")).join(", ")}`,
        `- MRR = ${fmt(r3(m.rr.reduce((a, b) => a + b, 0)))} / ${qn} = ${fmt(r3(m.mrr))}`,
        `- accuracy@1 = ${ranks.filter((r) => r === 1).length}/${qn} = ${fmt(r3(m.acc1))}; success@${n} = ${ranks.filter((r) => r && r <= n).length}/${qn} = ${fmt(r3(m.success))}`].join("\n"),
      hint: "RR = 1/rank (0 als niet gevonden). MRR = gemiddelde RR over alle queries.",
      simple_example: "Plek 1 = 1 punt, plek 2 = ½, plek 3 = ⅓, niet gevonden = 0. MRR is je gemiddelde aantal punten per zoekopdracht.",
      check: { kind: "rank", ranks, metrics: [metric === "acc1" ? "acc@1" : metric === "success" ? `success@${n}` : "mrr"] },
    };
  }
  throw new Error("genRanking: no distinct options");
}

// ------------------------------------------------------------------ 4. TF-IDF
export const tfidf = (N, df, tc) => (tc > 0 ? (1 + Math.log10(tc)) * Math.log10(N / df) : 0);

export function genTfidf(seed) {
  const rnd = mulberry32(seed);
  for (let attempt = 0; attempt < 80; attempt++) {
    const N = pick(rnd, [1e4, 1e5, 1e6]);
    const df = pick(rnd, [10, 100, 1000, 10000].filter((x) => x < N));
    const tc = rnd() < 0.12 ? 0 : int(rnd, 1, 10);
    const idf = Math.log10(N / df);
    const correct = tfidf(N, df, tc);
    const cands = [
      { text: fmt(r3(correct), 2), val: r3(correct), correct: true, fb: tc === 0 ? "een term die niet voorkomt heeft tf = 0, dus tf-idf = 0." : "log-tf maal idf, allebei met log₁₀." },
      { text: fmt(r3(tc * idf), 2), val: r3(tc * idf), fb: "de ruwe telling maal idf: de log-frequentie is vergeten." },
      { text: fmt(r3(tc > 0 ? Math.log10(tc) * idf : 0), 2), val: r3(tc > 0 ? Math.log10(tc) * idf : 0), fb: "de +1 in tf = 1 + log₁₀(count) is vergeten." },
      { text: fmt(r3(tc > 0 ? (1 + Math.log(tc)) * Math.log(N / df) : 0), 2), val: r3(tc > 0 ? (1 + Math.log(tc)) * Math.log(N / df) : 0), fb: "hier is ln gebruikt in plaats van log₁₀." },
      { text: fmt(r3(idf), 2), val: r3(idf), fb: "dit is alleen de idf." },
      { text: fmt(r3(tc > 0 ? 1 + Math.log10(tc) : 1), 2), val: r3(tc > 0 ? 1 + Math.log10(tc) : 1), fb: "dit is alleen de tf." },
    ];
    if (new Set(cands.map((c) => c.text)).size < 4 || cands.slice(1).some((c) => c.text === cands[0].text)) continue;
    return {
      ...base("tfidf", seed, "TF-IDF (gegenereerd)", "L05", "tf-idf"),
      question: `A collection has ${N.toLocaleString("en-US")} documents; the term appears in ${df.toLocaleString("en-US")} of them. In document d it occurs ${tc} time${tc === 1 ? "" : "s"}. Using tf = 1 + log₁₀(count) (0 if count = 0) and idf = log₁₀(N/df), what is the tf-idf?`,
      ...assemble(rnd, cands),
      explanation: "De log-tf zorgt dat 10 keer voorkomen niet 10 keer zo zwaar weegt, en idf beloont zeldzame termen. Let op de randgevallen: count = 0 geeft tf = 0, en een term in alle documenten heeft idf = 0.",
      steps: [`- idf = log₁₀(${N} / ${df}) = ${fmt(r3(idf))}`, `- tf = ${tc > 0 ? `1 + log₁₀(${tc}) = ${fmt(r3(1 + Math.log10(tc)))}` : "0 (de term komt niet voor)"}`, `- tf-idf = **${fmt(r3(correct), 2)}**`].join("\n"),
      hint: "tf = 1 + log₁₀(count) (0 bij count 0); idf = log₁₀(N/df); tf-idf = tf · idf.",
      simple_example: "Een woord dat in weinig documenten staat is een goede zoekterm (hoge idf); vaker voorkomen in jouw document telt mee, maar via de log.",
      check: { kind: "tfidf", N, terms: [{ df, tc }] },
    };
  }
  throw new Error("genTfidf: no distinct options");
}

// ------------------------------------------------------------------ 5. scaling vs standardization
export function genScaling(seed) {
  const rnd = mulberry32(seed);
  if (rnd() < 0.2) {
    const cands = [
      { text: "Fit the scaler (min/max or mean/σ) on the training set only, and apply that same transformation to the test set", correct: true, fb: "zo lekt er geen informatie uit de testset in de training." },
      { text: "Fit the scaler on train and test together, so that both sets get exactly the same scale", fb: "dit is data leakage: statistieken van de testset sturen de training (Wooclap Q37)." },
      { text: "Fit a separate scaler on the test set, so the test data is scaled with its own statistics", fb: "dan wordt de testset anders behandeld dan nieuwe data in productie, en de vergelijking klopt niet." },
      { text: "Scaling is only allowed after the model has been trained", fb: "scaling hoort bij preprocessing vóór het trainen, gefit op de trainset." },
    ];
    return {
      ...base("scaling", seed, "Scaling & data leakage (gegenereerd)", "L05", "feature-normalisatie"), type: "single", calc: false,
      question: "You standardize a feature before training a classifier. How should the scaler be fitted to avoid data leakage?",
      ...assemble(rnd, cands),
      explanation: "Alles wat je 'leert' van data (ook gemiddelde, σ, min en max) mag alleen uit de trainset komen. De testset moet ongezien blijven, anders is je score te optimistisch.",
      steps: "- Fit op train: bereken μ, σ (of min, max) op de trainset\n- Transformeer train én test met díe waarden",
      hint: null, simple_example: "Je mag tijdens het leren niet het gemiddelde cijfer van het echte tentamen kennen.", check: null,
    };
  }
  for (let attempt = 0; attempt < 50; attempt++) {
    const k = pick(rnd, [1, 2, 3, 5]);
    const mean = int(rnd, 3, 12) * 5;
    const vals = shuffle(rnd, [-6, -2, 0, 2, 6].map((d) => mean + d * k));
    const sigma = 4 * k;
    const min = Math.min(...vals), max = Math.max(...vals);
    const x = pick(rnd, vals.filter((v) => v !== mean));
    const askStd = rnd() < 0.5;
    const scaled = (x - min) / (max - min), z = (x - mean) / sigma;
    const correct = askStd ? z : scaled;
    const cands = [
      { text: fmt(r3(correct)), val: r3(correct), correct: true, fb: askStd ? "(x − μ)/σ: aantal standaarddeviaties boven of onder het gemiddelde." : "(x − min)/(max − min): de positie tussen minimum en maximum." },
      { text: fmt(r3(askStd ? scaled : z)), val: r3(askStd ? scaled : z), fb: askStd ? "dit is min-max scaling, niet standardization." : "dit is de z-score (standardization), niet scaling." },
      { text: fmt(r3(x / max)), val: r3(x / max), fb: "gedeeld door max in plaats van (max − min)." },
      { text: fmt(r3((x - min) / sigma)), val: r3((x - min) / sigma), fb: "het minimum afgetrokken maar door σ gedeeld: een mix van beide formules." },
      { text: fmt(r3((x - mean) / (max - min))), val: r3((x - mean) / (max - min)), fb: "het gemiddelde afgetrokken maar door het bereik gedeeld." },
    ];
    if (new Set(cands.map((c) => c.text)).size < 4 || cands.slice(1).some((c) => c.text === cands[0].text)) continue;
    return {
      ...base("scaling", seed, "Scaling vs standardization (gegenereerd)", "L05", "feature-normalisatie"),
      question: `A feature has the training values [${vals.join(", ")}] (mean ${mean}, population standard deviation ${sigma}). What is the **${askStd ? "standardized (z-score)" : "min-max scaled"}** value of x = ${x}?`,
      ...assemble(rnd, cands),
      explanation: "Scaling zet een feature naar [0, 1] met (x − min)/(max − min); standardization naar gemiddelde 0 en σ 1 met (x − μ)/σ. Verwissel ze niet, en fit ze alleen op de trainset.",
      steps: [`- min = ${min}, max = ${max}, μ = ${mean}, σ = ${sigma}`, `- Scaled = (${x} − ${min}) / (${max} − ${min}) = ${fmt(r3(scaled))}`, `- Standardized = (${x} − ${mean}) / ${sigma} = ${fmt(r3(z))}`, `- Gevraagd: **${fmt(r3(correct))}**`].join("\n"),
      hint: "Scaling: (x − min)/(max − min). Standardization: (x − μ)/σ.",
      simple_example: "Scaling = 'hoeveel procent van de weg tussen kleinste en grootste?'; standardization = 'hoeveel standaarddeviaties boven het gemiddelde?'.",
      check: { kind: "scale", x, min, max, mean, std: sigma },
    };
  }
  throw new Error("genScaling: no distinct options");
}

// ------------------------------------------------------------------ 6. neural network forward pass
const sigmoid = (z) => 1 / (1 + Math.exp(-z));
export const softmax = (z) => { const e = z.map(Math.exp); const s = e.reduce((a, b) => a + b, 0); return e.map((x) => x / s); };
export const xorNet = (x1, x2) => { const h1 = Math.max(0, x1 + x2), h2 = Math.max(0, x1 + x2 - 1); return { h1, h2, y: h1 - 2 * h2 }; };

export function genNeural(seed) {
  const rnd = mulberry32(seed);
  const variant = pick(rnd, ["neuron", "neuron", "softmax", "xor"]);
  for (let attempt = 0; attempt < 80; attempt++) {
    if (variant === "neuron") {
      const x = [int(rnd, -2, 3), int(rnd, -2, 3)];
      const w = [pick(rnd, [-1.5, -1, -0.5, 0.5, 1, 1.5, 2]), pick(rnd, [-1.5, -1, -0.5, 0.5, 1, 1.5, 2])];
      const b = pick(rnd, [-2, -1, -0.5, 0, 0.5, 1, 2]);
      const act = pick(rnd, ["ReLU", "sigmoid"]);
      const z = w[0] * x[0] + w[1] * x[1] + b;
      const zNoB = z - b;
      if (act === "sigmoid" && Math.abs(z) > 3) continue; // saturated: options would look identical
      const f = (v) => (act === "ReLU" ? Math.max(0, v) : sigmoid(v));
      const correct = f(z);
      const cands = [
        { text: fmt(r3(correct)), val: r3(correct), correct: true, fb: `z = w·x + b = ${fmt(z)}, daarna ${act}.` },
        { text: fmt(r3(f(zNoB))), val: r3(f(zNoB)), fb: "de bias b is vergeten." },
        { text: fmt(r3(z)), val: r3(z), fb: "de activatiefunctie is niet toegepast (lineaire optelling)." },
        { text: fmt(r3(act === "ReLU" ? sigmoid(z) : Math.max(0, z))), val: r3(act === "ReLU" ? sigmoid(z) : Math.max(0, z)), fb: `dit is de ${act === "ReLU" ? "sigmoid" : "ReLU"}, niet de gevraagde ${act}.` },
        { text: fmt(r3(act === "ReLU" ? Math.abs(z) : sigmoid(-z))), val: r3(act === "ReLU" ? Math.abs(z) : sigmoid(-z)), fb: act === "ReLU" ? "ReLU maakt negatieve waarden 0, niet positief." : "het teken van z is omgedraaid." },
      ];
      if (new Set(cands.map((c) => c.text)).size < 4 || cands.slice(1).some((c) => c.text === cands[0].text)) continue;
      return {
        ...base("neural", seed, "Neuraal netwerk (gegenereerd)", "L01-L02", "neurale-netwerken"),
        question: `A single neural unit has input x = (${x.join(", ")}), weights w = (${w.join(", ")}) and bias b = ${b}. What is its output with a **${act}** activation?`,
        ...assemble(rnd, cands),
        explanation: "Een neuron berekent eerst z = w·x + b en past daarna de activatie toe: ReLU = max(z, 0), sigmoid = 1/(1 + e^(−z)). Veelgemaakte fouten zijn de bias vergeten en de activatie overslaan.",
        steps: [`- z = ${w[0]}·${x[0]} + ${w[1]}·${x[1]} + ${b} = **${fmt(z)}**`, `- ${act}(${fmt(z)}) = **${fmt(r3(correct))}**`].join("\n"),
        hint: "z = w·x + b; ReLU(z) = max(z, 0); σ(z) = 1/(1 + e^(−z)).",
        simple_example: "Een neuron is een stemmachine: gewogen stemmen plus een startbonus (bias), en een poortwachter (activatie) die bepaalt wat doorgaat.",
        check: { kind: "neuron", x, w, b },
        neuronOutput: act,
      };
    }
    if (variant === "softmax") {
      const z = [pick(rnd, [0, 0.5, 1, 1.5, 2, 3]), pick(rnd, [-1, 0, 0.5, 1, 2]), pick(rnd, [-1.2, -0.5, 0, 1])];
      const i = int(rnd, 0, 2);
      const s = softmax(z);
      const zsum = z.reduce((a, b) => a + b, 0);
      const naive = zsum ? z[i] / zsum : 0;
      const cands = [
        { text: fmt(r3(s[i])), val: r3(s[i]), correct: true, fb: "e^(zᵢ) gedeeld door de som van alle e^(zⱼ)." },
        { text: fmt(r3(naive)), val: r3(naive), fb: "z gedeeld door de som van z: zonder exponent is het geen softmax." },
        { text: fmt(r3(sigmoid(z[i]))), val: r3(sigmoid(z[i])), fb: "dit is de sigmoid van één score; softmax normaliseert over alle klassen." },
        { text: fmt(r3(1 / 3)), val: r3(1 / 3), fb: "1/3 geldt alleen als alle scores gelijk zijn." },
      ];
      if (new Set(cands.map((c) => c.text)).size < 4 || cands.slice(1).some((c) => c.text === cands[0].text)) continue;
      return {
        ...base("neural", seed, "Softmax (gegenereerd)", "L01-L02", "neurale-netwerken"),
        question: `The output layer produces the scores z = [${z.join(", ")}]. What is the softmax probability of class ${i + 1}?`,
        ...assemble(rnd, cands),
        explanation: "Softmax zet scores om in een kansverdeling: exponentieer elke score en deel door de som van alle exponenten. De kansen tellen op tot 1.",
        steps: [`- e^z = [${z.map((v) => fmt(r3(Math.exp(v)))).join(", ")}]`, `- som = ${fmt(r3(z.map(Math.exp).reduce((a, b) => a + b, 0)))}`, `- softmax = [${s.map((v) => fmt(r3(v))).join(", ")}] → klasse ${i + 1}: **${fmt(r3(s[i]))}**`].join("\n"),
        hint: "softmax(zᵢ) = e^(zᵢ) / Σⱼ e^(zⱼ).",
        simple_example: "Softmax blaast elke score op met e^x en rekent dan het percentage van het totaal uit.",
        check: { kind: "softmax", z, i },
      };
    }
    const [x1, x2] = [int(rnd, 0, 1), int(rnd, 0, 1)];
    const { h1, h2, y } = xorNet(x1, x2);
    const noRelu = { h2: x1 + x2 - 1 };
    const cands = [
      { text: `h = [${h1}, ${h2}], y = ${y}`, val: [h1, h2, y], correct: true, fb: "ReLU per hidden unit, daarna y = h₁ − 2h₂." },
      { text: `h = [${h1}, ${noRelu.h2}], y = ${h1 - 2 * noRelu.h2}`, val: [h1, noRelu.h2, h1 - 2 * noRelu.h2], fb: "ReLU niet toegepast: negatieve waarden blijven staan." },
      { text: `h = [${x1}, ${x2}], y = ${x1 - 2 * x2}`, val: [x1, x2, x1 - 2 * x2], fb: "de hidden layer kopieert hier alleen de input; de gewichten en bias zijn vergeten." },
      { text: `h = [${h1}, ${h2}], y = ${h1 + 2 * h2}`, val: [h1, h2, h1 + 2 * h2], fb: "het gewicht −2 van h₂ is als +2 gebruikt." },
    ];
    if (new Set(cands.map((c) => c.text)).size < 3) continue;
    return {
      ...base("neural", seed, "XOR-netwerk (gegenereerd)", "L01-L02", "neurale-netwerken"),
      question: `The XOR network from L02 uses h₁ = ReLU(x₁ + x₂), h₂ = ReLU(x₁ + x₂ − 1) and y = h₁ − 2·h₂. What are h and y for input [${x1}, ${x2}]?`,
      ...assemble(rnd, cands),
      explanation: "De verborgen laag zet [0,1] en [1,0] op hetzelfde punt [1,0], waardoor XOR lineair scheidbaar wordt. Reken per hidden unit eerst de gewogen som plus bias, dan ReLU, en daarna de output.",
      steps: [`- h₁ = ReLU(${x1} + ${x2}) = ${h1}`, `- h₂ = ReLU(${x1} + ${x2} − 1) = ${h2}`, `- y = ${h1} − 2·${h2} = **${y}**`].join("\n"),
      hint: "Eerst gewogen som + bias per hidden unit, dan ReLU, dan de output-unit.",
      simple_example: "XOR is 'óf koffie óf thee, niet allebei'. De verborgen laag maakt eerst nieuwe kenmerken waarna een simpele regel wél werkt.",
      check: { kind: "xor", x: [x1, x2] },
    };
  }
  throw new Error("genNeural: no distinct options");
}

// ------------------------------------------------------------------ 7. confusion of the inverse (Utts 2003)
export function bayesTable(prevalence, sensitivity, specificity, pop = 100000) {
  const sick = Math.round(pop * prevalence), healthy = pop - sick;
  const tp = Math.round(sick * sensitivity), fp = Math.round(healthy * (1 - specificity));
  return { sick, healthy, tp, fn: sick - tp, fp, tn: healthy - fp, ppv: tp / (tp + fp) };
}

export function genInverse(seed) {
  const rnd = mulberry32(seed);
  for (let attempt = 0; attempt < 50; attempt++) {
    const prev = pick(rnd, [0.01, 0.02, 0.03, 0.04, 0.05]);
    const sens = pick(rnd, [0.8, 0.85, 0.9, 0.95]);
    const spec = pick(rnd, [0.85, 0.9, 0.95]);
    const t = bayesTable(prev, sens, spec);
    const fpOnSick = t.tp / (t.tp + Math.round(t.sick * (1 - spec)));
    const pct = (x) => `${fmt(Math.round(x * 1000) / 10, 1)}%`;
    const cands = [
      { text: pct(t.ppv), val: r3(t.ppv), correct: true, fb: "echt-positieven gedeeld door álle positieven." },
      { text: pct(sens), val: sens, fb: "dit is P(positief | ziek): confusion of the inverse." },
      { text: pct(spec), val: spec, fb: "dit is de specificiteit, de kans op een negatieve test bij gezonden." },
      { text: pct(fpOnSick), val: r3(fpOnSick), fb: "de vals-positieven zijn berekend op de zieken in plaats van op de gezonden." },
      { text: pct(prev), val: prev, fb: "dit is de prevalentie vóór de test; een positieve test verhoogt de kans." },
    ];
    if (new Set(cands.map((c) => c.text)).size < 4 || cands.slice(1).some((c) => c.text === cands[0].text)) continue;
    return {
      ...base("inverse", seed, "Confusion of the inverse (gegenereerd)", "Papers", "utts-confusion-of-the-inverse"),
      question: `A disease affects ${pct(prev)} of a population. A test detects ${pct(sens)} of sick people (sensitivity) and correctly gives a negative result for ${pct(spec)} of healthy people (specificity). A random person tests positive. What is the probability that this person is actually sick?`,
      ...assemble(rnd, cands),
      explanation: "Verwar P(ziek | positief) niet met P(positief | ziek). Maak een 'hypothetical hundred thousand'-tabel: bij een zeldzame ziekte zijn er veel meer gezonden, dus hun vals-positieven domineren de positieve uitslagen (Utts' mammografievoorbeeld: 800/10.700 = 7,5%).",
      steps: `| | Test + | Test − | Totaal |\n|---|---|---|---|\n| Ziek | ${t.tp} | ${t.fn} | ${t.sick} |\n| Gezond | ${t.fp} | ${t.tn} | ${t.healthy} |\n| Totaal | ${t.tp + t.fp} | ${t.fn + t.tn} | 100000 |\n\nP(ziek | +) = ${t.tp} / ${t.tp + t.fp} ≈ **${pct(t.ppv)}**`,
      hint: "Maak een tabel voor 100.000 mensen en deel echt-positief door alle positieven.",
      simple_example: "Een inbraakalarm dat bijna nooit een inbraak mist, maar af en toe bij een kat afgaat: omdat er veel meer katten dan inbrekers zijn, is een alarm meestal een kat.",
      check: { kind: "bayes", prevalence: prev, sensitivity: sens, fpr: Math.round((1 - spec) * 1e6) / 1e6 },
    };
  }
  throw new Error("genInverse: no distinct options");
}

// ------------------------------------------------------------------ 8. α-algorithm
export function alphaAnalyse(traces) {
  const succ = new Set();
  for (const t of traces) for (let i = 0; i + 1 < t.length; i++) succ.add(t[i] + t[i + 1]);
  const acts = [...new Set(traces.join(""))].sort();
  const rel = (x, y) => {
    const xy = succ.has(x + y), yx = succ.has(y + x);
    return xy && !yx ? "→" : yx && !xy ? "←" : xy ? "∥" : "#";
  };
  const subsets = [];
  for (let m = 1; m < 1 << acts.length; m++) subsets.push(acts.filter((_, i) => m & (1 << i)));
  const indep = (S) => S.every((a) => S.every((b) => rel(a, b) === "#"));
  const XL = [];
  for (const A of subsets) if (indep(A)) for (const B of subsets) if (indep(B) && A.every((a) => B.every((b) => rel(a, b) === "→"))) XL.push([A, B]);
  const sub = (S, T) => S.every((x) => T.includes(x));
  const YL = XL.filter(([A, B]) => !XL.some(([A2, B2]) => (A2.length + B2.length > A.length + B.length) && sub(A, A2) && sub(B, B2)));
  return { succ, acts, rel, XL, YL, places: YL.length + 2, TI: [...new Set(traces.map((t) => t[0]))].sort(), TO: [...new Set(traces.map((t) => t.at(-1)))].sort() };
}
const setTxt = (S) => `{${S.join(", ")}}`;
const pairTxt = ([A, B]) => `(${setTxt(A)}, ${setTxt(B)})`;

/** Random structured log over a start activity, a middle part and an end activity. */
function randomLog(rnd) {
  const letters = shuffle(rnd, ["b", "c", "d", "e", "f", "g"]);
  const [x, y, z, w] = letters;
  const templates = [
    { name: "parallel", traces: [`a${x}${y}h`, `a${y}${x}h`], desc: `${x} ∥ ${y}` },
    { name: "choice", traces: [`a${x}h`, `a${y}h`], desc: `${x} # ${y}` },
    { name: "parallel + choice", traces: [`a${x}${y}h`, `a${y}${x}h`, `a${z}h`], desc: `(${x} ∥ ${y}) # ${z}` },
    { name: "sequence + choice", traces: [`a${x}${y}h`, `a${x}${z}h`], desc: `${x} → (${y} # ${z})` },
    { name: "choice then parallel", traces: [`a${x}${z}${w}h`, `a${x}${w}${z}h`, `a${y}${z}${w}h`, `a${y}${w}${z}h`], desc: `(${x} # ${y}) → (${z} ∥ ${w})` },
  ];
  const t = pick(rnd, templates);
  return { ...t, traces: t.traces.map((s) => s.split("")) };
}

export function genAlpha(seed) {
  const rnd = mulberry32(seed);
  for (let attempt = 0; attempt < 80; attempt++) {
    const log = randomLog(rnd);
    const counts = log.traces.map(() => int(rnd, 1, 5));
    const A = alphaAnalyse(log.traces);
    const logTxt = `L = [${log.traces.map((t, i) => `⟨${t.join(",")}⟩${counts[i] > 1 ? `^${counts[i]}` : ""}`).join(", ")}]`;
    const footprint = A.acts.map((x) => `| **${x}** | ${A.acts.map((y) => A.rel(x, y)).join(" | ")} |`).join("\n");
    const steps = [`- Directe opvolging (>): ${[...A.succ].sort().map((s) => `${s[0]}>${s[1]}`).join(", ")}`,
      `- Footprint:\n\n| | ${A.acts.join(" | ")} |\n|---|${"---|".repeat(A.acts.length)}\n${footprint}\n`,
      `- T_I = ${setTxt(A.TI)}, T_O = ${setTxt(A.TO)}`, `- X_L: ${A.XL.length} pairs; Y_L (maximaal): ${A.YL.map(pairTxt).join(", ")}`,
      `- Places = |Y_L| + 2 = ${A.places}`].join("\n");
    const variant = pick(rnd, ["relation", "places", "yl"]);
    const common = {
      ...base("alpha", seed, "α-algoritme (gegenereerd)", "L06-L07", "alpha-algoritme"),
      explanation: "Bepaal eerst alle directe opvolgingen (>), dan per paar: → als alleen x > y, ∥ als beide kanten op, # als ze nooit naast elkaar staan. Y_L bevat de maximale pairs (A, B) met A → B en binnen A en B alles #; elk pair wordt één place, plus iL en oL.",
      steps, hint: "x → y: x > y en niet y > x · x ∥ y: beide · x # y: geen van beide. Places = |Y_L| + 2.",
      simple_example: "Kijk wie direct achter wie in de rij staat: in beide volgordes = tegelijk (∥), altijd dezelfde kant op = oorzaak (→), nooit naast elkaar = los van elkaar (#).",
      check: { kind: "alpha", log: log.traces.map((t, i) => [t.join(""), counts[i]]) },
    };
    if (variant === "relation") {
      const pairs = [];
      for (const x of A.acts) for (const y of A.acts) if (x < y && x !== "a" && y !== "h") pairs.push([x, y]);
      const [x, y] = pick(rnd, pairs);
      const truth = A.rel(x, y);
      const fbFor = { "→": `${x} staat wel direct voor ${y}, maar nooit andersom.`, "←": `${y} staat wel direct voor ${x}, maar nooit andersom.`, "∥": `${x} en ${y} komen in beide volgordes direct na elkaar voor.`, "#": `${x} en ${y} staan nooit direct naast elkaar.` };
      const cands = ["→", "←", "∥", "#"].map((r) => ({ text: `${x} ${r} ${y}`, val: r, correct: r === truth, fb: r === truth ? fbFor[r] : `in de log geldt ${x} ${truth} ${y}: ${fbFor[truth]}` }));
      return { ...common, question: `For the event log ${logTxt}, which log-based ordering relation holds between ${x} and ${y}?`, ...assemble(rnd, cands), check: { ...common.check, relation: [x, y] } };
    }
    if (variant === "places") {
      const cands = [
        { text: String(A.places), val: A.places, correct: true, fb: "één place per maximale pair in Y_L, plus iL en oL." },
        { text: String(A.YL.length), val: A.YL.length, fb: "iL en oL zijn vergeten." },
        { text: String(A.XL.length + 2), val: A.XL.length + 2, fb: "hier zijn alle pairs uit X_L geteld, ook de niet-maximale." },
        { text: String(A.YL.length + 1), val: A.YL.length + 1, fb: "maar één van iL en oL meegeteld." },
        { text: String(A.acts.length), val: A.acts.length, fb: "dit is het aantal transities (activiteiten), niet het aantal places." },
      ];
      if (new Set(cands.map((c) => c.text)).size < 4 || cands.slice(1).some((c) => c.text === cands[0].text)) continue;
      return { ...common, question: `Apply the α-algorithm to ${logTxt}. How many places does α(L) have, including iL and oL?`, ...assemble(rnd, cands), check: { ...common.check, output: "places" } };
    }
    const good = pick(rnd, A.YL);
    const nonMax = A.XL.filter(([P, Q]) => !A.YL.some(([P2, Q2]) => P2.join() === P.join() && Q2.join() === Q.join()));
    const parallelPair = [];
    for (const x of A.acts) for (const y of A.acts) if (x < y && A.rel(x, y) === "∥") parallelPair.push([x, y]);
    const fakes = [];
    if (nonMax.length) fakes.push({ pair: pick(rnd, nonMax), fb: "dit pair zit in X_L, maar is niet maximaal: er is een groter pair dat het bevat." });
    if (parallelPair.length) {
      const [x, y] = parallelPair[0];
      const pre = A.acts.find((p) => A.rel(p, x) === "→" && A.rel(p, y) === "→");
      if (pre) fakes.push({ pair: [[pre], [x, y]], fb: `${x} en ${y} zijn parallel (∥), dus ze mogen niet samen in één set.` });
    }
    const reversed = [good[1], good[0]];
    fakes.push({ pair: reversed, fb: "dit is de omgekeerde richting: het eerste deel moet causaal vóór het tweede komen." });
    const trs = A.acts.filter((v) => v !== "a" && v !== "h");
    fakes.push({ pair: [["a"], trs.slice(0, 2)], fb: "niet elk paar uit dit pair staat in een →-relatie met elkaar, of de set bevat geen #-elementen." });
    const isYL = (p) => A.YL.some(([P, Q]) => P.join() === p[0].join() && Q.join() === p[1].join());
    const cands = [{ text: pairTxt(good), val: pairTxt(good), correct: true, fb: "A → B voor alle combinaties, binnen beide sets alles #, en niet uit te breiden." },
      ...fakes.filter((f) => !isYL(f.pair)).map((f) => ({ text: pairTxt(f.pair), val: pairTxt(f.pair), fb: f.fb }))];
    if (new Set(cands.map((c) => c.text)).size < 3) continue;
    return { ...common, question: `For the event log ${logTxt}, which pair belongs to Y_L (the maximal pairs of the α-algorithm)?`, ...assemble(rnd, cands), check: { ...common.check, yl: true } };
  }
  throw new Error("genAlpha: no distinct options");
}

// ------------------------------------------------------------------ registry
const wrap = (name, fn) => (seed) => retrying(name, (attempt) => fn(attempt ? (seed + attempt * 1000003) >>> 0 : seed));

export const GENERATORS = {
  confusion: { label: "Confusion matrix (oriëntatie-flip)", fn: wrap("confusion", genConfusion), module: "L03/L04" },
  kappa: { label: "Cohen's Kappa", fn: wrap("kappa", genKappa), module: "L03" },
  ranking: { label: "Ranking (acc@1, success@n, MRR)", fn: wrap("ranking", genRanking), module: "L03" },
  tfidf: { label: "TF-IDF", fn: wrap("tfidf", genTfidf), module: "L05" },
  scaling: { label: "Scaling vs standardization", fn: wrap("scaling", genScaling), module: "L05" },
  neural: { label: "Neuraal netwerk (forward pass)", fn: wrap("neural", genNeural), module: "L02" },
  inverse: { label: "Confusion of the inverse (Utts)", fn: wrap("inverse", genInverse), module: "Paper 1" },
  alpha: { label: "α-algoritme (footprint, Y_L)", fn: wrap("alpha", genAlpha), module: "L07" },
};

export function generate(type, seed = Math.floor(Math.random() * 2 ** 31)) {
  const t = type === "mix" ? Object.keys(GENERATORS)[seed % Object.keys(GENERATORS).length] : type;
  return GENERATORS[t].fn(seed);
}
