// Hybrid exam-aware scheduler (research report §1–2): FSRS-6 retrievability projection,
// ARTS priority with a hard minimum lag, sleep-spaced relearning, certainty-based marking,
// hypercorrection, leech detection, anti-starvation pacing and sibling burying.
// Pure functions only, so everything is testable in Node (scripts/test_schedule.mjs).
//
// Item fields:
//   status              'new' | 'weak' | 'learning' | 'exam_ready'  ('relearning' = learning and due)
//   nextDueAt           ms timestamp of the next spaced check (learning / exam_ready)
//   dueAfterQuestions   answer counter at which a weak item may return (minimum lag)
//   lastAnswerIndex     answer counter at the last attempt (N_i = totalAnswered − lastAnswerIndex)
//   sessionsPassed      solid correct answers in spaced sessions
//   lapseCount          times ever answered wrong
//   hceCount            times answered wrong with certainty 'Zeker' (C=3)
//   highConfidenceError open hypercorrection flag (cleared when exam-ready again)
//   needsSleep          must be re-checked after a night of sleep (set by a C=3 error)
//   leech               ≥ 3 lapses or ≥ 2 confident errors (never suspended, only flagged)
//   lastRT, lastCbm     response time (s) and certainty of the last attempt
//   fsrs                { S (days), D, last (ms) } — FSRS-6 memory state for the projection
//   history             last 30 attempts [{ ts, exact, score, mock, cbm, rt }]

export const HOUR = 3600 * 1000;
const DAY = 24 * HOUR;
export const MIN_LAG = 5; // N_i ≥ 5 intervening questions after an error
export const SLOW_RT = 18; // seconds; slower correct answers on concept questions are fragile
export const MAINTENANCE_EVERY = 6; // at most 1 in 6 picks is a maintenance check
export const ROUND_SIZE = 30;
export const BLOCK_SIZE = 6; // micro-blocks of 5–8 new questions per topic
export const ERROR_WEIGHT = 40; // ARTS W: a miss outranks new material exactly at the minimum lag
export const STATUSES = ["new", "weak", "learning", "exam_ready"];

// ------------------------------------------------------------------ FSRS-6
// Default FSRS-6 parameters (w0…w20); w20 = 0.1542 shapes the power-law forgetting curve.
export const W = [0.212, 1.2931, 2.3065, 8.2956, 6.4133, 0.8334, 3.0194, 0.001, 1.8722, 0.1666, 0.796,
  1.4835, 0.0614, 0.2629, 1.6483, 0.6014, 1.8729, 0.5425, 0.0912, 0.0658, 0.1542];
const FACTOR = Math.pow(0.9, -1 / W[20]) - 1;
const clampD = (d) => Math.min(10, Math.max(1, d));
const d0 = (g) => clampD(W[4] - Math.exp(W[5] * (g - 1)) + 1);

/** FSRS-6 retrievability after t days with stability S: (1 + factor·t/S)^(−w20). */
export function retrievability(tDays, S) {
  if (!(S > 0)) return 0;
  return Math.pow(1 + FACTOR * Math.max(0, tDays) / S, -W[20]);
}

/** One FSRS-6 review. g: 1 Again, 2 Hard, 3 Good, 4 Easy. Same-day reviews use the short-term formula. */
export function fsrsReview(card, g, now) {
  if (!card) return { S: W[g - 1], D: d0(g), last: now };
  const t = Math.max(0, (now - card.last) / DAY);
  const { S, D } = card;
  const r = retrievability(t, S);
  let nS;
  if (t < 1) {
    nS = S * Math.exp(W[17] * (g - 3 + W[18])) * Math.pow(S, -W[19]);
    if (g >= 3) nS = Math.max(nS, S);
  } else if (g === 1) {
    nS = Math.min(W[11] * Math.pow(D, -W[12]) * (Math.pow(S + 1, W[13]) - 1) * Math.exp(W[14] * (1 - r)), S / Math.exp(W[17] * W[18]));
  } else {
    const hard = g === 2 ? W[15] : 1;
    const easy = g === 4 ? W[16] : 1;
    nS = S * (1 + Math.exp(W[8]) * (11 - D) * Math.pow(S, -W[9]) * (Math.exp(W[10] * (1 - r)) - 1) * hard * easy);
  }
  const dD = -W[6] * (g - 3);
  const nD = clampD(W[7] * d0(4) + (1 - W[7]) * (D + dD * (10 - D) / 9));
  return { S: Math.max(0.01, nS), D: nD, last: now };
}

