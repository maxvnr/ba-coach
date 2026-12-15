// Builds a printable cheat sheet (HTML) from data/study_data.json: the 20 questions plus the red terms.
// Render to PDF with: msedge --headless --print-to-pdf=... cheatsheet.html
import fs from "node:fs";

const data = JSON.parse(fs.readFileSync(new URL("../data/study_data.json", import.meta.url), "utf8"));
const RED_NOISE = /^(https?:|www\.)|^(big data )?video$|^summary$|^master thesis|^output$/i;

const esc = (s) => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
const md = (s) => esc(s).replace(/\*\*(.+?)\*\*/g, "<b>$1</b>");
const redOf = (q) => [...new Set(q.red_slide_text.flatMap((r) => r.red.filter((t) => !RED_NOISE.test(t))))];
const chips = (terms) => terms.map((t) => `<span class="chip">${esc(t)}</span>`).join(" ");

const questions = data.questions.map((q) => {
  const c = q.card || {};
  const red = redOf(q);
  return `<section class="q">
    <h2><span class="n">${q.number}</span>${esc(q.question)}</h2>
    <p class="sum">${md(c.summary || "")}</p>
    <ul class="pts">${(c.points || []).map((p) => `<li>${md(p)}</li>`).join("")}</ul>
    ${c.example ? `<p class="ex"><b>Example:</b> ${md(c.example)}</p>` : ""}
    ${c.mnemonic ? `<p class="mn"><b>Remember:</b> ${md(c.mnemonic)}</p>` : ""}
    ${red.length ? `<p class="red"><b>Red terms</b> ${chips(red)}</p>` : ""}
    <p class="src">Slides ${esc(q.source)}</p>
  </section>`;
}).join("\n");

const quick = data.questions.map((q) => { const red = redOf(q); return `<div class="qk"><b>${q.number}. ${esc(q.question)}</b><ul>${(q.card?.cheat || []).map((l) => `<li>${md(l)}</li>`).join("")}</ul>${red.length ? `<div class="qred">${chips(red)}</div>` : ""}</div>`; }).join("\n");

const bonus = data.bonus.map((b) => {
  const c = b.card || {};
  return `<section class="q bonus">
    <h3>${chips(b.terms)} <span class="src">${esc(b.deck_label)} slide ${b.slide}</span></h3>
    <p class="sum">${md(c.summary || "")}</p>
    <ul class="pts">${(c.cheat || []).map((p) => `<li>${md(p)}</li>`).join("")}</ul>
  </section>`;
}).join("\n");

const html = `<!DOCTYPE html><html lang="en"><head><meta charset="utf-8"><title>TOM cheat sheet</title>
<style>
@page { size: A4; margin: 14mm 14mm 14mm 14mm; }
* { box-sizing: border-box; }
body { font-family: "Segoe UI", Inter, Arial, sans-serif; font-size: 10.5pt; line-height: 1.42; color: #1d1d1f; margin: 0; }
h1 { font-size: 20pt; margin: 0 0 2mm; letter-spacing: -0.02em; }
.lead { color: #555; margin: 0 0 6mm; }
h2.part { font-size: 14pt; margin: 8mm 0 3mm; padding-bottom: 1.5mm; border-bottom: 2px solid #1d1d1f; break-after: avoid; }
.q { padding: 3mm 0 3.5mm; border-bottom: 1px solid #e3e3e6; }
.q h2 { break-after: avoid; font-size: 12pt; margin: 0 0 1.5mm; display: flex; gap: 2.5mm; align-items: baseline; }
.n { flex: none; display: inline-block; min-width: 7mm; height: 7mm; line-height: 7mm; text-align: center; border-radius: 2mm; background: #0071e3; color: #fff; font-size: 10pt; }
.q h3 { font-size: 11pt; margin: 0 0 1.5mm; }
.sum { margin: 0 0 1.5mm; color: #333; }
.pts { margin: 0 0 1.5mm; padding-left: 5mm; }
.pts li { margin: 0.6mm 0; break-inside: avoid; }
.ex, .red, .sum { break-inside: avoid; }
.ex { margin: 1mm 0; padding: 1.5mm 2.5mm; background: #f4f4f6; border-radius: 1.5mm; }
.mn { margin: 1mm 0; color: #0b5cad; }
.red { margin: 1.5mm 0 0; line-height: 1.9; }
.chip { display: inline-block; padding: 0 2mm; border-radius: 3mm; background: #fde8e7; color: #b3261e; font-weight: 600; font-size: 9.5pt; line-height: 1.6; }
.src { color: #888; font-size: 8.5pt; margin: 1mm 0 0; font-weight: 400; }
.quick { columns: 2; column-gap: 7mm; font-size: 9pt; line-height: 1.35; }
.qk { break-inside: avoid; margin-bottom: 2.5mm; }
.qred { margin: 0.8mm 0 0 4mm; line-height: 1.75; }
.qred .chip { font-size: 8pt; }
.qk ul { margin: 0.5mm 0 0; padding-left: 4mm; }
.pb { break-before: page; }
</style></head><body>
<h1>TOM cheat sheet</h1>
<p class="lead">Page 1–2: one-minute recap per question. Then the full cards, then the red terms that are not in the 20 questions. <span class="chip">Red</span> = red on the slides, so the lecturer thinks it matters.</p>
<h2 class="part">Quick recap · all 20</h2>
<div class="quick">${quick}</div>
<h2 class="part">The 20 questions</h2>
${questions}
<h2 class="part pb">Red terms bonus · not in the 20 questions</h2>
${bonus}
</body></html>`;

const out = new URL("../cheatsheet.html", import.meta.url);
fs.writeFileSync(out, html);
console.log("wrote", out.pathname);
