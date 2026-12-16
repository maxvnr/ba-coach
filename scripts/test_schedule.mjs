// Scenario tests for src/lib/schedule.js on a fixed timeline (Tue 21:00 → exam Thu 12:00).
// Run: npm run test:schedule
import fs from "node:fs";
import * as S from "../src/lib/schedule.js";

const bank = JSON.parse(fs.readFileSync(new URL("../public/courses/ba-course.json", import.meta.url), "utf8")).questions;
const H = S.HOUR;
const T = (s) => new Date(s).getTime();
const f = (ts) => new Date(ts).toLocaleString("nl-NL", { weekday: "short", hour: "2-digit", minute: "2-digit" });
const exam = T("2026-12-17T12:00:00");
const tue21 = T("2026-12-15T21:00:00");
let fails = 0;
const ok = (cond, msg) => { console.log(`${cond ? "PASS" : "FAIL"} ${msg}`); if (!cond) fails++; };
const near = (a, b, tol = 1e-3) => Math.abs(a - b) <= tol;

console.log("--- FSRS-6 power law");
ok(near(S.retrievability(5, 5), 0.9), `R(t = S) = 0.9 (got ${S.retrievability(5, 5).toFixed(4)})`);
ok(S.retrievability(0, 2) === 1, "R(0) = 1");
ok(near(S.W[20], 0.1542) && S.retrievability(10, 2) > Math.pow(1 + 0 * 1, -1) - 1, "w20 = 0.1542");
const c1 = S.fsrsReview(null, 3, tue21);
ok(near(c1.S, 2.3065), `first Good: S0 = w2 = ${c1.S}`);
const c2 = S.fsrsReview(c1, 3, tue21 + 10 * H);
ok(c2.S >= c1.S, `same-day Good keeps or raises S (${c1.S.toFixed(3)} → ${c2.S.toFixed(3)})`);
const c3 = S.fsrsReview(c2, 1, tue21 + 30 * H);
ok(c3.S < c2.S, `Again after a day lowers S (${c2.S.toFixed(3)} → ${c3.S.toFixed(3)})`);
ok(S.projectR({}, exam) === 0, "unseen item projects R = 0");
const proj = S.projectR({ fsrs: c1 }, exam);
ok(proj > 0.85 && proj < 0.97, `one Good on Tue 21:00 projects R(Thu 12:00) = ${proj.toFixed(3)}`);

console.log("--- intervals relative to the exam");
ok(f(S.relearnDueAt(tue21, exam)) === "wo 07:00", `relearn Tue 21:00 -> ${f(S.relearnDueAt(tue21, exam))}`);
ok(f(S.relearnDueAt(T("2026-12-16T07:00:00"), exam)) === "wo 15:42", `relearn Wed 07:00 -> ${f(S.relearnDueAt(T("2026-12-16T07:00:00"), exam))}`);
ok(f(S.maintenanceDueAt(T("2026-12-16T07:00:00"), exam)) === "wo 20:03", `maintenance 0.45·Δt Wed 07:00 -> ${f(S.maintenanceDueAt(T("2026-12-16T07:00:00"), exam))}`);
ok(f(S.fragileDueAt(tue21, exam)) === "wo 04:01", `fragile 0.18·Δt Tue 21:00 -> ${f(S.fragileDueAt(tue21, exam))}`);
ok(S.relearnDueAt(T("2026-12-17T09:00:00"), exam) < exam - H + 1, "Thursday 09:00 relearn still lands before the exam");
ok(f(S.relearnDueAt(T("2026-12-16T18:00:00"), exam)) === "wo 23:24", `relearn Wed 18:00 (min 2.5 h, 0.30·Δt) -> ${f(S.relearnDueAt(T("2026-12-16T18:00:00"), exam))}`);

