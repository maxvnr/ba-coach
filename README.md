# BA Coach

Static study app for the online multiple-choice exam in Business Analytics (Leiden): 194 questions (the 37 official Wooclap questions, checked against the live Wooclap quiz, plus 157 from the slides L01–L07, Molnar ch. 3, Data-to-Viz, the two papers and 13 extra practice questions), and 8 generators for endless calculation practice. No backend, no API keys. Courses load from `public/courses/*.json`; progress and an append-only review log (revlog) live in IndexedDB, with a localStorage fallback and a one-time automatic migration of older progress.

## Starting

```powershell
npm install
npm run dev
```

Then open http://localhost:5173. Progress is saved per address, so always use the same URL.

## What's in it

- **Leren**: FSRS-6 projection of your recall at the exam, ARTS priority (wrong → back after ≥ 5 questions), sleep-spaced relearning (first solid correct: min(10 h, max(2.5 h, 0.30·Δt)), at the latest 08:00; correct again after the pause → exam-ready, maintenance check at 0.45·Δt), anti-starvation gate before Wednesday 22:30, sibling burying, and interleaved rounds, micro-blocks or a fixed order.
- **Answering**: options shuffled per attempt (All/None of the above stays last); Certainty-Based Marking Gok/Redelijk/Zeker (Z/X/C, +1/0, +2/−2, +3/−6); response time; lucky or slow answers count as fragile; "Zeker" + wrong is flagged as a misconception (back after 5 questions and after sleep); leeches (≥ 3 lapses or ≥ 2 confident errors) get a badge, a filter and a contrast box. "Verberg opties eerst" for reviews (Space), "Geen idee" (0), 5 discrimination drills, a Flowtime break tip.
- **Feedback**: per-option feedback, explanation, worked steps, a simple example, a confusion-matrix cell highlighter and inline SVG figures.
- **Proeftentamen**: timed, with Ans formula (a = 2.0) or All-or-Nothing for multi-select and both Leiden grades (knowledge threshold and cesuur 55%).
- **Oneindig oefenen**: 8 generators (confusion matrix in both orientations, kappa, ranking, TF-IDF, scaling, neural net, Utts, α-algorithm).
- **Petri-sim**: click enabled transitions to fire them; shows the marking, the steps and whether the net is safe, deadlock-free, live, a WF-net and sound.
- **Analyse**: expected Leiden grade on Thursday 12:00, calibration per certainty level with Brier score and Murphy decomposition plus an overconfidence alert, the concept confusion matrix and the risk list.
- **Formules**: all formulas, plus "Mijn zwakke punten (printbaar A4)".
- **Settings**: course, exam time, Export/Import JSON backup.

Keyboard: `1`–`6` options · `Z`/`X`/`C` certainty · `Space` show options / submit · `Enter` next · `0` no idea · `S` scratchpad + calculator.

## Regenerating the data

```powershell
python extract_sources.py
```

Pulls the text out of all PDFs and PPTX files in `ba_brightspace/` and writes it to `tmp_extracted/`.

```powershell
npm run questions
```

Runs `scripts/build_questions.py` (questions, explanations, figures), then `verify_math.py` and `audit_coverage.py`. The build script writes `data/ba_questions.json` and the readable overview `data/ba_alle_vragen.md`. The per-option feedback and simple examples live in `scripts/enrichment.py`; the questions from the coverage round live in `scripts/coverage_questions.py`.

`verify_math.py` independently recalculates every calculation question: confusion matrix, Cohen's kappa, MRR/success@n, TF-IDF, neuron/ReLU/softmax/XOR, SAX, Petri net reachability and properties, and the α-algorithm footprint and places. It also checks that the true options are exactly the marked answers. It also validates the structure: unique ids, one answer for single/calc, option feedback for every option.

`npm test` runs `verify_math.py`, the scheduler tests, the analytics tests and `verify_generators.mjs` (300 random tasks per generator, recomputed independently).

`audit_coverage.py` (`npm run audit`) checks that every learning goal from the "After this lecture..." slides and every specific slide topic is covered by at least one question. It also prints a per-lecture summary. The goal → question mapping lives in `GOALS` in `scripts/coverage_questions.py`.
