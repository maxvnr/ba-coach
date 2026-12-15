// Progress lives in localStorage; the scheduler decides what comes next.
const KEY = "tomcoach.v1";
const MIN = 60 * 1000;

function defaultExamTime() {
  const d = new Date();
  d.setDate(d.getDate() + 1);
  d.setHours(12, 0, 0, 0);
  return d.getTime();
}

export function defaultState() {
  return {
    items: {}, step: 0, examAt: defaultExamTime(), bedTime: "23:30", wakeTime: "08:30",
    // Fixed blocks on the day before the exam; the planner studies around them.
    fixedBlocks: [
      { id: "bike", label: "Bike home from TU", start: "17:30", min: 15 },
      { id: "dinner", label: "Dinner", start: "18:30", min: 45 },
    ],
    readyMin: 30, // breakfast and getting ready on the exam morning
    travelMin: 45, // door to exam room: bike to Delft station, train, walk in Leiden
    travelLabel: "Travel Delft → Leiden",
    chats: {}, mockHistory: [], startedAt: Date.now(), settingsV: 4,
  };
}

export function loadState() {
  try {
    const raw = JSON.parse(localStorage.getItem(KEY));
    // Migrate before merging: the defaults already carry the newest settingsV.
    return raw ? { ...defaultState(), ...migrate(raw) } : defaultState();
  } catch {
    return defaultState();
  }
}

/**
 * v3 (v2 never ran because of a merge-order bug): the exam is at 12:00, not 09:00, and the alarm moved to 08:30.
 * v4: travel 70 → 45 min.
 * Only touches values that still hold the old defaults.
 */
function migrate(s) {
  const v = s.settingsV ?? 1;
  if (v >= 4) return s;
  const out = { ...s, settingsV: 4 };
  if (v < 3) {
    const d = new Date(s.examAt);
    if (s.examAt && d.getHours() === 9 && d.getMinutes() === 0) { d.setHours(12); out.examAt = d.getTime(); }
    if (s.wakeTime === "07:00") out.wakeTime = "08:30";
  }
  // v4: you leave for Leiden at 11:15, so 45 min door to exam room instead of 70.
  if ((s.travelMin ?? 70) === 70) out.travelMin = 45;
  return out;
}

export function saveState(s) {
  localStorage.setItem(KEY, JSON.stringify(s));
}

export const progressOf = (state, id) => state.items[id] || { mastery: null, attempts: 0, learned: false, history: [] };

const RED_NOISE = /^(https?:|www\.)|^(big data )?video$|^summary$|^master thesis|^output$/i;

/** Results saved before the grading change used hit/missed keyword lists. */
export const strongOf = (r) => r?.strong_points ?? r?.hit_keywords ?? [];
export const redToAdd = (r) => r?.could_add_red ?? [];
export const optionalToAdd = (r) => r?.could_add ?? r?.missed_keywords ?? [];
/** "How to get a 10" bullets; older results had one improved_answer string. */
export const tenBulletsOf = (r) => r?.ten_bullets ?? (r?.improved_answer ? [r.improved_answer] : []);

/** Normalize exam questions and bonus items to one shape. */
export function buildItems(data) {
  const exam = data.questions.map((q) => ({
    id: q.id,
    kind: "exam",
    label: `Question ${q.number}`,
    question: q.question,
    short_answer: q.short_answer,
    card: q.card,
    model_answer: q.model_answer + (q.visualize_tip ? `\n\n**Visualize:** ${q.visualize_tip}` : ""),
    keywords: q.keywords,
    explanation: q.explanation,
    example: q.example,
    source: q.source,
    partly_from_lecture: q.partly_from_lecture,
    red: [...new Set(q.red_slide_text.flatMap((r) => r.red.filter((t) => !RED_NOISE.test(t))))],
    redSlides: q.red_slide_text,
  }));
  const bonus = data.bonus.map((b) => ({
    id: b.id,
    kind: "bonus",
    short_answer: "",
    card: b.card,
    label: `Bonus ${b.deck_label} #${b.slide}`,
    question: `Explain what ${b.terms.length > 1 ? "these red terms mean and how they fit" : "this red term means and how it fits"} in TOM: ${b.terms.map((t) => `“${t}”`).join(", ")}`,
    model_answer: [
      `**Slide:** ${b.deck_label} slide ${b.slide} — ${b.slide_title}`,
      b.contexts.length ? `**In context:** ${b.contexts.join(" … ")}` : "",
      `**Slide text:** ${b.slide_text}`,
    ].filter(Boolean).join("\n\n"),
    keywords: b.terms,
    explanation: `This term is **red** on ${b.deck_label} slide ${b.slide} (“${b.slide_title}”), but it does not appear literally in the 20 questions. Red = the lecturer thinks it matters. Read the slide text below and ask the coach for an explanation with an example.`,
    example: "",
    source: `${b.deck_label}:${b.slide}`,
    red: b.terms,
    redSlides: [],
  }));
  return { exam, bonus, byId: Object.fromEntries([...exam, ...bonus].map((i) => [i.id, i])) };
}