console.log("--- CBM 2×2 decision logic");
const ctx = (now, total, extra = {}) => ({ now, examAt: exam, totalAnswered: total, poolSize: 179, ...extra });
let r = S.applyAnswer(undefined, { exact: true, score: 1 }, ctx(tue21, 1, { cbm: 3, rt: 6 }));
ok(r.item.status === "learning" && r.item.sessionsPassed === 1 && f(r.item.nextDueAt) === "wo 07:00", `C3 + correct + fast -> learning, check ${f(r.item.nextDueAt)}`);
r = S.applyAnswer(undefined, { exact: true, score: 1 }, ctx(tue21, 1, { cbm: 1, rt: 6 }));
ok(r.item.status === "learning" && r.item.sessionsPassed === 0 && r.flags.fragile, `C1 + correct -> fragile, shorter check ${f(r.item.nextDueAt)} | ${r.msg}`);
r = S.applyAnswer(undefined, { exact: true, score: 1 }, ctx(tue21, 1, { cbm: 2, rt: 25 }));
ok(r.flags.fragile, "slow (25 s) concept question -> fragile");
r = S.applyAnswer(undefined, { exact: true, score: 1 }, ctx(tue21, 1, { cbm: 2, rt: 25, isCalc: true }));
ok(!r.flags.fragile && r.item.sessionsPassed === 1, "slow calculation question is not fragile");
let h = S.applyAnswer(undefined, { exact: false, score: 0 }, ctx(tue21, 10, { cbm: 3, rt: 5 }));
ok(h.item.status === "weak" && h.item.highConfidenceError && h.item.needsSleep && h.flags.hce && h.item.dueAfterQuestions === 15, `C3 + wrong -> hypercorrection flag, back at #15 | ${h.msg}`);
h = S.applyAnswer(h.item, { exact: true, score: 1 }, ctx(tue21 + 10 * 60000, 15, { cbm: 2, rt: 5 }));
ok(h.item.status === "learning" && f(h.item.nextDueAt) === "wo 08:00", `after +5 correct, the re-check waits for the night: ${f(h.item.nextDueAt)}`);
h = S.applyAnswer(h.item, { exact: true, score: 1 }, ctx(T("2026-12-16T08:30:00"), 40, { cbm: 3, rt: 4 }));
ok(h.item.status === "exam_ready" && !h.item.highConfidenceError && !h.item.needsSleep, `post-sleep check after the night -> ${h.item.status}, hypercorrection flag cleared`);
r = S.applyAnswer(undefined, { exact: false, score: 0 }, ctx(tue21, 1, { cbm: 2 }));
ok(!r.item.highConfidenceError && r.item.dueAfterQuestions === 6, "C2 + wrong -> normal error, back after 5");

console.log("--- leech detection (never suspended)");
let l = undefined;
for (let k = 0; k < 3; k++) l = S.applyAnswer(l, { exact: false, score: 0 }, ctx(tue21 + k * H, 10 * k + 1, { cbm: 2 })).item;
ok(l.leech && l.lapseCount === 3 && l.status === "weak", "3 lapses -> leech, still scheduled");
l = undefined;
for (let k = 0; k < 2; k++) l = S.applyAnswer(l, { exact: false, score: 0 }, ctx(tue21 + k * H, 10 * k + 1, { cbm: 3 })).item;
ok(l.leech && l.hceCount === 2, "2 confident errors -> leech");

console.log("--- ARTS priority and minimum lag");
const weak = S.applyAnswer(undefined, { exact: false, score: 0 }, ctx(tue21, 10, { cbm: 2, rt: 8 })).item;
ok(S.priority(weak, { examAt: exam, totalAnswered: 15 }) > 10, `weak at N = 5: P = ${S.priority(weak, { examAt: exam, totalAnswered: 15 }).toFixed(2)} > new (10)`);
ok(S.priority({ status: "new" }, { examAt: exam, totalAnswered: 0 }) === 10, "new item: P = 10");
const items = { [bank[0].id]: weak };
const pk = (total, extra = {}) => S.pickNext({ pool: bank, items, totalAnswered: total, now: tue21 + 5 * 60000, examAt: exam, round: null, ...extra });
ok(pk(14).id !== bank[0].id, `N = 4: weak question held back (got "${pk(14).reason}")`);
ok(pk(15).id === bank[0].id && pk(15).reason.includes("+5"), `N = 5: weak question returns -> "${pk(15).reason}"`);

console.log("--- sibling burying + interleaving");
const it = {};
let total = 0, round = null, lastGroup = null, consecutive = 0, now = tue21;
for (let k = 0; k < 40; k++) {
  const p = S.pickNext({ pool: bank, items: it, totalAnswered: total, now, examAt: exam, round, lastGroup });
  if (p.round) round = p.round;
  const q = bank.find((x) => x.id === p.id);
  if (lastGroup && q.conceptGroup === lastGroup) consecutive++;
  lastGroup = q.conceptGroup;
  it[p.id] = S.applyAnswer(it[p.id], { exact: true, score: 1 }, { now, examAt: exam, totalAnswered: ++total, poolSize: 179, cbm: 2, rt: 6 }).item;
  now += 60000;
}
ok(consecutive === 0, `40 interleaved picks: ${consecutive} times the same concept group twice in a row`);
const ids = S.buildRound(bank, Math.random);
const woo = ids.filter((id) => bank.find((q) => q.id === id).source === "Wooclap").length;
ok(ids.length === 30 && woo === 15, `round of ${ids.length}, ${woo} Wooclap`);

