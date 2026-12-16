"""Coverage audit: every learning goal from the 'After this lecture...' slides and every
specific slide topic must be covered by at least one question in public/courses/business-analytics.json.

The mapping goal -> question ids lives in scripts/coverage_questions.py (GOALS) and
below (TOPICS). The script checks that every id exists and that the question text
actually mentions a keyword of the topic, then prints a summary per lecture.

    python audit_coverage.py       exit code 0 = everything covered
"""
import json
import re
import sys
from collections import Counter
from pathlib import Path

ROOT = Path(__file__).resolve().parent
sys.path.insert(0, str(ROOT / "scripts"))
from coverage_questions import GOALS  # noqa: E402

# Specific slide topics requested in the audit: (lecture, topic, keyword regex, question ids)
TOPICS = [
    ("L01", "6 steps of data science", r"task definition", ["N84"]),
    ("L01", "7 data challenges", r"challenge", ["N85"]),
    ("L01", "Task definition incl. YoungCapital ranking per group", r"YoungCapital", ["N86"]),
    ("L01", "Semi-structured data (JSON/XML/CSV/NoSQL)", r"semi-structured", ["N87"]),
    ("L01", "Logistic regression: cross-entropy, gradient descent, sigmoid, boundary 0.5", r"logistic|cross-entropy", ["N88", "N13"]),
    ("L01", "DIKW pyramid", r"DIKW", ["N89"]),
    ("L01", "Dashboards & codeless reporting", r"codeless|dashboard", ["N90"]),
    ("L02", "7 model families (Naïve Bayes, C4.5, ...)", r"Naïve Bayes|C4\.5", ["N91"]),
    ("L02", "Accessibility & colour blindness (viridis, no red+green)", r"accessib|colour blind", ["N92", "N03"]),
    ("L02", "Connected scatter only with interpolation", r"connected scatter", ["N93"]),
    ("L02", "Radar charts & circular barplots", r"radar|circular bar", ["N93"]),
    ("L02", "Voronoi tessellation (1NN vs kNN)", r"Voronoi", ["N94"]),
    ("L02", "Single-neuron AND/OR", r"logical function|AND", ["N95"]),
    ("L03", "MSE vs RMSE", r"MSE", ["N96"]),
    ("L04", "Variance Ratio Criterion", r"Variance Ratio", ["N97"]),
    ("L04", "Leave-one-out CV", r"leave-one-out|LOOCV", ["N98", "N32"]),
    ("L04", "Transfer learning & CASH", r"CASH|transfer learning", ["N99"]),
    ("L03", "Kappa at κ = 0 and κ < 0, role of Pr(e)", r"κ|kappa", ["N100", "N101", "N27"]),
    ("L04", "4 XAI use cases", r"use cases", ["N102"]),
    ("L04", "Trustworthiness pillars", r"trustworth", ["N103"]),
    ("L04", "Reporting guidelines", r"reporting", ["N104"]),
    ("L05", "Feature selection: mutual information, chi², long tail (Zipf)", r"long tail|mutual information|chi", ["N105", "N51"]),
    ("L05", "NMF", r"NMF", ["N106", "N51"]),
    ("L05", "UMAP vs t-SNE (scalability)", r"UMAP", ["N106", "N50"]),
    ("L05", "Classifiers for sparse high-dimensional text (linear SVM, RF)", r"sparse", ["N107"]),
    ("L05", "CNN pooling & low/mid/high-level features", r"pooling|low-level", ["N43", "N108"]),
    ("L05", "LSTM gates", r"LSTM", ["N109", "N48"]),
    ("L06", "Service vs production process", r"service process", ["N110"]),
    ("L06", "BPM lifecycle", r"lifecycle", ["N111"]),
    ("L06", "8 process model goals incl. PAIS", r"PAIS", ["N112"]),
    ("L06", "Paper tigers", r"paper tigers", ["N113"]),
    ("L06", "Finite automaton", r"finite automaton", ["N114"]),
    ("L06", "Home state vs dead state", r"home marking|dead state", ["N115"]),
    ("L06", "Petri net variants (multiple arcs, coloured, inhibitor → Turing complete, timed, prioritised)", r"inhibitor|multiple arcs", ["N116", "N117"]),
    ("L07", "BPMN OR-gateway", r"diamond with a circle", ["N118"]),
    ("L07", "BPMN sub-process, multiple instances, loops, dotted data arcs", r"sub-process|multiple instances", ["N119"]),
    ("L07", "4 event log extraction challenges", r"extracting event logs", ["N120"]),
    ("L07", "α-algorithm limits: duplicate labels (a,a) and silent τ", r"WF-net with unique labels", ["N121"]),
    ("L07", "Why process mining is difficult", r"difficult", ["N122"]),
    ("L07", "Models N1–N4 trade-off", r"N₄|N₂", ["N123", "N124"]),
    ("L04", "Molnar: 3 goals (improve/justify/discover)", r"three goals", ["M01"]),
    ("L04", "Molnar: Clever Hans & performance paradox", r"Clever Hans|asthma", ["M02", "M03"]),
    ("L04", "Molnar: Tomsett stakeholder roles & recourse", r"Tomsett", ["M04"]),
    ("L04", "Molnar: Miller's properties of good explanations", r"Miller", ["M05"]),
    ("L04", "Molnar: fidelity, stability, consistency, Rashomon", r"Rashomon", ["M06"]),
    ("L02", "Data-to-Viz: boxplot hides bimodality & n", r"boxplot", ["V01"]),
    ("L02", "Data-to-Viz: bubbles by area, not radius", r"bubble", ["V02"]),
    ("L02", "Data-to-Viz: dual axes, error bars, spaghetti, radar", r"Dual y-axes", ["V03"]),
    ("L02", "Data-to-Viz: log scale for percentage change", r"logarithmic", ["V04"]),
    ("L04", "Transposed confusion matrix (sklearn orientation)", r"scikit-learn|sklearn", ["S02", "S03", "S04"]),
    ("Papers", "Utts: multiple comparisons", r"20 different health outcomes", ["N125"]),
    ("Papers", "J&M: sample vs computational complexity", r"sample complexity", ["N126"]),
    ("Papers", "J&M: topic models", r"topic models", ["N127"]),
    ("Papers", "J&M: lifelong & mixed-initiative learning", r"lifelong", ["N128"]),
]