/** Projected probability of recalling the item at the exam (0 for unseen items). */
export function projectR(p, examAt) {
  if (!p?.fsrs) return 0;
  return retrievability(Math.max(0, examAt - p.fsrs.last) / DAY, p.fsrs.S);
}

// ------------------------------------------------------------------ intervals relative to the exam
/** The next 08:00 that lies after a night (at least 5 hours away). */
export function nextMorning(now) {
  const d = new Date(now);
  d.setHours(8, 0, 0, 0);
  while (d.getTime() - now < 5 * HOUR) d.setDate(d.getDate() + 1);
  return d.getTime();
}

/** Keep every check before the exam: anything landing in the last hour is pulled forward. */
function capBeforeExam(due, now, examAt) {
  if (examAt > now && due > examAt - HOUR) return now + Math.max(0.5 * HOUR, (examAt - now) / 2);
  return due;
}
const remaining = (now, examAt) => Math.max(0, examAt - now);

/** First solid correct: min(10 h, max(2.5 h, 0.30·Δt_exam)), at the latest the next morning 08:00. */
export function relearnDueAt(now, examAt) {
  const iv = Math.min(10 * HOUR, Math.max(2.5 * HOUR, 0.3 * remaining(now, examAt)));
  return capBeforeExam(Math.min(now + iv, nextMorning(now)), now, examAt);
}

/** Lucky or slow correct answer: shorter interval, 0.18·Δt_exam (at least 1 h). */
export function fragileDueAt(now, examAt) {
  const iv = Math.max(HOUR, 0.18 * remaining(now, examAt));
  return capBeforeExam(Math.min(now + iv, nextMorning(now)), now, examAt);
}

/** Maintenance check for exam-ready items: 0.45·Δt_exam (0.30 with ≥ 2 lapses), at least 1 h. */
export function maintenanceDueAt(now, examAt, lapseCount = 0) {
  const iv = Math.max(HOUR, (lapseCount >= 2 ? 0.3 : 0.45) * remaining(now, examAt));
  return capBeforeExam(now + iv, now, examAt);
}

/** In-session lag, shrunk when the active selection is small. */
export function gapFor(n, poolSize) {
  return poolSize && poolSize <= n ? Math.max(2, poolSize - 1) : n;
}

// ------------------------------------------------------------------ item normalisation / migration
const EMPTY = {
  status: "new", history: [], nextDueAt: null, dueAfterQuestions: null, lastAnswerIndex: null, sessionsPassed: 0,
  lapseCount: 0, hceCount: 0, highConfidenceError: false, needsSleep: false, leech: false, lastRT: null, lastCbm: null, fsrs: null,
};

function replayFsrs(history) {
  let card = null;
  for (const h of history) if (typeof h.ts === "number") card = fsrsReview(card, h.exact ? 3 : 1, h.ts);
  return card;
}

