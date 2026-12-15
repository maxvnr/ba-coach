# BA Coach

Static study app for the online multiple-choice exam in Business Analytics (Leiden). 120 questions: the 37 official Wooclap questions plus 83 new questions from the slides (L01–L07) and the two papers. No backend, no API keys: the frontend imports `data/ba_questions.json` and keeps progress in `localStorage`.

## Starting

```powershell
npm install
npm run dev
```

Then open http://localhost:5173. Progress is saved per address, so always use the same URL.

## What's in it

- **Learn**: one question at a time, filterable by module (Wooclap 37, L01–L02, L03, L04, L05, L06–L07 Process Mining, Papers, all calculation questions). Single choice (radio), multi-select (checkboxes with a "Meerdere antwoorden mogelijk" badge) and calculation questions (formula hint and scratchpad).
- **Instant feedback**: green/red per option with a sentence on why it is right or a trap, the general explanation, the worked solution for calculation questions, and a "Leg simpeler uit (voorbeeld)" toggle.
- **Learning path**: wrong comes back after 2 questions. A multi-select question that is only partly right counts as weak. Exam-ready means two correct answers in a row.
- **Mock exam**: 20, 40 or 60 mixed questions on a timer, with feedback only after you hand in, plus a grade and a score per module.
- **Formulas**: all formulas and the most common traps on one page (printable).

Keyboard: `1`–`6` to pick an option, `Enter` to submit / go to the next question, `N` for the next question.

## Regenerating the data

```powershell
python extract_sources.py
```

Pulls the text out of all PDFs and PPTX files in `ba_brightspace/` and writes it to `tmp_extracted/`.

```powershell
npm run questions
```

Runs `scripts/build_questions.py` (questions, explanations, figures) and then `verify_math.py`. The build script writes `data/ba_questions.json` and the readable overview `data/ba_alle_vragen.md`. The per-option feedback and simple examples live in `scripts/enrichment.py`.

`verify_math.py` independently recalculates every calculation question: confusion matrix, Cohen's kappa, MRR/success@n, TF-IDF, neuron/ReLU/softmax/XOR, SAX, Petri net reachability and properties, and the α-algorithm footprint and places. It also checks that the true options are exactly the marked answers. It also validates the structure: unique ids, one answer for single/calc, option feedback for every option.