LECTURES = ["L01", "L02", "L03", "L04", "L05", "L06", "L07"]


def main():
    data = json.loads((ROOT / "public" / "courses" / "business-analytics.json").read_text(encoding="utf-8"))
    by_id = {q["legacy_id"]: q for q in data["questions"]}  # GOALS/TOPICS use the authoring ids
    problems = []

    print("=" * 78)
    print("LEARNING GOALS ('After this lecture...' slides)")
    print("=" * 78)
    current = None
    for lec, goal, ids in GOALS:
        if lec != current:
            current = lec
            print(f"\n{lec}")
        missing = [i for i in ids if i not in by_id]
        ok = ids and not missing
        if not ok:
            problems.append(f"{lec} goal '{goal}': no valid question ({missing or 'none listed'})")
        print(f"  {'✓' if ok else '✗'} {goal}  [{', '.join(ids)}]")

    print("\n" + "=" * 78)
    print("SPECIFIC SLIDE TOPICS (audit request)")
    print("=" * 78)
    for lec, topic, pattern, ids in TOPICS:
        hits = [i for i in ids if i in by_id and re.search(pattern, json.dumps(by_id[i], ensure_ascii=False), re.I)]
        ok = bool(hits)
        if not ok:
            problems.append(f"{lec} topic '{topic}': listed questions {ids} do not mention /{pattern}/")
        print(f"  {'✓' if ok else '✗'} {lec:<6} {topic}  [{', '.join(hits or ids)}]")

    print("\n" + "=" * 78)
    print("QUESTIONS PER MODULE")
    print("=" * 78)
    qs = data["questions"]
    per_lecture = Counter(q["lecture"] for q in qs)
    types = lambda sel: Counter(q["type"] for q in sel)
    for lec in LECTURES:
        sel = [q for q in qs if q["lecture"] == lec]
        goals = [g for g in GOALS if g[0] == lec]
        t = types(sel)
        print(f"  {lec:<8} {len(sel):>3} questions  (single {t['single']:>2}, multi {t['multi']:>2}, calc {t['calc']:>2})"
              f"  ·  {len(goals)} learning goals covered")
    woo = [q for q in qs if q["source"] == "Wooclap"]
    pap = [q for q in qs if q["module"] == "Papers"]
    print(f"  {'Wooclap':<8} {len(woo):>3} questions  (official practice exam, also counted in their lecture above)")
    print(f"  {'Papers':<8} {len(pap):>3} questions  ·  {len([g for g in GOALS if g[0] == 'Papers'])} learning goals covered")
    print(f"  {'TOTAL':<8} {len(qs):>3} questions, {sum(bool(q.get('check')) for q in qs)} verified calculations")
    other = [l for l in per_lecture if l not in LECTURES + ["Papers"]]
    if other:
        problems.append(f"questions without a lecture tag: {other}")

    print()
    if problems:
        print(f"{len(problems)} GAP(S):")
        for p in problems:
            print("  -", p)
        sys.exit(1)
    print(f"All {len(GOALS)} learning goals and {len(TOPICS)} slide topics are covered by at least one question.")


if __name__ == "__main__":
    main()