/** Normalise any stored item (v1 history-only, v2 status-based, v3) to the current shape. */
export function normalize(p, examAt) {
  if (!p || typeof p !== "object") return { ...EMPTY };
  const history = Array.isArray(p.history) ? p.history.filter((h) => h && typeof h === "object") : [];
  if (STATUSES.includes(p.status)) {
    const item = { ...EMPTY, ...p, history };
    if (!item.fsrs && history.length) item.fsrs = replayFsrs(history);
    if (item.status === "weak" && item.lastAnswerIndex == null && item.dueAfterQuestions != null) item.lastAnswerIndex = item.dueAfterQuestions - MIN_LAG;
    item.leech = item.leech || item.lapseCount >= 3 || item.hceCount >= 2;
    return item;
  }
  // ---- v1: only a history
  if (!history.length) return { ...EMPTY };
  const lapseCount = history.filter((h) => !h.exact).length;
  const last = history.at(-1);
  const fsrs = replayFsrs(history);
  if (!last.exact) {
    const due = p.dueStep ?? 0;
    return { ...EMPTY, status: "weak", history, lapseCount, fsrs, dueAfterQuestions: due, lastAnswerIndex: due - MIN_LAG, leech: lapseCount >= 3 };
  }
  const lastWrong = history.findLastIndex((h) => !h.exact);
  let sessions = 0;
  let prevTs = -Infinity;
  for (const h of history.slice(lastWrong + 1)) if (h.exact && h.ts - prevTs >= 2.5 * HOUR) { sessions++; prevTs = h.ts; }
  const lastTs = last.ts ?? Date.now();
  return sessions >= 2
    ? { ...EMPTY, status: "exam_ready", history, lapseCount, fsrs, sessionsPassed: sessions, nextDueAt: maintenanceDueAt(lastTs, examAt, lapseCount), leech: lapseCount >= 3 }
    : { ...EMPTY, status: "learning", history, lapseCount, fsrs, sessionsPassed: 1, nextDueAt: relearnDueAt(lastTs, examAt), leech: lapseCount >= 3 };
}

const fmtWhen = (ts, now) => {
  const d = new Date(ts);
  const sameDay = new Date(now).toDateString() === d.toDateString();
  const time = d.toLocaleTimeString("nl-NL", { hour: "2-digit", minute: "2-digit" });
  return sameDay ? `vandaag ${time}` : `${d.toLocaleDateString("nl-NL", { weekday: "long" })} ${time}`;
};

// ------------------------------------------------------------------ answering
export const CBM = {
  1: { label: "Gok", range: "<67%", right: 1, wrong: 0, p: 0.5 },
  2: { label: "Redelijk", range: "67–80%", right: 2, wrong: -2, p: 0.75 },
  3: { label: "Zeker", range: ">80%", right: 3, wrong: -6, p: 0.9 },
};
export const cbmPoints = (cbm, exact) => (exact ? CBM[cbm ?? 2].right : CBM[cbm ?? 2].wrong);

/**
 * Apply one answer.
 * ctx: { now, examAt, totalAnswered (after this answer), poolSize, mock, cbm (1|2|3), rt (s), isCalc }
 * Returns { item, msg, flags: { fragile, hce, leechNew } }.
 */