console.log("--- micro-blocks");
let block = null, groups = [];
const it2 = {};
for (let k = 0; k < 12; k++) {
  const p = S.pickNext({ pool: bank, items: it2, totalAnswered: k, now: tue21, examAt: exam, mode: "microblock", block });
  block = p.block ?? block;
  groups.push(bank.find((x) => x.id === p.id).conceptGroup);
  it2[p.id] = S.applyAnswer(it2[p.id], { exact: true, score: 1 }, { now: tue21, examAt: exam, totalAnswered: k + 1, poolSize: 179, cbm: 2, rt: 6 }).item;
}
const runs = groups.reduce((a, g, i) => (i && g === groups[i - 1] ? (a[a.length - 1]++, a) : [...a, 1]), []);
ok(runs.every((n) => n <= S.BLOCK_SIZE) && runs.some((n) => n >= 2), `micro-block runs per topic: ${runs.join(", ")}`);

console.log("--- anti-starvation pacing gate");
const late = T("2026-12-16T19:00:00");
const pace = {};
for (const q of bank.slice(0, 20)) pace[q.id] = { status: "weak", history: [{ ts: late - H, exact: false }], dueAfterQuestions: 0, lastAnswerIndex: 0, lapseCount: 1, fsrs: S.fsrsReview(null, 1, late - H) };
let kinds = [], lastKind = null;
for (let k = 0; k < 10; k++) {
  const p = S.pickNext({ pool: bank, items: pace, totalAnswered: 100 + k, now: late, examAt: exam, lastKind, round: null });
  kinds.push(p.kind);
  lastKind = p.kind;
  pace[p.id] = S.applyAnswer(pace[p.id], { exact: true, score: 1 }, { now: late, examAt: exam, totalAnswered: 101 + k, poolSize: 179, cbm: 2, rt: 6 }).item;
}
const ratio = (bank.length - 20) / S.estimateTrialsLeft(late, exam, 60);
ok(ratio >= 0.48 && kinds.filter((k) => k === "new").length >= 5, `Wed 19:00, ${bank.length - 20} unseen (ratio ${ratio.toFixed(2)}): ${kinds.join(" ")}`);
ok(f(S.pacingDeadline(exam)) === "wo 22:30", `pacing deadline ${f(S.pacingDeadline(exam))}`);

console.log("--- 1 in 6 maintenance");
const m6 = {};
for (const q of bank.slice(0, 40)) m6[q.id] = { status: "exam_ready", history: [{ ts: 0, exact: true }], sessionsPassed: 2, lapseCount: 0, nextDueAt: 0, fsrs: S.fsrsReview(null, 3, tue21) };
let since = 0, maint = 0;
round = null; lastKind = null; lastGroup = null; total = 0;
const wed09 = T("2026-12-16T09:00:00");
for (let k = 0; k < 60; k++) {
  const p = S.pickNext({ pool: bank, items: m6, totalAnswered: total, now: wed09, examAt: exam, round, sinceMaintenance: since, lastKind, lastGroup });
  if (p.round) round = p.round;
  m6[p.id] = S.applyAnswer(m6[p.id], { exact: true, score: 1 }, { now: wed09, examAt: exam, totalAnswered: ++total, poolSize: 179, cbm: 2, rt: 6 }).item;
  if (p.kind === "maintenance") { maint++; since = 0; } else since++;
  lastKind = p.kind; lastGroup = bank.find((x) => x.id === p.id).conceptGroup;
}
ok(maint >= 8 && maint <= 10, `60 picks with 40 maintenance-due items: ${maint} maintenance checks (max 10)`);

console.log("--- due-only mode");
const dItems = { [bank[3].id]: { status: "learning", history: [{ ts: tue21, exact: true }], sessionsPassed: 1, nextDueAt: T("2026-12-16T07:00:00"), fsrs: c1 } };
ok(S.pickNext({ pool: bank, items: dItems, totalAnswered: 0, now: tue21 + H, examAt: exam, dueOnly: true }) === null, "due-only before the morning -> nothing");
ok(S.pickNext({ pool: bank, items: dItems, totalAnswered: 0, now: T("2026-12-16T07:05:00"), examAt: exam, dueOnly: true })?.reason === "Slaap-relearning check", "due-only in the morning -> sleep relearning check");

