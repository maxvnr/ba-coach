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
    core: { type: Type.STRING },
    points: { type: Type.ARRAY, items: { type: Type.STRING } },
    mnemonic: { type: Type.STRING },
    example: { type: Type.STRING },
    cheat: { type: Type.ARRAY, items: { type: Type.STRING } },
  },
  required: ["core", "points", "mnemonic", "example", "cheat"],
};

const SYSTEM = `You write memorization cards for a Technology & Operations Management exam (Leiden, slides by Prof. Pickl).
Hard rules, simple English:
- core: what the red term means, max 12 words, very simple.
- points: 3-4 bullets, max 10 words each. Put key terms in **bold**. Use → for cause/effect or steps.
- mnemonic: one short acronym or image hook, max 12 words.
- example: one line, max 12 words, a concrete company or real-world case.
- cheat: 1-3 bullets, max 10 words each, the minimum to write on the exam.
Explain the red term as it is meant on this slide, using the slide text as context. No markdown other than **bold**.`;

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