export function applyAnswer(prev, result, ctx) {
  const { now, examAt, totalAnswered, poolSize, mock = false, cbm = 2, rt = null, isCalc = false } = ctx;
  const p = normalize(prev, examAt);
  const fragile = result.exact && (cbm === 1 || (!isCalc && rt != null && rt > SLOW_RT));
  const hce = !result.exact && cbm === 3 && !result.unknown;
  const grade = !result.exact ? 1 : fragile ? 2 : 3;
  const history = [...p.history, { ts: now, exact: result.exact, score: result.score, mock, cbm, rt }].slice(-30);
  const base = { ...p, history, lastAnswerIndex: totalAnswered, lastRT: rt, lastCbm: cbm, fsrs: fsrsReview(p.fsrs, grade, now) };
  const wasLeech = p.leech;

  if (!result.exact) {
    const gap = gapFor(MIN_LAG, poolSize);
    const lapseCount = p.lapseCount + 1;
    const hceCount = p.hceCount + (hce ? 1 : 0);
    const leech = p.leech || lapseCount >= 3 || hceCount >= 2;
    const msg = hce
      ? `Let op: stellige misconceptie. Je was zeker, maar het was fout. Deze vraag komt over ${gap} vragen én na je nachtrust terug.`
      : result.unknown
        ? `Geen probleem: lees de uitleg goed. Deze vraag komt na ${gap} andere vragen terug, dan haal je hem zelf op.`
        : result.partial
          ? `Deels goed telt als fout, zodat je alle instinkers leert herkennen. Komt terug na ${gap} andere vragen.`
          : `Fout: deze vraag komt terug na ${gap} andere vragen, zodat je hem echt uit je geheugen moet ophalen.`;
    return {
      item: { ...base, status: "weak", lapseCount, hceCount, leech, sessionsPassed: 0, nextDueAt: null, dueAfterQuestions: totalAnswered + gap,
        highConfidenceError: p.highConfidenceError || hce, needsSleep: p.needsSleep || hce },
      msg: leech && !wasLeech ? `${msg} Deze vraag is nu een valkuil (leech): je krijgt er een contrasterende vergelijking bij.` : msg,
      flags: { fragile: false, hce, leechNew: leech && !wasLeech },
    };
  }

  const schedule = (item, due, text) => ({ item: { ...item, nextDueAt: due, dueAfterQuestions: null }, msg: text, flags: { fragile, hce: false, leechNew: false } });
  const relearn = () => {
    const d = relearnDueAt(now, examAt);
    return p.needsSleep ? Math.max(d, Math.min(nextMorning(now), examAt - HOUR)) : d;
  };

  if (p.status === "new" || p.status === "weak") {
    if (fragile) {
      const due = fragileDueAt(now, examAt);
      return schedule({ ...base, status: "learning", sessionsPassed: 0 }, due,
        `Goed, maar ${cbm === 1 ? "je gokte" : "je deed er lang over"}: dat telt als fragiel. Hij komt sneller terug (${fmtWhen(due, now)}).`);
    }
    const due = relearn();
    return schedule({ ...base, status: "learning", sessionsPassed: 1 }, due,
      `Goed! Nu even loslaten: hij komt ${fmtWhen(due, now)} terug voor een relearning-check na een pauze of nachtrust.`);
  }

  // learning or exam_ready
  if (p.nextDueAt != null && now < p.nextDueAt) {
    return { item: base, msg: `Goed, maar dit was vóór de geplande herhaling (${fmtWhen(p.nextDueAt, now)}), dus het telt niet als nieuwe sessie.`, flags: { fragile, hce: false, leechNew: false } };
  }
  if (fragile) {
    const due = fragileDueAt(now, examAt);
    return schedule({ ...base, status: "learning" }, due, `Goed, maar fragiel (gok of trage reactie). Hij blijft in herhaling en komt ${fmtWhen(due, now)} terug.`);
  }
  const sessionsPassed = p.sessionsPassed + 1;
  if (sessionsPassed >= 2) {
    const due = maintenanceDueAt(now, examAt, p.lapseCount);
    return schedule({ ...base, status: "exam_ready", sessionsPassed, highConfidenceError: false, needsSleep: false }, due,
      p.status === "exam_ready"
        ? `Onderhoudscheck goed. Volgende check ${fmtWhen(due, now)}.`
        : `Tentamenklaar: in twee gespreide sessies goed. Nog één onderhoudscheck ${fmtWhen(due, now)}.`);
  }
  const due = relearn();
  return schedule({ ...base, status: "learning", sessionsPassed }, due, `Goed! Volgende check ${fmtWhen(due, now)}.`);
}

// ------------------------------------------------------------------ priority and selection
const isDue = (p, now) => p.nextDueAt != null && now >= p.nextDueAt;

export function effectiveStatus(p, now) {
  return p.status === "learning" && isDue(p, now) ? "relearning" : p.status;
}

