// One-off: write a memorization mini-card for every red-term bonus item with Gemini.
// Usage: node scripts/make_bonus_cards.mjs   (needs GEMINI_API_KEY in .env; run extract_data.py afterwards)
import "dotenv/config";
import fs from "node:fs";
import { GoogleGenAI, Type } from "@google/genai";

const MODEL = process.env.GEMINI_MODEL?.trim() || "gemini-3.5-flash";
const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });
const data = JSON.parse(fs.readFileSync("data/study_data.json", "utf-8"));
const OUT = "data/bonus_cards.json";
const existing = fs.existsSync(OUT) ? JSON.parse(fs.readFileSync(OUT, "utf-8")) : {};

const schema = {
  type: Type.OBJECT,
  properties: {
    summary: { type: Type.STRING },
    points: { type: Type.ARRAY, items: { type: Type.STRING } },
    example: { type: Type.STRING },
    mnemonic: { type: Type.STRING },
    cheat: { type: Type.ARRAY, items: { type: Type.STRING } },
  },
  required: ["summary", "points", "example", "mnemonic", "cheat"],
};

const SYSTEM = `You write study cards for a Technology & Operations Management exam (Leiden, slides by Prof. Pickl).
The student reads the card for the first time, so it must be clear and understandable, but compact. Simple English, normal sentences, no telegram style.
- summary: exactly 2 clear sentences: what the concept is, and why it matters. Never restate a question.
- points: 3-4 bullets. Each bullet is "**Term:** one full, clear sentence of 10-18 words".
- example: 1-2 sentences with a concrete company or real-world case.
- mnemonic: only if a natural, easy memory hook exists (like an acronym of the points). Otherwise an empty string. Never forced.
- cheat: 2-3 full simple sentences of 10-18 words: what to write on the exam.
Explain the red term as it is meant on this slide, using the slide text as context. No markdown except **bold** for the term labels.`;

async function card(b) {
  const prompt = `Red term(s): ${b.terms.join(" | ")}
Slide: ${b.deck_label} #${b.slide} "${b.slide_title}"
Context lines: ${b.contexts.join(" … ") || "(none)"}
Slide text: ${b.slide_text}`;
  const r = await ai.models.generateContent({
    model: MODEL,
    contents: prompt,
    config: { systemInstruction: SYSTEM, responseMimeType: "application/json", responseSchema: schema, temperature: 0.3, thinkingConfig: { thinkingBudget: 0 } },
  });
  return JSON.parse(r.text);
}

const todo = data.bonus.filter((b) => !existing[b.id]);
console.log(`${todo.length} bonus cards to write`);
for (let i = 0; i < todo.length; i += 5) {
  const batch = todo.slice(i, i + 5);
  const results = await Promise.allSettled(batch.map(card));
  results.forEach((r, k) => {
    if (r.status === "fulfilled") existing[batch[k].id] = r.value;
    else console.error("failed", batch[k].id, r.reason?.message);
  });
  fs.writeFileSync(OUT, JSON.stringify(existing, null, 1));
  console.log(`${Object.keys(existing).length}/${data.bonus.length}`);
}
