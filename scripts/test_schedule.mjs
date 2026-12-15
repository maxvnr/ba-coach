// Scenario tests for src/lib/schedule.js on a fixed timeline (Tue 21:00 → exam Thu 12:00). Run: npm run test:schedule
import fs from "node:fs";
import * as S from "../src/lib/schedule.js";

const bank = JSON.parse(fs.readFileSync(new URL("../data/ba_questions.json", import.meta.url), "utf8")).questions;
const H = S.HOUR;
const T = (s) => new Date(s).getTime();
const f = (ts) => new Date(ts).toLocaleString("nl-NL", { weekday: "short", hour: "2-digit", minute: "2-digit" });
const exam = T("2026-12-17T12:00:00");
let fails = 0;
const ok = (cond, msg) => { console.log(`${cond ? "PASS" : "FAIL"} ${msg}`); if (!cond) fails++; };

console.log("--- intervals");
ok(f(S.relearnDueAt(T("2026-12-15T21:00:00"), exam)) === "wo 07:00", `relearn Tue 21:00 -> ${f(S.relearnDueAt(T("2026-12-15T21:00:00"), exam))}`);
ok(f(S.relearnDueAt(T("2026-12-16T07:00:00"), exam)) === "wo 15:42", `relearn Wed 07:00 -> ${f(S.relearnDueAt(T("2026-12-16T07:00:00"), exam))}`);
ok(f(S.relearnDueAt(T("2026-12-15T23:30:00"), exam)) === "wo 08:00", `relearn Tue 23:30 -> next morning ${f(S.relearnDueAt(T("2026-12-15T23:30:00"), exam))}`);
ok(f(S.maintenanceDueAt(T("2026-12-16T07:00:00"), exam)) === "wo 20:03", `maintenance Wed 07:00 -> ${f(S.maintenanceDueAt(T("2026-12-16T07:00:00"), exam))}`);
ok(f(S.maintenanceDueAt(T("2026-12-17T08:00:00"), exam)) === "do 10:00", `maintenance Thu 08:00 capped -> ${f(S.maintenanceDueAt(T("2026-12-17T08:00:00"), exam))}`);
ok(S.relearnDueAt(T("2026-12-17T09:00:00"), exam) < exam - H, `relearn Thu 09:00 before exam -> ${f(S.relearnDueAt(T("2026-12-17T09:00:00"), exam))}`);

console.log("--- correct first time, then after sleep");
const ctx = (now, total) => ({ now, examAt: exam, totalAnswered: total, poolSize: 165 });
let r = S.applyAnswer(undefined, { exact: true, score: 1 }, ctx(T("2026-12-15T21:00:00"), 1));
ok(r.item.status === "learning" && r.item.sessionsPassed === 1, `new correct -> ${r.item.status}, due ${f(r.item.nextDueAt)} | ${r.msg}`);
let r2 = S.applyAnswer(r.item, { exact: true, score: 1 }, ctx(T("2026-12-15T22:00:00"), 5));
ok(r2.item.status === "learning" && r2.item.sessionsPassed === 1, `early correct gives no credit | ${r2.msg}`);
r = S.applyAnswer(r.item, { exact: true, score: 1 }, ctx(T("2026-12-16T07:30:00"), 30));
ok(r.item.status === "exam_ready" && r.item.sessionsPassed === 2, `after sleep -> ${r.item.status}, maintenance ${f(r.item.nextDueAt)} | ${r.msg}`);
r = S.applyAnswer(r.item, { exact: true, score: 1 }, ctx(r.item.nextDueAt + 1, 90));
ok(r.item.status === "exam_ready" && r.item.nextDueAt < exam, `maintenance ok -> next ${f(r.item.nextDueAt)}`);

console.log("--- wrong, +5, consolidation +10");
let w = S.applyAnswer(undefined, { exact: false, score: 0 }, ctx(T("2026-12-15T21:00:00"), 10));
ok(w.item.status === "weak" && w.item.dueAfterQuestions === 15 && w.item.lapseCount === 1, `wrong -> weak, due after #${w.item.dueAfterQuestions}`);
const pool = bank;
const items = { [bank[0].id]: w.item };
const pick = (total, extra = {}) => S.pickNext({ pool, items, totalAnswered: total, now: T("2026-12-15T21:10:00"), examAt: exam, interleave: true, round: null, ...extra });
ok(pick(14).id !== bank[0].id, `at #14 the weak question is not due yet (got ${pick(14).reason})`);
ok(pick(15).id === bank[0].id && pick(15).reason.includes("+5"), `at #15 -> "${pick(15).reason}"`);
w = S.applyAnswer(w.item, { exact: true, score: 1 }, ctx(T("2026-12-15T21:15:00"), 16));
ok(w.item.status === "weak" && w.item.consolidating && w.item.dueAfterQuestions === 26, `first correct after wrong -> consolidating, due #${w.item.dueAfterQuestions}`);
items[bank[0].id] = w.item;
ok(pick(26).reason.startsWith("Consolidatie"), `at #26 -> "${pick(26).reason}"`);
w = S.applyAnswer(w.item, { exact: true, score: 1 }, ctx(T("2026-12-15T21:30:00"), 26));
ok(w.item.status === "learning" && w.item.lapseCount === 1, `consolidated -> learning, due ${f(w.item.nextDueAt)}`);
const partial = S.applyAnswer(w.item, { exact: false, partial: true, score: 0.5 }, ctx(T("2026-12-15T21:40:00"), 30));
ok(partial.item.status === "weak" && partial.item.sessionsPassed === 0 && partial.item.lapseCount === 2, `partial multi-select -> weak, lapse ${partial.item.lapseCount}`);
const small = S.applyAnswer(undefined, { exact: false, score: 0 }, { now: 0, examAt: exam, totalAnswered: 3, poolSize: 3 });
ok(small.item.dueAfterQuestions === 3 + 2, `pool of 3 -> gap max(2, 3-1) = 2`);

