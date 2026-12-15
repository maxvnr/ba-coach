// Turns progress + measured pace into a clock-based plan until the exam.
import { at, dayTimes, morningQueue, progressOf, statusOf } from "./store.js";

const MIN = 60 * 1000;
const DEFAULT = { newMin: 6, reviewMin: 3 }; // until a few answers are measured
const FEEDBACK_MIN = 1; // reading the feedback after each answer
const BREAK_FACTOR = 7 / 6; // 10 minutes of break per hour of work
const MOCK_MIN = 35; // 6 questions × 5 min + grading

function median(a) {
  if (!a.length) return null;
  const s = [...a].sort((x, y) => x - y);
  return s[Math.floor(s.length / 2)];
}

/** Median minutes per question over your last 8 answers of each kind. */
export function paceOf(state) {
  const all = Object.values(state.items)
    .flatMap((p) => p.history || [])
    .filter((h) => h.sec && !h.mock)
    .sort((a, b) => a.ts - b.ts);
  const of = (kind) => {
    const list = all.filter((h) => h.kind === kind);
    const m = median(list.slice(-8).map((h) => h.sec));
    return { min: m ? m / 60 + FEEDBACK_MIN : null, n: list.length };
  };
  const n = of("new"), r = of("review");
  return {
    newMin: n.n >= 2 ? n.min : DEFAULT.newMin,
    reviewMin: r.n >= 2 ? r.min : DEFAULT.reviewMin,
    measuredNew: n.n,
    measuredReview: r.n,
  };
}

const MOCK_SHORT_MIN = 20; // 3 questions, when time is tight

/** Expected attempts left for one item until "two 8+ in a row". */
function attemptsLeft(p) {
  const st = statusOf(p);
  const last = (p.history || []).at(-1)?.score ?? 0;
  if (st === "new") return { learn: 1, review: 1.5 };
  if (st === "weak") return { learn: 0, review: 2 };
  if (st === "mid") return { learn: 0, review: last >= 8 ? 1 : 2 };
  return { learn: 0, review: 0 };
}

/**
 * Expected minutes of work left. The 20 exam questions are the core; the red terms bonus
 * only gets whatever time is left over, so it never makes the day "too short".
 */
export function remainingWork(state, items, now = Date.now()) {
  const pace = paceOf(state);
  const sum = (list) => list.reduce((acc, i) => {
    const a = attemptsLeft(progressOf(state, i.id));
    acc.learn += a.learn * pace.newMin; acc.review += a.review * pace.reviewMin; acc.left += a.learn + a.review > 0 ? 1 : 0;
    return acc;
  }, { learn: 0, review: 0, left: 0 });
  const core = sum(items.exam);
  const bonus = sum(items.bonus);
  const startOfDay = new Date(now).setHours(0, 0, 0, 0);
  const mockDone = state.mockHistory.some((m) => m.ts > startOfDay && m.n >= 6);
  return {
    pace,
    learn: core.learn * BREAK_FACTOR,
    review: core.review * BREAK_FACTOR,
    mock: mockDone ? 0 : MOCK_MIN,
    bonusPerItem: (pace.newMin + 0.5 * pace.reviewMin) * BREAK_FACTOR,
    bonusMin: (bonus.learn + bonus.review) * BREAK_FACTOR,
    bonusLeft: bonus.left,
  };
}

/** Minutes between `from` and `to` that are not inside a fixed block. */
function freeMinutes(from, to, busy) {
  let free = Math.max(0, to - from);
  for (const b of busy) free -= Math.max(0, Math.min(b.end, to) - Math.max(b.start, from));
  return Math.max(0, free / MIN);
}

export const fmtTime = (ts) => new Date(ts).toLocaleTimeString("en-GB", { hour: "2-digit", minute: "2-digit" });

/** Fixed blocks (dinner, cycling, ...) on the day before the exam, as timestamps. */
export function fixedToday(state) {
  const base = state.examAt - 24 * 3600 * 1000;
  return (state.fixedBlocks || [])
    .filter((b) => b.start && b.min > 0)
    .map((b) => ({ key: "fixed", label: b.label || "Busy", detail: `${b.min} min`, start: at(base, b.start), end: at(base, b.start) + b.min * MIN }))
    .sort((a, b) => a.start - b.start);
}

/** Lay study tasks on the clock from `from`, skipping fixed blocks. Gaps under 5 min are skipped. */
function allocate(tasks, from, busy) {
  const segments = [];
  let t = from;
  for (const task of tasks) {
    let left = task.min * MIN;
    let part = 0;
    while (left > 30 * 1000) {
      const inside = busy.find((b) => t >= b.start && t < b.end);
      if (inside) { t = inside.end; continue; }
      const nextBusy = busy.find((b) => b.start > t);
      const gap = nextBusy ? nextBusy.start - t : Infinity;
      if (gap < 5 * MIN && left > gap) { t = nextBusy.end; continue; }
      const seg = Math.min(left, gap);
      segments.push({ key: task.key, label: part ? `${task.label} (cont.)` : task.label, detail: task.detail, start: t, end: t + seg });
      part++; t += seg; left -= seg;
    }
  }
  return { segments, end: t };
}

const mode0 = (now, wake, exam) => (now >= wake && now < exam ? "morning" : "other");

