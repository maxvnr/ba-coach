// Exam-aware spaced repetition (successive relearning), pure functions only.
//
// Principles: retrieval practice with feedback (Karpicke & Roediger), successive
// relearning across sessions (Rawson & Dunlosky), spacing relative to the test date
// (Cepeda et al.: gap ≈ 10–30% of the retention interval), sleep between sessions
// (Mazza et al.), and interleaving of topics.
//
// Per question (progress item):
//   status            'new' | 'weak' | 'learning' | 'exam_ready'
//                     ('relearning' is not stored: it is a 'learning' item whose nextDueAt has passed)
//   nextDueAt         ms timestamp of the next spaced check (learning / exam_ready)
//   dueAfterQuestions answer counter at which a weak question returns in the same session
//   sessionsPassed    spaced sessions in which the question was answered correctly
//   lapseCount        how often the question was ever answered wrong
//   consolidating     weak question that was answered correctly once; needs one more in-session check
//   history           [{ ts, exact, score, mock }]

export const HOUR = 3600 * 1000;
export const WEAK_GAP = 5; // wrong → back after 5 other questions
export const CONSOLIDATE_GAP = 10; // first correct after wrong → check again after 10
export const MAINTENANCE_EVERY = 6; // at most 1 in 6 picks is a maintenance check
export const ROUND_SIZE = 30;

export const STATUSES = ["new", "weak", "learning", "exam_ready"];

/** In-session gap, shrunk when the active selection is small. */
export function gapFor(n, poolSize) {
  return poolSize && poolSize <= n ? Math.max(2, poolSize - 1) : n;
}

/** The next 08:00 that lies after a night (at least 5 hours away). */
export function nextMorning(now) {
  const d = new Date(now);
  d.setHours(8, 0, 0, 0);
  while (d.getTime() - now < 5 * HOUR) d.setDate(d.getDate() + 1);
  return d.getTime();
}

/** Keep checks before the exam: anything that would land in the last hour is pulled forward. */
function capBeforeExam(due, now, examAt) {
  if (examAt > now && due > examAt - HOUR) return now + Math.max(0.5 * HOUR, (examAt - now) / 2);
  return due;
}

/** First spaced relearning check: 30% of the time left, between 3 and 10 hours, at the latest the next morning. */
export function relearnDueAt(now, examAt) {
  const remaining = Math.max(0, examAt - now);
  const interval = Math.min(10 * HOUR, Math.max(3 * HOUR, 0.3 * remaining));
  return capBeforeExam(Math.min(now + interval, nextMorning(now)), now, examAt);
}

/** Maintenance check for exam-ready questions: 45% of the time left (30% if often wrong), 6–18 hours. */
export function maintenanceDueAt(now, examAt, lapseCount = 0) {
  const remaining = Math.max(0, examAt - now);
  const factor = lapseCount >= 2 ? 0.3 : 0.45;
  const interval = Math.min(18 * HOUR, Math.max(6 * HOUR, factor * remaining));
  return capBeforeExam(now + interval, now, examAt);
}

/**
 * Normalise a stored item, migrating the old format ({ history, dueStep } with
 * statuses derived from history) without losing information.
 */
export function normalize(p, examAt) {
  if (!p) return { status: "new", history: [], nextDueAt: null, dueAfterQuestions: null, sessionsPassed: 0, lapseCount: 0, consolidating: false };
  const history = Array.isArray(p.history) ? p.history : [];
  if (STATUSES.includes(p.status)) {
    return { nextDueAt: null, dueAfterQuestions: null, sessionsPassed: 0, lapseCount: 0, consolidating: false, ...p, history };
  }
  // ---- migration from v1 ----
  const lapseCount = history.filter((h) => !h.exact).length;
  if (!history.length) return normalize(null, examAt);
  const last = history.at(-1);
  if (!last.exact) {
    return { status: "weak", history, nextDueAt: null, dueAfterQuestions: p.dueStep ?? 0, sessionsPassed: 0, lapseCount, consolidating: false };
  }
  // Correct answers after the last mistake, counted as sessions when ≥ 3 hours apart.
  const lastWrong = history.findLastIndex((h) => !h.exact);
  const run = history.slice(lastWrong + 1).filter((h) => h.exact);
  let sessions = 0;
  let prevTs = -Infinity;
  for (const h of run) if (h.ts - prevTs >= 3 * HOUR) { sessions++; prevTs = h.ts; }
  const lastTs = last.ts ?? Date.now();
  if (sessions >= 2) {
    return { status: "exam_ready", history, nextDueAt: maintenanceDueAt(lastTs, examAt, lapseCount), dueAfterQuestions: null, sessionsPassed: sessions, lapseCount, consolidating: false };
  }
  return { status: "learning", history, nextDueAt: relearnDueAt(lastTs, examAt), dueAfterQuestions: null, sessionsPassed: 1, lapseCount, consolidating: false };
}

const fmtWhen = (ts, now) => {
  const d = new Date(ts);
  const sameDay = new Date(now).toDateString() === d.toDateString();
  const time = d.toLocaleTimeString("nl-NL", { hour: "2-digit", minute: "2-digit" });
  return sameDay ? `vandaag ${time}` : `${d.toLocaleDateString("nl-NL", { weekday: "long" })} ${time}`;
};