console.log("--- early review rotates instead of looping");
{
  const woo = bank.filter((q) => q.source === "Wooclap");
  const items = {};
  let total = 0;
  const t = T("2026-12-16T13:00:00");
  for (const [i, q] of woo.entries()) {
    if (i < 4) items[q.id] = S.applyAnswer(undefined, { exact: false, score: 0 }, ctx(t - H, total++)).item;
    items[q.id] = S.applyAnswer(items[q.id], { exact: true, score: 1 }, ctx(t, total++, { cbm: 3, rt: 8 })).item;
  }
  let cur = null, lastGroup = null;
  const picks = [];
  for (let i = 0; i < woo.length; i++) {
    const p = S.pickNext({ pool: woo, items, totalAnswered: total, now: t + 2 * H, examAt: exam, mode: "ordered", currentId: cur, lastGroup });
    picks.push(p);
    items[p.id] = S.applyAnswer(items[p.id], { exact: true, score: 1 }, ctx(t + 2 * H, total++, { cbm: 3, rt: 8, poolSize: woo.length })).item;
    cur = p.id; lastGroup = woo.find((q) => q.id === p.id).conceptGroup;
  }
  const distinct = new Set(picks.map((p) => p.id)).size;
  ok(picks.every((p) => p.kind === "early"), "selection fully seen, nothing due -> early review");
  ok(distinct === woo.length, `${woo.length} early picks with 4 old lapses cover all ${woo.length} questions (got ${distinct})`);
}

console.log("--- spoedmodus: coverage in tier order, mistakes after the lag");
{
  const pool = bank.filter((q) => q.source !== "Extra");
  const items = {};
  let total = 0, cur = null, lastGroup = null;
  const t = T("2026-12-16T20:00:00");
  // A seen-and-correct question becomes due for its sleep check during the session; spoed must not pick it first.
  const done = pool.find((q) => q.source === "Wooclap");
  items[done.id] = S.applyAnswer(undefined, { exact: true, score: 1 }, ctx(t - 20 * H, total++, { rt: 8 })).item;
  const tiers = [], kinds = [];
  let wrongAt = null, backAt = null, wrongId = null;
  for (let i = 0; i < pool.length + 10; i++) {
    const p = S.pickNext({ pool, items, totalAnswered: total, now: t + i * 60e3, examAt: exam, spoed: true, currentId: cur, lastGroup });
    if (!p) break;
    kinds.push(p.kind);
    const q = pool.find((x) => x.id === p.id);
    if (p.kind === "new") tiers.push(S.spoedTier(q));
    if (p.id === wrongId && backAt === null) backAt = i;
    const wrong = i === 3 && wrongId === null;
    if (wrong) { wrongId = p.id; wrongAt = i; }
    items[p.id] = S.applyAnswer(items[p.id], wrong ? { exact: false, score: 0 } : { exact: true, score: 1 }, ctx(t + i * 60e3, ++total, { rt: 8, poolSize: pool.length })).item; // the app passes the new total
    cur = p.id; lastGroup = q.conceptGroup;
  }
  const firstNonNew = kinds.findIndex((k) => k !== "new" && k !== "weak");
  ok(tiers.every((x, i) => i === 0 || x >= tiers[i - 1]), "new questions come tier by tier: Wooclap, Process Mining, Rekenvragen, Rest");
  ok(tiers.length === pool.length - 1, `every new question is reached (${tiers.length}/${pool.length - 1})`);
  ok(backAt - wrongAt === S.MIN_LAG + 1, `a wrong answer comes back after ${S.MIN_LAG} others (got ${backAt - wrongAt - 1})`);
  ok(firstNonNew === -1 || firstNonNew >= pool.length, "no sleep or maintenance check while new questions are left");
  ok(!pool.some((q) => q.source === "Extra"), "Extra questions are not in the spoed pool");
}

console.log("--- migration of v1 and v2 items");
const t0 = T("2026-12-15T19:00:00");
const v2weak = S.normalize({ status: "weak", history: [{ ts: t0, exact: false }], dueAfterQuestions: 9, lapseCount: 1, sessionsPassed: 0 }, exam);
ok(v2weak.status === "weak" && v2weak.lastAnswerIndex === 4 && v2weak.fsrs && v2weak.hceCount === 0, "v2 weak item -> lag index 4, FSRS state rebuilt");
const v2learn = S.normalize({ status: "learning", history: [{ ts: t0, exact: true }], nextDueAt: t0 + 10 * H, sessionsPassed: 1, lapseCount: 0 }, exam);
ok(v2learn.status === "learning" && near(v2learn.fsrs.S, 2.3065), "v2 learning item keeps status, gets FSRS S0");
const v1 = S.normalize({ history: [{ ts: t0 - 20 * H, exact: true }, { ts: t0, exact: true }] }, exam);
ok(v1.status === "exam_ready", "v1 two correct 20 h apart -> exam_ready");
ok(S.normalize({ foo: 1 }, exam).status === "new" && S.normalize(null, exam).status === "new", "broken items -> new");
ok(S.normalize({ status: "weak", history: [], lapseCount: 3 }, exam).leech, "old item with 3 lapses becomes a leech");

console.log(fails ? `\n${fails} FAILED` : "\nall scenarios pass");
process.exit(fails ? 1 : 0);