/** Day boundaries derived from the exam time and the bed/wake settings. */
export function at(base, hhmm) {
  const [h, m] = hhmm.split(":").map(Number);
  const d = new Date(base);
  d.setHours(h, m, 0, 0);
  return d.getTime();
}

export function dayTimes(state) {
  const exam = state.examAt;
  const wake = Math.min(at(exam, state.wakeTime), exam);
  // A bedtime before noon (e.g. 00:30) falls on the exam date itself.
  const bedOnExamDay = Number(state.bedTime.split(":")[0]) < 12;
  const bed = Math.min(at(bedOnExamDay ? exam : exam - 24 * 3600 * 1000, state.bedTime), wake);
  return { exam, wake, bed };
}

/** new | weak | mid | ready. Exam-ready = two scores of 8+ in a row. */
export function statusOf(p) {
  const h = p.history || [];
  if (!h.length) return "new";
  const last = h[h.length - 1].score;
  if (h.length >= 2 && last >= 8 && h[h.length - 2].score >= 8) return "ready";
  if (last < 6) return "weak";
  return "mid";
}

export const STATUS_LABEL = { new: "New", weak: "Weak", mid: "Almost", ready: "Exam-ready" };
export const STATUS_COLOR = {
  new: "bg-surface-2 text-fg-2",
  weak: "bg-bad/12 text-red-term",
  mid: "bg-warn/12 text-warn",
  ready: "bg-ok/12 text-ok",
};
export const STATUS_BAR = { new: "bg-surface-3", weak: "bg-bad", mid: "bg-warn", ready: "bg-ok" };

/**
 * Apply a graded result. Returns a new state and a human-readable schedule message.
 * sec/kind record how long the question took, for the pace estimate.
 */
export function applyResult(state, id, result, { mock = false, sec = null, kind = null, newLeft = 0 } = {}) {
  const prev = progressOf(state, id);
  const score = Number(result.score) || 0;
  const mastery = prev.mastery == null ? score : Math.round((0.3 * prev.mastery + 0.7 * score) * 10) / 10;
  const step = state.step + 1;
  const now = Date.now();
  const history = [...(prev.history || []), { ts: now, score, mock, sec, kind }].slice(-30);
  const status = statusOf({ history });
  let next = { dueStep: null, nextReviewTime: null, needsHelp: false };
  let msg;
  const after = newLeft > 0 ? `after your ${newLeft} new question${newLeft > 1 ? "s" : ""}` : null;
  if (status === "weak") {
    next = { dueStep: step + 2, nextReviewTime: now, needsHelp: true };
    msg = `Score < 6 → comes back ${after ?? "after 2 other questions"}, with extra explanation.`;
  } else if (status === "ready") {
    msg = "Exam-ready (two 8+ scores in a row)! Only comes back in the mock exam and the morning round.";
  } else if (score >= 8) {
    next.nextReviewTime = now + 20 * MIN;
    msg = `Good! One more 8+ and it's exam-ready. Comes back ${after ?? "in 20 minutes"}.`;
  } else {
    next.nextReviewTime = now + 15 * MIN;
    msg = `Score 6–8 → comes back ${after ?? "in 15 minutes"}.`;
  }
  const item = { ...prev, ...next, learned: true, mastery, attempts: prev.attempts + 1, last: result, history };
  return { state: { ...state, step, items: { ...state.items, [id]: item } }, msg, before: prev.mastery, after: mastery };
}

