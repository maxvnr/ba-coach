// Options are shuffled per attempt, so the displayed letters differ from the letters in the
// data. These helpers map data letters → display letters, also inside explanations
// ("Optie B is de recall", "opties A en D", "C is min pooling", "(D)").
export const LETTERS = "ABCDEFGH";

/** order: option ids in display order. Returns { dataId: displayLetter }. */
export const letterMap = (order) => Object.fromEntries(order.map((id, i) => [id, LETTERS[i]]));

const REF = /\b([Oo]pties?) ([A-H])(?: en ([A-H]))?\b|\b([A-H])(?= (?:is|beschrijft)\b)|\(([A-H])\)/g;

export function remapLetters(text, map, enabled = true) {
  if (!text || !enabled) return text;
  return text.replace(REF, (m, word, a, b, c, d) => {
    if (word) return `${word} ${map[a] ?? a}${b ? ` en ${map[b] ?? b}` : ""}`;
    if (c) return map[c] ?? c;
    return `(${map[d] ?? d})`;
  });
}

/** Correct answers as display letters, sorted. */
export const displayCorrect = (q, map) => q.correct.map((id) => map[id] ?? id).sort().join(" + ");
