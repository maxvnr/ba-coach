import "dotenv/config";
import express from "express";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { GoogleGenAI, Type } from "@google/genai";
import { fallbackGrade } from "./fallback.js";

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const PORT = Number(process.env.API_PORT || 3001);
// gemini-2.5-flash is closed to new API users; 3.5-flash is its successor. Override with GEMINI_MODEL in .env.
const MODEL = process.env.GEMINI_MODEL?.trim() || "gemini-3.5-flash";
const apiKey = process.env.GEMINI_API_KEY?.trim();
const ai = apiKey ? new GoogleGenAI({ apiKey }) : null;

const app = express();
app.use(express.json({ limit: "1mb" }));

app.get("/api/status", (_req, res) => {
  res.json({ gemini: Boolean(ai), model: MODEL });
});

app.get("/api/data", (_req, res) => {
  const file = path.join(ROOT, "data", "study_data.json");
  if (!fs.existsSync(file)) return res.status(500).json({ error: "Run first: python extract_data.py" });
  res.type("json").send(fs.readFileSync(file, "utf-8"));
});

const gradeSchema = {
  type: Type.OBJECT,
  properties: {
    score: { type: Type.NUMBER },
    feedback: { type: Type.STRING },
    ten_bullets: { type: Type.ARRAY, items: { type: Type.STRING } },
    mnemonic: { type: Type.STRING },
    could_add_red: { type: Type.ARRAY, items: { type: Type.STRING } },
  },
  required: ["score", "feedback", "ten_bullets", "mnemonic", "could_add_red"],
  propertyOrdering: ["score", "feedback", "ten_bullets", "mnemonic", "could_add_red"],
};

const GRADE_SYSTEM = `You are a fair, encouraging examiner for Technology and Operations Management (TOM, Leiden University, Prof. Pickl).
The lecturer grades on:
1. Understanding of the concept. A simple, clear explanation in the student's own words is fine.
2. The RED TEXT on the slides is the official exam material.
The reference card and useful terms were written by the student, NOT the lecturer: background only, never a checklist.

Scoring (0-10, one decimal allowed):
- 8-10: core concept correct and clear, and every part of the question answered (any good example of their own counts). 9-10 when it also names the relevant red terms.
- 6-7.9: core right, but a part is missing or vague.
- 3-5.9: partly right, core unclear or real mistakes.
- 0-2.9: wrong, off-topic, empty or nonsense.
Never ask for a specific company. Ignore red terms that are noise or about another topic (VIDEO, SUMMARY, links, titles). Never take points off for a missing useful term.

Write clear and compact, never telegram style: simple English, full normal sentences.
- feedback: 1-2 short, normal sentences: what was good, and what was missing.
- ten_bullets: 3-4 bullets. Each is ONE full, simple English sentence of 10-18 words. Together they are the answer that scores a 10, which the student can write down word for word tomorrow. Bold the red terms with **...**. Keep the student's own example if it was good.
- mnemonic: only if a natural, easy memory hook exists (like an acronym of the parts). Otherwise an empty string. Never forced.
- could_add_red: red terms of THIS question the student did not mention, in the red term's wording. Empty if none.`;