/**
 * Apply one answer. ctx: { now, examAt, totalAnswered (after this answer), poolSize, mock }.
 * Returns { item, msg }.
 */
export function applyAnswer(prev, result, ctx) {
  const { now, examAt, totalAnswered, poolSize, mock = false } = ctx;
  const p = normalize(prev, examAt);
  const history = [...p.history, { ts: now, exact: result.exact, score: result.score, mock }].slice(-30);
  const base = { ...p, history };

  if (!result.exact) {
    const gap = gapFor(WEAK_GAP, poolSize);
    const msg = result.unknown
      ? `Geen probleem: lees de uitleg goed. Deze vraag komt na ${gap} andere vragen terug, dan haal je hem zelf op.`
      : result.partial
        ? `Deels goed telt als fout, zodat je alle instinkers leert herkennen. Komt terug na ${gap} andere vragen.`
        : `Fout: deze vraag komt terug na ${gap} andere vragen, zodat je hem echt uit je geheugen moet ophalen.`;
    return {
      item: { ...base, status: "weak", lapseCount: p.lapseCount + 1, sessionsPassed: 0, consolidating: false, nextDueAt: null, dueAfterQuestions: totalAnswered + gap },
      msg,
    };
  }

  const toLearning = () => {
    const due = relearnDueAt(now, examAt);
    return {
      item: { ...base, status: "learning", sessionsPassed: 1, consolidating: false, dueAfterQuestions: null, nextDueAt: due },
      msg: `Goed! Nu even loslaten: hij komt ${fmtWhen(due, now)} terug voor een relearning-check na een pauze of nachtrust.`,
    };
  };

  if (p.status === "new") return toLearning();

  if (p.status === "weak") {
    if (!p.consolidating) {
      const gap = gapFor(CONSOLIDATE_GAP, poolSize);
      return {
        item: { ...base, consolidating: true, dueAfterQuestions: totalAnswered + gap },
        msg: `Goed! Na een fout moet hij nog één keer goed na ${gap} andere vragen (consolidatie-check).`,
      };
    }
    return toLearning();
  }

  // learning or exam_ready
  if (p.nextDueAt != null && now < p.nextDueAt) {
    return {
      item: base,
      msg: `Goed, maar dit was vóór de geplande herhaling (${fmtWhen(p.nextDueAt, now)}), dus het telt niet als nieuwe sessie.`,
    };
  }
  const sessionsPassed = p.sessionsPassed + 1;
  if (sessionsPassed >= 2) {
    const due = maintenanceDueAt(now, examAt, p.lapseCount);
    const was = p.status === "exam_ready";
    return {
      item: { ...base, status: "exam_ready", sessionsPassed, nextDueAt: due },
      msg: was
        ? `Onderhoudscheck goed. Volgende check ${fmtWhen(due, now)}.`
        : `Tentamenklaar: in twee gespreide sessies goed. Nog één onderhoudscheck ${fmtWhen(due, now)}.`,
    };
  }
  const due = relearnDueAt(now, examAt);
  return { item: { ...base, status: "learning", sessionsPassed, nextDueAt: due }, msg: `Goed! Volgende check ${fmtWhen(due, now)}.` };
}

const isDue = (p, now) => p.nextDueAt != null && now >= p.nextDueAt;

export function effectiveStatus(p, now) {
  return p.status === "learning" && isDue(p, now) ? "relearning" : p.status;
}

function shuffle(a, rnd) {
  const b = a.slice();
  for (let i = b.length - 1; i > 0; i--) {
    const j = Math.floor(rnd() * (i + 1));
    [b[i], b[j]] = [b[j], b[i]];
  }
  return b;
}

/**
 * Build an interleaved round of new questions: ~50% official Wooclap/core questions and
 * the rest round-robin over the modules, ordered so consecutive questions differ in topic.
 */
export function buildRound(newQuestions, rnd = Math.random, size = ROUND_SIZE) {
  const woo = shuffle(newQuestions.filter((q) => q.source === "Wooclap"), rnd);
  const byModule = {};
  for (const q of shuffle(newQuestions.filter((q) => q.source !== "Wooclap"), rnd)) (byModule[q.module] ??= []).push(q);
  const rest = [];
  const mods = shuffle(Object.keys(byModule), rnd);
  while (mods.some((m) => byModule[m].length)) for (const m of mods) if (byModule[m].length) rest.push(byModule[m].shift());
  const nWoo = Math.min(woo.length, Math.max(Math.ceil(size / 2), size - rest.length));
  const picked = { woo: woo.slice(0, nWoo), rest: rest.slice(0, size - nWoo) };
  const out = [];
  while (picked.woo.length || picked.rest.length) {
    if (picked.woo.length) out.push(picked.woo.shift());
    if (picked.rest.length) out.push(picked.rest.shift());
  }
  // avoid the same module twice in a row where a swap fixes it
  for (let i = 1; i < out.length; i++) {
    if (out[i].module === out[i - 1].module) {
      const j = out.findIndex((q, k) => k > i && q.module !== out[i - 1].module);
      if (j > 0) [out[i], out[j]] = [out[j], out[i]];
    }
  }
  return out.map((q) => q.id);
}