/**
 * ARTS priority (Mettler, Massey & Kellman) with the exam projection:
 * P = (1 − R̂(T_exam))·10 + 0.05·min(N, 30)·[1.2·(1 − α)·ln(max(3, RT)/3) + α·W]
 * α = 1 when the last answer was wrong. New items: R̂ = 0, N = 0 → P = 10.
 */
export function priority(p, ctx) {
  const R = projectR(p, ctx.examAt);
  const N = p.lastAnswerIndex == null ? 0 : Math.max(0, ctx.totalAnswered - p.lastAnswerIndex);
  const alpha = p.status === "weak" ? 1 : 0;
  const rt = p.lastRT ?? 3;
  return (1 - R) * 10 + 0.05 * Math.min(N, 30) * (1.2 * (1 - alpha) * Math.log(Math.max(3, rt) / 3) + alpha * ERROR_WEIGHT);
}

function shuffle(a, rnd) {
  const b = a.slice();
  for (let i = b.length - 1; i > 0; i--) {
    const j = Math.floor(rnd() * (i + 1));
    [b[i], b[j]] = [b[j], b[i]];
  }
  return b;
}

/** Interleaved round of new questions: ~50% Wooclap, the rest round-robin over modules, no topic twice in a row. */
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
  const key = (q) => q.conceptGroup ?? q.module;
  for (let i = 1; i < out.length; i++) {
    if (key(out[i]) === key(out[i - 1])) {
      const j = out.findIndex((q, k) => k > i && key(q) !== key(out[i - 1]));
      if (j > 0) [out[i], out[j]] = [out[j], out[i]];
    }
  }
  return out.map((q) => q.id);
}

/** Wednesday 22:30: the evening before the exam, when every question should have been seen once. */
export function pacingDeadline(examAt) {
  const d = new Date(examAt - DAY);
  d.setHours(22, 30, 0, 0);
  return d.getTime();
}

/** Estimated number of questions you can still do before the pacing deadline (awake time × 50% study × pace). */
export function estimateTrialsLeft(now, examAt, secPerTrial = 60) {
  const end = pacingDeadline(examAt);
  let awakeMin = 0;
  for (let t = now; t < end; t += 15 * 60 * 1000) {
    const h = new Date(t).getHours() + new Date(t).getMinutes() / 60;
    if (!(h >= 23.5 || h < 8)) awakeMin += 15;
  }
  return Math.max(1, (awakeMin * 0.5 * 60) / secPerTrial);
}

/**
 * Decide the next question.
 * ctx: { pool, items, totalAnswered, now, examAt, mode ('interleaved'|'microblock'|'ordered'), dueOnly, round, block,
 *        sinceMaintenance, currentId, lastGroup, lastKind, secPerTrial, rnd }
 * Returns { id, reason, kind, round?, block? } or null.
 */
/** Spoedmodus (little time left): new questions in this order, everything else waits. */
export const SPOED_TIERS = [
  ["Wooclap", (q) => q.source === "Wooclap"],
  ["Process Mining", (q) => q.module === "L06-L07"],
  ["Rekenvragen", (q) => !!q.calc],
  ["Rest", () => true],
];
export const spoedTier = (q) => SPOED_TIERS.findIndex(([, test]) => test(q));

