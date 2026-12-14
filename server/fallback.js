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

export function fallbackGrade({ card = null, model_answer = "", keywords = [], red_text = [], answer = "" }) {
  const tenBullets = card ? card.cheat : keywords.slice(0, 4);
  if (!answer.trim()) {
    return { score: 0, feedback: "Your answer was empty. Write down whatever you remember, even a few words.", ten_bullets: tenBullets, mnemonic: card?.mnemonic ?? "", could_add_red: [] };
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
    feedback: `The offline grader only checks terms. ${missedRed.length ? `You did not mention ${missedRed.slice(0, 3).join(", ")}.` : "You covered the red terms."}`,
    ten_bullets: tenBullets,
    mnemonic: card?.mnemonic ?? "",
    could_add_red: missedRed,
  };
}