/**
 * Decide the next question.
 * ctx: { pool, items, totalAnswered, now, examAt, interleave, dueOnly, round, sinceMaintenance, currentId, rnd }
 * Returns { id, reason, kind, round? } or null. `round` is returned when a new round was built (persist it).
 */
export function pickNext(ctx) {
  const { pool, items, totalAnswered, now, examAt, interleave, dueOnly, currentId, sinceMaintenance = 0, rnd = Math.random } = ctx;
  const P = (q) => normalize(items[q.id], examAt);
  const firstOf = (list, reason, kind, extra = {}) => {
    const q = list.find((x) => x.id !== currentId) ?? null;
    return q ? { id: q.id, reason: typeof reason === "function" ? reason(q) : reason, kind, ...extra } : null;
  };
  const by = (f) => (a, b) => f(a) - f(b);

  const relearnDue = pool.filter((q) => P(q).status === "learning" && isDue(P(q), now))
    .sort((a, b) => P(a).nextDueAt - P(b).nextDueAt || P(b).lapseCount - P(a).lapseCount);
  const weakAll = pool.filter((q) => P(q).status === "weak").sort(by((q) => P(q).dueAfterQuestions ?? 0));
  const weakDue = weakAll.filter((q) => totalAnswered >= (P(q).dueAfterQuestions ?? 0));
  const maintDue = pool.filter((q) => P(q).status === "exam_ready" && isDue(P(q), now)).sort(by((q) => P(q).nextDueAt));
  const weakReason = (q) => (P(q).consolidating ? `Consolidatie-check na fout (+${CONSOLIDATE_GAP})` : `Herhaling na fout (+${WEAK_GAP})`);

  const tiers = [
    () => firstOf(relearnDue, "Slaap-relearning check", "relearn"),
    () => firstOf(weakDue, weakReason, "weak"),
  ];

  if (dueOnly) {
    tiers.push(
      () => firstOf(weakAll, "Zwakke vraag (eerder dan gepland)", "weak"),
      () => firstOf(maintDue, "Onderhoudscheck", "maintenance"),
    );
  } else {
    const newQs = pool.filter((q) => P(q).status === "new");
    tiers.push(
      () => (sinceMaintenance >= MAINTENANCE_EVERY - 1 && newQs.length ? firstOf(maintDue, "Onderhoudscheck", "maintenance") : null),
      () => {
        if (!newQs.length) return null;
        if (!interleave) return firstOf(newQs, "Nieuw", "new");
        const newIds = new Set(newQs.map((q) => q.id));
        let round = ctx.round;
        let built = false;
        if (!round || !round.ids?.some((id) => newIds.has(id) && id !== currentId)) {
          round = { n: (round?.n ?? 0) + 1, ids: buildRound(newQs, rnd) };
          built = true;
        }
        const ids = round.ids.filter((id) => newIds.has(id) && id !== currentId);
        if (!ids.length) return null;
        const pos = round.ids.length - round.ids.filter((id) => newIds.has(id)).length + 1;
        return { id: ids[0], reason: `Nieuw · Interleaved (ronde ${round.n}, ${pos}/${round.ids.length})`, kind: "new", ...(built ? { round } : {}) };
      },
      () => firstOf(maintDue, "Onderhoudscheck", "maintenance"),
      () => {
        const seen = pool.filter((q) => P(q).status !== "new").sort((a, b) => {
          const pa = P(a), pb = P(b);
          return (pa.status === "weak" ? 0 : 1) - (pb.status === "weak" ? 0 : 1)
            || pb.lapseCount - pa.lapseCount
            || (pa.nextDueAt ?? 0) - (pb.nextDueAt ?? 0);
        });
        return firstOf(seen, "Vroege herhaling (nog niet due)", "early");
      },
    );
  }
  for (const t of tiers) {
    const pick = t();
    if (pick) return pick;
  }
  // Only the current question is left: show it again rather than nothing.
  if (currentId && pool.some((q) => q.id === currentId) && !dueOnly) return { id: currentId, reason: "Laatste vraag in deze selectie", kind: "early" };
  return null;
}

/** Counts for the status bar. */
export function countStatuses(pool, items, now, examAt) {
  const c = { new: 0, weak: 0, learning: 0, exam_ready: 0, dueNow: 0, nextDue: null };
  for (const q of pool) {
    const p = normalize(items[q.id], examAt);
    c[p.status]++;
    if ((p.status === "learning" || p.status === "exam_ready") && p.nextDueAt != null) {
      if (now >= p.nextDueAt) c.dueNow++;
      else if (p.status === "learning") c.nextDue = c.nextDue == null ? p.nextDueAt : Math.min(c.nextDue, p.nextDueAt);
    }
  }
  c.total = pool.length;
  c.readiness = pool.length ? Math.round(((c.exam_ready + 0.5 * c.learning) / pool.length) * 100) : 0;
  return c;
}