export function markLearned(state, id) {
  const prev = progressOf(state, id);
  return { ...state, items: { ...state.items, [id]: { ...prev, learned: true } } };
}

const lastSeen = (p) => (p.history || []).at(-1)?.ts ?? 0;

/**
 * Exam morning: every exam question once more, also the exam-ready ones.
 * Weak questions first (lowest mastery), then the rest by how long ago you last saw them.
 */
export function morningQueue(state, items, now = Date.now()) {
  const { wake, exam } = dayTimes(state);
  if (now < wake || now >= exam) return [];
  const P = (i) => progressOf(state, i.id);
  const todo = items.exam.filter((i) => lastSeen(P(i)) < wake);
  const weak = todo.filter((i) => statusOf(P(i)) === "weak").sort((a, b) => (P(a).mastery ?? 0) - (P(b).mastery ?? 0));
  const rest = todo.filter((i) => statusOf(P(i)) !== "weak").sort((a, b) => lastSeen(P(a)) - lastSeen(P(b)));
  return [...weak, ...rest];
}

/** Decide the next item. Returns {id, mode, reason} or null when everything is exam-ready. */
export function pickNext(state, items, currentId, now = Date.now()) {
  const P = (i) => progressOf(state, i.id);
  const S = (i) => statusOf(P(i));
  const due = (i) => (S(i) === "weak" ? state.step >= (P(i).dueStep ?? 0) : (P(i).nextReviewTime ?? 0) <= now);
  const byDue = (a, b) => (P(a).dueStep ?? P(a).nextReviewTime ?? 0) - (P(b).dueStep ?? P(b).nextReviewTime ?? 0);
  const open = (list) => list.filter((i) => S(i) === "weak" || S(i) === "mid");
  const examOpen = open(items.exam);
  const unseenExam = items.exam.filter((i) => S(i) === "new");
  // Red terms only once every exam question has been seen and none is weak.
  const bonusAllowed = unseenExam.length === 0 && !items.exam.some((i) => S(i) === "weak");
  const bonusOpen = bonusAllowed ? open(items.bonus) : [];
  const unseenBonus = bonusAllowed ? items.bonus.filter((i) => S(i) === "new") : [];

  const morning = morningQueue(state, items, now);
  const morningDone = items.exam.length - morning.length;
  const { wake } = dayTimes(state);
  const tries = (i) => (P(i).history || []).filter((h) => h.ts >= wake).length;
  const tiers = [
    // A question that scored < 6 this morning gets one more go after 2 others.
    [morning.length ? examOpen.filter((i) => S(i) === "weak" && due(i) && tries(i) === 1).sort(byDue) : [], "Weak question is back"],
    [morning, `Morning round · ${morningDone + 1} of ${items.exam.length}`],
    // All new exam questions first; reviews wait until every question has been seen once.
    [unseenExam, "New question"],
    [examOpen.filter((i) => S(i) === "weak" && due(i)).sort(byDue), "Weak question is back"],
    [examOpen.filter((i) => S(i) === "mid" && due(i)).sort(byDue), "Scheduled review"],
    [bonusOpen.filter(due).sort(byDue), "Red term review"],
    [unseenBonus, "Red terms bonus"],
    [examOpen.slice().sort(byDue), "Review (earlier than planned)"],
    [bonusOpen.slice().sort(byDue), "Red term review (earlier than planned)"],
  ];
  let fallback = null;
  for (const [list, reason] of tiers) {
    for (const i of list) {
      const pick = { id: i.id, reason, mode: modeFor(P(i)) };
      if (i.id !== currentId) return pick;
      fallback ??= pick;
    }
  }
  return fallback;
}

export function modeFor(p) {
  if (!p.learned) return "learn";
  if (p.needsHelp) return "help";
  return "recall";
}

export function stats(state, items) {
  const ps = items.exam.map((i) => progressOf(state, i.id));
  const readiness = Math.round((ps.reduce((a, p) => a + (p.mastery ?? 0), 0) / ps.length) * 10) / 10;
  const count = (st) => ps.filter((p) => statusOf(p) === st).length;
  const unseen = count("new"), weak = count("weak"), mid = count("mid"), ready = count("ready");
  const phase = unseen > 0 ? 1 : weak > 0 ? 2 : 3;
  return { readiness, unseen, weak, mid, ready, phase };
}