console.log("--- interleaved round");
const ids = S.buildRound(bank, Math.random);
const qs = ids.map((id) => bank.find((q) => q.id === id));
const woo = qs.filter((q) => q.source === "Wooclap").length;
const mods = new Set(qs.filter((q) => q.source !== "Wooclap").map((q) => q.module));
const same = qs.filter((q, i) => i && q.module === qs[i - 1].module).length;
ok(ids.length === 30 && woo === 15 && mods.size === 6, `round: ${ids.length} ids, ${woo} Wooclap, ${mods.size} modules in the rest, ${same} same-module neighbours`);

console.log("--- 1 in 6 maintenance");
const it = {};
for (const q of bank.slice(0, 40)) it[q.id] = { status: "exam_ready", history: [{ ts: 0, exact: true }], sessionsPassed: 2, lapseCount: 0, nextDueAt: 0, dueAfterQuestions: null };
let since = 0, maint = 0, round = null, total = 0;
const now = T("2026-12-16T09:00:00");
for (let k = 0; k < 60; k++) {
  const p = S.pickNext({ pool: bank, items: it, totalAnswered: total, now, examAt: exam, interleave: true, round, sinceMaintenance: since });
  if (p.round) round = p.round;
  const res = S.applyAnswer(it[p.id], { exact: true, score: 1 }, { now, examAt: exam, totalAnswered: ++total, poolSize: 165 });
  it[p.id] = res.item;
  if (p.kind === "maintenance") { maint++; since = 0; } else since++;
}
ok(maint >= 9 && maint <= 10, `60 picks with 40 maintenance-due and new questions: ${maint} maintenance checks (max 10)`);

console.log("--- due-only mode");
const dItems = { [bank[3].id]: { status: "learning", history: [{ ts: 0, exact: true }], sessionsPassed: 1, lapseCount: 0, nextDueAt: T("2026-12-16T07:00:00") } };
ok(S.pickNext({ pool: bank, items: dItems, totalAnswered: 0, now: T("2026-12-15T22:00:00"), examAt: exam, dueOnly: true }) === null, "due-only before the morning -> nothing (no new questions)");
ok(S.pickNext({ pool: bank, items: dItems, totalAnswered: 0, now: T("2026-12-16T07:05:00"), examAt: exam, dueOnly: true })?.reason === "Slaap-relearning check", "due-only in the morning -> sleep relearning check");

console.log("--- migration of old (v1) items");
const t0 = T("2026-12-15T19:00:00");
const old = {
  wrong: { history: [{ ts: t0, exact: false, score: 0 }], dueStep: 7 },
  rightOnce: { history: [{ ts: t0, exact: true, score: 1 }], dueStep: 9 },
  twoClose: { history: [{ ts: t0, exact: true, score: 1 }, { ts: t0 + H, exact: true, score: 1 }] },
  twoApart: { history: [{ ts: t0 - 20 * H, exact: true, score: 1 }, { ts: t0, exact: true, score: 1 }] },
  wrongThenRight: { history: [{ ts: t0 - 2 * H, exact: false }, { ts: t0, exact: true }] },
  empty: { history: [] },
  broken: { foo: 1 },
};
const m = Object.fromEntries(Object.entries(old).map(([k, v]) => [k, S.normalize(v, exam)]));
ok(m.wrong.status === "weak" && m.wrong.dueAfterQuestions === 7 && m.wrong.lapseCount === 1, "old wrong -> weak, keeps dueStep");
ok(m.rightOnce.status === "learning" && m.rightOnce.sessionsPassed === 1, `old right once -> learning, due ${f(m.rightOnce.nextDueAt)}`);
ok(m.twoClose.status === "learning", "old two correct 1h apart -> learning (one session)");
ok(m.twoApart.status === "exam_ready", "old two correct 20h apart -> exam_ready");
ok(m.wrongThenRight.status === "learning" && m.wrongThenRight.lapseCount === 1, "old wrong then right -> learning, lapse 1");
ok(m.empty.status === "new" && m.broken.status === "new", "empty and broken items -> new");
ok(S.normalize(S.normalize(old.wrong, exam), exam).status === "weak", "normalize is idempotent");

console.log(fails ? `\n${fails} FAILED` : "\nall scenarios pass");
process.exit(fails ? 1 : 0);