export function pickNext(ctx) {
  const { pool, items, totalAnswered, now, examAt, mode = "interleaved", dueOnly, currentId, lastGroup, lastKind,
    sinceMaintenance = 0, secPerTrial = 60, rnd = Math.random } = ctx;
  const P = (q) => normalize(items[q.id], examAt);
  const prio = (q) => priority(P(q), ctx);
  const byPrio = (a, b) => prio(b) - prio(a);
  const lagMet = (q) => totalAnswered >= (P(q).dueAfterQuestions ?? 0);
  const notCurrent = (list) => list.filter((q) => q.id !== currentId);
  /** Sibling burying: never two questions of the same concept group in a row, unless nothing else is left. */
  const bury = (list) => {
    const l = notCurrent(list);
    const other = lastGroup ? l.filter((q) => q.conceptGroup !== lastGroup) : l;
    return other.length ? other : l;
  };
  const first = (list, reason, kind) => {
    const q = bury(list)[0];
    return q ? { id: q.id, reason: typeof reason === "function" ? reason(q) : reason, kind } : null;
  };

  const hceDue = pool.filter((q) => P(q).status === "weak" && P(q).highConfidenceError && lagMet(q)).sort(byPrio);
  const relearnDue = pool.filter((q) => P(q).status === "learning" && isDue(P(q), now)).sort(byPrio);
  const weakDue = pool.filter((q) => P(q).status === "weak" && lagMet(q)).sort(byPrio);
  const maintDue = pool.filter((q) => P(q).status === "exam_ready" && isDue(P(q), now)).sort(byPrio);
  const weakReason = (q) => (P(q).highConfidenceError ? "Stellige misconceptie (+5)" : `Herhaling na fout (+${MIN_LAG})`);
  const relearnReason = (q) => (P(q).sessionsPassed === 0 ? "Fragiel: snelle herhaling" : "Slaap-relearning check");

  if (dueOnly) {
    const weakAll = pool.filter((q) => P(q).status === "weak").sort(byPrio);
    return first(hceDue, weakReason, "weak") ?? first(relearnDue, relearnReason, "relearn") ?? first(weakDue, weakReason, "weak")
      ?? first(weakAll, "Zwakke vraag (eerder dan gepland)", "weak") ?? first(maintDue, "Onderhoudscheck", "maintenance");
  }

  const newQs = pool.filter((q) => P(q).status === "new");

  if (ctx.spoed) {
    // Coverage first: mistakes still come back after the lag, then new questions tier by tier. Sleep and
    // maintenance checks only once nothing new is left.
    const wrong = first(hceDue, weakReason, "weak") ?? first(weakDue, weakReason, "weak");
    if (wrong) return wrong;
    const tier = Math.min(...newQs.filter((q) => q.id !== currentId).map(spoedTier));
    if (Number.isFinite(tier)) {
      const inTier = newQs.filter((q) => spoedTier(q) === tier);
      return first(inTier, `Spoed · ${SPOED_TIERS[tier][0]} (nog ${inTier.length} nieuw)`, "new");
    }
    const rest = first(relearnDue, relearnReason, "relearn") ?? first(maintDue, "Onderhoudscheck", "maintenance");
    if (rest) return rest;
  }

  const pickNew = (reasonPrefix = "") => {
    if (!newQs.length) return null;
    if (mode === "ordered") return first(newQs, `${reasonPrefix}Nieuw`, "new");
    if (mode === "microblock") {
      const block = ctx.block ?? { group: null, count: 0 };
      const same = notCurrent(newQs.filter((q) => q.conceptGroup === block.group));
      if (block.group && block.count < BLOCK_SIZE && same.length) {
        return { id: same[0].id, reason: `${reasonPrefix}Nieuw · Micro-blok ${block.count + 1}/${Math.min(BLOCK_SIZE, block.count + same.length)}`, kind: "new", block: { group: block.group, count: block.count + 1 } };
      }
      const q = bury(newQs)[0];
      return q ? { id: q.id, reason: `${reasonPrefix}Nieuw · Micro-blok 1/${Math.min(BLOCK_SIZE, newQs.filter((x) => x.conceptGroup === q.conceptGroup).length)}`, kind: "new", block: { group: q.conceptGroup, count: 1 } } : null;
    }
    const newIds = new Set(newQs.map((q) => q.id));
    let round = ctx.round;
    let built = false;
    if (!round || !round.ids?.some((id) => newIds.has(id) && id !== currentId)) {
      round = { n: (round?.n ?? 0) + 1, ids: buildRound(newQs, rnd) };
      built = true;
    }
    const inRound = round.ids.filter((id) => newIds.has(id) && id !== currentId).map((id) => pool.find((q) => q.id === id));
    let q = bury(inRound)[0];
    // Only same-topic questions left in this round: borrow another topic from outside the round.
    if (q && lastGroup && q.conceptGroup === lastGroup) q = notCurrent(newQs).find((x) => x.conceptGroup !== lastGroup) ?? q;
    if (!q) return null;
    const pos = round.ids.length - round.ids.filter((id) => newIds.has(id)).length + 1;
    return { id: q.id, reason: `${reasonPrefix}Nieuw · Interleaved (ronde ${round.n}, ${pos}/${round.ids.length})`, kind: "new", ...(built ? { round } : {}) };
  };

  // 1. Anti-starvation: before Wednesday 22:30, alternate in a new question when coverage is at risk.
  if (newQs.length && now < pacingDeadline(examAt) && lastKind !== "new" && newQs.length / estimateTrialsLeft(now, examAt, secPerTrial) >= 0.48) {
    const forced = pickNew("Dekking-poort · ");
    if (forced) return forced;
  }
  // 2. Confident errors, 3. relearning that became due after a pause or sleep.
  const urgent = first(hceDue, weakReason, "weak") ?? first(relearnDue, relearnReason, "relearn");
  if (urgent) return urgent;
  // 4. ARTS ranking between weak items past the lag, new material and (at most 1 in 6) maintenance checks.
  const newPick = pickNew();
  const candidates = [];
  const weakQ = bury(weakDue)[0];
  if (weakQ) candidates.push({ p: prio(weakQ), pick: { id: weakQ.id, reason: weakReason(weakQ), kind: "weak" } });
  if (newPick) candidates.push({ p: 10, pick: newPick });
  const maintQ = bury(maintDue)[0];
  if (maintQ && (sinceMaintenance >= MAINTENANCE_EVERY - 1 || !newPick)) candidates.push({ p: newPick ? 10.5 : prio(maintQ), pick: { id: maintQ.id, reason: "Onderhoudscheck", kind: "maintenance" } });
  candidates.sort((a, b) => b.p - a.p);
  if (candidates.length) return candidates[0].pick;
  // 5. Early review: nothing due and nothing new. Weak items first, then the one answered longest ago, so the
  //    whole selection rotates. (An early correct answer earns no credit, so "hardest first" would loop forever.)
  const lastSeen = (q) => P(q).lastAnswerIndex ?? -1;
  const seen = pool.filter((q) => P(q).status !== "new").sort((a, b) => (P(a).status === "weak" ? 0 : 1) - (P(b).status === "weak" ? 0 : 1)
    || lastSeen(a) - lastSeen(b) || P(b).lapseCount - P(a).lapseCount);
  const early = first(seen, "Vroege herhaling (nog niet due)", "early");
  if (early) return early;
  if (currentId && pool.some((q) => q.id === currentId)) return { id: currentId, reason: "Laatste vraag in deze selectie", kind: "early" };
  return null;
}

/** Counts for the status bar. */
export function countStatuses(pool, items, now, examAt) {
  const c = { new: 0, weak: 0, learning: 0, exam_ready: 0, dueNow: 0, nextDue: null, leech: 0, hce: 0 };
  for (const q of pool) {
    const p = normalize(items[q.id], examAt);
    c[p.status]++;
    if (p.leech) c.leech++;
    if (p.highConfidenceError) c.hce++;
    if ((p.status === "learning" || p.status === "exam_ready") && p.nextDueAt != null) {
      if (now >= p.nextDueAt) c.dueNow++;
      else if (p.status === "learning") c.nextDue = c.nextDue == null ? p.nextDueAt : Math.min(c.nextDue, p.nextDueAt);
    }
  }
  c.total = pool.length;
  c.readiness = pool.length ? Math.round(((c.exam_ready + 0.5 * c.learning) / pool.length) * 100) : 0;
  return c;
}