app.post("/api/grade", async (req, res) => {
  const { question, card = null, model_answer, keywords = [], red_text = [], answer = "" } = req.body || {};
  if (!question) return res.status(400).json({ error: "question is missing" });
  const fb = () => fallbackGrade({ card, model_answer, keywords, red_text, answer });
  if (!answer.trim()) return res.json({ ...fb(), source: "empty" });
  if (!ai) return res.json({ ...fb(), source: "fallback" });

  const prompt = `QUESTION (from the lecturer): ${question}

RED TEXT FROM THE SLIDES (official exam material; only the terms relevant to this question count):
${red_text.length ? red_text.map((r) => `- ${r}`).join("\n") : "(none)"}

REFERENCE CARD (self-generated, background only):
${card ? [card.summary, ...card.points].map((x) => `- ${x}`).join("\n") : model_answer}

USEFUL TERMS (self-generated, NOT a checklist):
${keywords.join(" · ")}

STUDENT ANSWER:
"""${answer}"""`;

  try {
    const r = await ai.models.generateContent({
      model: MODEL,
      contents: prompt,
      config: {
        systemInstruction: GRADE_SYSTEM,
        responseMimeType: "application/json",
        responseSchema: gradeSchema,
        temperature: 0.2,
        thinkingConfig: { thinkingBudget: 0 },
      },
    });
    const out = JSON.parse(r.text);
    out.ten_bullets = (out.ten_bullets || []).slice(0, 4);
    out.score = Math.max(0, Math.min(10, Math.round(Number(out.score) * 10) / 10));
    res.json({ ...out, source: "gemini" });
  } catch (err) {
    console.error("[grade]", err.message);
    res.json({ ...fb(), source: "fallback", error: err.message });
  }
});

const EXPLAIN_SYSTEM = `You are a study coach for Technology and Operations Management (TOM). The student has the exam tomorrow and may see this topic for the first time.
Be clear and understandable, but compact. Simple English, full normal sentences, never telegram style. Use this shape:
**Example:** 1-2 sentences with a concrete real-world case (e.g. Amazon, Netflix vs Blockbuster, Tesla, e-scooters, Uber).
- 3 or 4 bullets (never 5 or more), each "**Term:** one full, clear sentence of 10-18 words"
Usually stop there. Only add a last line "**Remember:** ..." when the first letters of the points form a real acronym (like I-S-A-E-P). No invented stories or slogans.
No intro, no closing remarks, no long paragraphs. Follow-up questions get the same shape.`;

/** Keep at most `max` bullet lines, whatever the model returned. */
function limitBullets(text, max) {
  let n = 0;
  return text.split("\n").filter((line) => !/^\s*[-*•]\s/.test(line) || ++n <= max).join("\n");
}

app.post("/api/explain", async (req, res) => {
  const { question, card = null, model_answer, keywords = [], message, history = [] } = req.body || {};
  if (!ai) {
    return res.json({
      text: card
        ? `**Example:** ${card.example}\n\n${card.points.map((p) => `- ${p}`).join("\n")}${card.mnemonic ? `\n\n**Remember:** ${card.mnemonic}` : ""}`
        : `- ${keywords.slice(0, 4).join("\n- ")}`,
      source: "fallback",
    });
  }
  const context = `Context: the exam question is "${question}".\nCard:\n${card ? [card.summary, ...card.points].join("\n") : model_answer}\nUseful terms: ${keywords.join(" · ")}`;
  const contents = [
    { role: "user", parts: [{ text: context }] },
    { role: "model", parts: [{ text: "Got it, I will help you with this question." }] },
    ...history.slice(-10).map((m) => ({ role: m.role === "user" ? "user" : "model", parts: [{ text: m.text }] })),
    { role: "user", parts: [{ text: message || "Explain this more simply, with a concrete real-world example." }] },
  ];
  try {
    const r = await ai.models.generateContent({
      model: MODEL,
      contents,
      config: { systemInstruction: EXPLAIN_SYSTEM, temperature: 0.5, maxOutputTokens: 500, thinkingConfig: { thinkingBudget: 0 } },
    });
    res.json({ text: limitBullets(r.text, 4), source: "gemini" });
  } catch (err) {
    console.error("[explain]", err.message);
    res.status(502).json({ error: err.message });
  }
});

// Serve the built frontend when it exists (npm start).
const dist = path.join(ROOT, "dist");
if (fs.existsSync(dist)) {
  app.use(express.static(dist));
  app.get(/^\/(?!api).*/, (_req, res) => res.sendFile(path.join(dist, "index.html")));
}

app.listen(PORT, () => {
  console.log(`TOM Coach API on http://localhost:${PORT}  (Gemini: ${ai ? `on, ${MODEL}` : "OFF, offline grader active"})`);
});
