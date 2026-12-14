// Offline grader used when no GEMINI_API_KEY is set or the API fails.
// It cannot judge understanding, so it is lenient: it looks for the red slide terms
// (weighted most) and the self-generated useful terms, roughly stemmed.

const STOP = new Set(
  "the a an and or of to in on for with by vs from as is are be it its this that + · / – - e.g. example explain alternative matching course part".split(" ")
);
const NOISE = /^(https?:|www\.)|video|summary|master thesis|^output$/i;

const stem = (w) => w.toLowerCase().replace(/[^a-z0-9]/g, "").replace(/(ies|es|s|ing|ed|ion|al)$/, "");

function words(text) {
  return text
    .toLowerCase()
    .split(/[^a-z0-9.]+/)
    .filter((w) => w && !STOP.has(w))
    .map(stem)
    .filter((w) => w.length > 1);
}

export function termHit(term, answer) {
  const answerStems = new Set(words(answer));
  const tw = words(term);
  if (!tw.length) return true;
  const hits = tw.filter((w) => answerStems.has(w) || [...answerStems].some((a) => a.length > 4 && (a.startsWith(w) || w.startsWith(a))));
  return hits.length / tw.length >= 0.5;
}

export function fallbackGrade({ short_answer = "", model_answer = "", keywords = [], red_text = [], answer = "" }) {
  const reference = short_answer || model_answer;
  if (!answer.trim()) {
    return {
      score: 0, strong_points: [], could_add_red: [], could_add: [],
      feedback: "Empty answer. Write down whatever you remember, even single words.",
      mnemonic: "", improved_answer: reference,
    };
  }
  const red = [...new Set(red_text.filter((t) => !NOISE.test(t)))];
  const redHit = red.filter((t) => termHit(t, answer));
  const kwHit = keywords.filter((k) => termHit(k, answer));
  const redRatio = red.length ? redHit.length / red.length : null;
  const kwRatio = keywords.length ? kwHit.length / keywords.length : 0;
  const coverage = redRatio == null ? kwRatio : 0.6 * redRatio + 0.4 * kwRatio;
  const nWords = answer.trim().split(/\s+/).length;
  let score = 2 + 8 * Math.min(1, coverage * 1.6);
  if (nWords < 15) score = Math.min(score, 5);
  score = Math.round(score * 10) / 10;
  const missedRed = red.filter((t) => !redHit.includes(t));
  return {
    score,
    strong_points: [...redHit, ...kwHit].slice(0, 4),
    could_add_red: missedRed,
    could_add: keywords.filter((k) => !kwHit.includes(k)).slice(0, 3),
    feedback: `Offline grader: it only checks terms, not understanding. Add GEMINI_API_KEY for real feedback.`,
    mnemonic: missedRed.length ? `Red terms to add: ${missedRed.join(" – ")}` : "Good, say it out loud once more.",
    improved_answer: reference,
  };
}