/** Blocks on the clock from now until the exam, plus one line of advice. */
export function dayPlan(state, items, stats, now = Date.now()) {
  const { exam, wake, bed } = dayTimes(state);
  const work = remainingWork(state, items, now);
  const blocks = [];
  const sleepH = (wake - bed) / 3.6e6;
  const depart = exam - (state.travelMin ?? 0) * MIN;
  const readyEnd = Math.min(wake + (state.readyMin ?? 0) * MIN, depart);
  const morningStart = Math.max(now, readyEnd);
  // Morning round: all 20 once more, until it's time to leave.
  const morningLeft = mode0(now, wake, exam) === "morning" ? morningQueue(state, items, now).length : items.exam.length;
  const morningAvail = Math.max(0, (depart - morningStart) / MIN);
  const morningLen = Math.min(morningLeft * work.pace.reviewMin, morningAvail);
  const morningFit = Math.min(morningLeft, Math.floor(morningAvail / work.pace.reviewMin));
  let mode, advice, slackMin = null;

  if (now < bed) {
    mode = "today";
    const busy = fixedToday(state).filter((b) => b.end > now && b.start < bed);
    const avail = freeMinutes(now, bed, busy);
    const core = work.learn + work.review;
    // Budget: exam questions first, then the mock exam, then red terms, then extra review. Never past bedtime.
    const mock = work.mock === 0 ? 0 : avail >= core + work.mock ? work.mock : avail >= MOCK_SHORT_MIN * 2 ? MOCK_SHORT_MIN : 0;
    const coreBudget = Math.max(0, avail - mock);
    const learn = Math.min(work.learn, coreBudget);
    const review = Math.min(work.review, coreBudget - learn);
    let rest = avail - learn - review - mock;
    const bonus = Math.min(work.bonusMin, rest);
    rest -= bonus;
    const bonusTerms = Math.min(work.bonusLeft, Math.floor(bonus / work.bonusPerItem));
    const { segments } = allocate([
      { key: "learn", label: "Learn new questions", min: learn, detail: `${stats.unseen} new` },
      { key: "review", label: "Review until exam-ready", min: review, detail: `${stats.weak} weak · ${stats.mid} almost` },
      { key: "mock", label: "Mock exam", min: mock, detail: mock === MOCK_SHORT_MIN ? "3 questions" : "6 questions" },
      { key: "bonus", label: "Red terms bonus", min: bonus, detail: `~${bonusTerms} of ${work.bonusLeft} terms` },
      { key: "extra", label: "Extra review", min: rest, detail: "weakest first" },
    ].filter((t) => t.min >= 1), now, busy);
    blocks.push(...[...segments, ...busy].sort((a, b) => a.start - b.start));
    slackMin = Math.round(avail - core - work.mock);
    blocks.push({ key: "sleep", label: "Sleep", detail: `${sleepH.toFixed(1)} h`, start: bed, end: wake });
    if (core > coreBudget) {
      const pct = Math.round((coreBudget / core) * 100);
      advice = { tone: "bad", text: `Tight → all ${Math.round(avail)} min go to the 20 questions (~${pct}% of what they need). No red terms today.` };
    } else if (bonus > 0 && bonusTerms < work.bonusLeft) {
      advice = { tone: "good", text: `20 questions fit → ${Math.round(bonus)} min left for red terms (~${bonusTerms} of ${work.bonusLeft}).` };
    } else {
      advice = { tone: "good", text: `Everything fits${rest >= 1 ? ` → last ${Math.round(rest)} min: extra review` : ""}.` };
    }
  } else if (now < wake) {
    mode = "night";
    blocks.push({ key: "sleep", label: "Sleep", detail: "now", start: now, end: wake });
    advice = { tone: "bad", text: `Past bedtime → sleep now. Morning round at ${fmtTime(readyEnd)}.` };
  } else if (now < exam) {
    mode = "morning";
    const perQ = morningLeft ? morningAvail / morningLeft : 0;
    advice = now >= depart
      ? { tone: "ok", text: "Time to go → put the app away. You've got this." }
      : !morningLeft
        ? { tone: "good", text: `Round done → weak ones again, then the cheat sheet. Leave at ${fmtTime(depart)}.` }
        : morningFit >= morningLeft
          ? { tone: "good", text: `${morningLeft} questions left, ~${perQ.toFixed(1)} min each. Leave at ${fmtTime(depart)}.` }
          : { tone: "bad", text: `${morningLeft} left, ~${morningFit} fit at your pace → keep answers short (~${perQ.toFixed(1)} min each). Weakest and oldest come first.` };
  } else {
    mode = "after";
    advice = { tone: "ok", text: "Exam time passed. Set a new one in Settings." };
  }
  if (mode !== "after") {
    if ((state.readyMin ?? 0) > 0 && now < readyEnd) blocks.push({ key: "fixed", label: "Breakfast & get ready", detail: `${state.readyMin} min`, start: Math.max(now, wake), end: readyEnd });
    if (morningLen >= 1) blocks.push({ key: "morning", label: "Morning round", detail: `all ${items.exam.length} · weak & oldest first`, start: morningStart, end: morningStart + morningLen * MIN });
    if ((state.travelMin ?? 0) > 0 && now < exam) blocks.push({ key: "fixed", label: state.travelLabel || "Travel to exam", detail: `leave ${fmtTime(depart)}`, start: Math.max(now, depart), end: exam });
    blocks.push({ key: "exam", label: "Exam", detail: "", start: exam, end: exam });
    if (mode !== "morning" && morningLen < 5) {
      advice = { tone: "bad", text: `No time for a morning round → set your alarm earlier. ` + advice.text };
    }
  }
  return { blocks, advice, mode, pace: work.pace, slackMin, depart };
}
