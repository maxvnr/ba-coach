"""Course metadata added at build time:

- stable semantic ids (wooclap-q04, molnar-ch3-01, l03-confusion-matrix-02, ...),
  frozen in scripts/id_map.json so regenerating never shifts them
- conceptGroup (sibling burying, concept confusion matrix), discrimination cluster
- a concept per answer option (which concept a distractor stands for)
- names of inline SVG visuals from src/components/Visuals.jsx
"""
import json
import re
import unicodedata
from pathlib import Path

MAP_FILE = Path(__file__).parent / "id_map.json"

# Letters in these explanations name Petri-net transitions or α-sets, not answer options.
NO_LETTER_REMAP = {"N56", "N57", "N61", "N68", "N69"}

CLUSTERS = {
    "missing": "MCAR / MAR / MNAR + imputatie",
    "metrics": "Precision / Recall / Acc / F1 / MRR",
    "dimred": "PCA / LDA / t-SNE / UMAP / NMF",
    "xai": "LIME / SHAP / MDI / Grad-CAM",
    "pm": "Fitness / Precision / Gen / Simplicity + PM",
}
CLUSTER_BY_TOPIC = {
    "Missing data": "missing", "Imputatie": "missing",
    "Confusion matrix": "metrics", "Confusion matrix (oriëntatie)": "metrics", "Ranking-evaluatie": "metrics", "Evaluatie regressie": "metrics",
    "Dimensiereductie": "dimred", "Feature selection": "dimred",
    "XAI": "xai",
    "Process discovery kwaliteit": "pm", "Kwaliteit van procesmodellen": "pm", "Process mining": "pm",
    "Play-In / Play-Out / Replay": "pm", "Noise & incompleteness": "pm",
}
CLUSTER_BY_ID = {"N22": "metrics", "W13": "missing"}

# ordered: the first match wins (specific before general)
CONCEPTS = [
    ("MNAR", r"\bMNAR\b|not at random"), ("MCAR", r"\bMCAR\b|completely at random"), ("MAR", r"\bMAR\b"),
    ("CCA", r"complete case|listwise"), ("MIV", r"missing indicator|\bMIV\b"), ("Regressie-imputatie", r"regression imput"),
    ("Mean-imputatie", r"by the mean|mean imput|replac\w* missing values by"),
    ("F1", r"\bF1\b"), ("MRR", r"\bMRR\b|reciprocal"), ("success@n", r"success@"), ("accuracy@1", r"accuracy@1"),
    ("Fitness", r"\bfitness\b"), ("Generalization", r"generali[sz]ation"), ("Simplicity", r"\bsimplicity\b"),
    ("Play-In", r"play-in"), ("Play-Out", r"play-out"), ("Replay", r"\breplay"),
    ("Discovery", r"\bdiscovery\b"), ("Conformance", r"conformance"), ("Enhancement", r"enhancement"),
    ("Precision", r"\bprecision\b"), ("Recall", r"\brecall\b"), ("Accuracy", r"\baccuracy\b"),
    ("t-SNE", r"t-SNE"), ("UMAP", r"UMAP"), ("NMF", r"\bNMF\b|non-negative matrix"), ("LDA", r"\bLDA\b|linear discriminant"),
    ("PCA", r"\bPCA\b|principal component"), ("Autoencoder", r"autoencoder"), ("Feature selection", r"mutual information|chi-square|chi²"),
    ("LIME", r"\bLIME\b"), ("SHAP", r"\bSHAP\b|shapley"), ("MDI / feature importance", r"feature importance"), ("Grad-CAM", r"grad-cam"),
    ("kNN", r"\bkNN\b|nearest neighbo"), ("SVM", r"\bSVM\b|support vector|kernel trick"), ("Decision tree", r"decision tree|C4\.5"),
    ("Random Forest", r"random forest"), ("Naïve Bayes", r"bayes"), ("Neural network", r"neural|\bANN\b"),
    ("Multi-label", r"multi-label"), ("Multi-class", r"multi-class"), ("Binary classification", r"binary class"),
    ("Clustering", r"cluster"), ("Standardization", r"standardi[sz]"), ("Scaling", r"\bscaling\b|min-max"),
    ("Semi-supervised", r"semi-supervised"), ("Active learning", r"active learning"), ("Reinforcement learning", r"reinforcement"),
    ("Unsupervised", r"unsupervised"), ("Supervised", r"\bsupervised"),
    ("Overfitting", r"overfit"), ("Underfitting", r"underfit"), ("Data leakage", r"leakage"), ("Class imbalance", r"imbalance"),
    ("AND (parallel)", r"AND-split|AND-join|parallel"), ("XOR (choice)", r"XOR|exclusive|\bchoice\b"), ("Mutual exclusion", r"mutual exclusion"),
    ("Iteration", r"iteration|\bloop\b"), ("Safe", r"\bsafe\b"), ("Deadlock-free", r"deadlock"), ("Live", r"\blive\b"), ("Sound", r"\bsound\b"),
    ("Transparency", r"transparen"), ("Fairness", r"fairness"), ("Confidentiality", r"confidential"),
    ("Simpson's paradox", r"simpson"), ("Anscombe's quartet", r"anscombe"), ("Rashomon effect", r"rashomon"), ("Clever Hans", r"clever hans"),
    ("Data leakage", r"data leakage"), ("Confusion of the inverse", r"confusion of the inverse"),
]

VISUALS = {
    "N02": ["icons-2d"], "N03": ["pie-3d", "choropleth-bias"], "N04": ["simpson"], "N05": ["boxplot-violin"],
    "V01": ["boxplot-violin"], "V02": ["bubbles"], "V03": ["dual-axis"],
    "N54": ["net-sequence", "net-iteration"], "N56": ["net-and"], "N57": ["net-xor", "bpmn-gateways"],
    "N63": ["net-mutex"], "N64": ["bpmn-gateways"], "N118": ["bpmn-gateways"], "N119": ["bpmn-markers"],
    "N70": ["flower-model"], "W30": ["flower-model"], "W50": ["bpmn-gateways"],
}

# Questions that were filed as Wooclap but are not in the official Wooclap quiz (checked against a screen
# recording on 2026-12-16). They stay as extra practice under a new id; progress under the old id carries over.
EXTRA_IDS = {
    "W18": "extra-xai-shap-01", "W20": "extra-visualisatie-valkuilen-01", "W23": "extra-regressie-01",
    "W25": "extra-onderzoeksparadigmas-01", "W27": "extra-dendrogram-01", "W29": "extra-petri-nets-01",
    "W31": "extra-process-mining-01", "W32": "extra-conformance-checking-01", "W33": "extra-ml-paradigmas-01",
    "W34": "extra-cross-validation-01", "W35": "extra-overfitting-01", "W36": "extra-dimensiereductie-01",
    "W37": "extra-data-leakage-01",
}
RENAMED = {f"wooclap-q{int(k[1:]):02d}": v for k, v in EXTRA_IDS.items()}


def slug(s):
    s = unicodedata.normalize("NFKD", s.replace("α", "alpha").replace("'", "").replace("’", "")).encode("ascii", "ignore").decode()
    return re.sub(r"[^a-z0-9]+", "-", s.lower()).strip("-")


def semantic_ids(questions):
    """Return {authoring id: semantic id}; new ids are appended to id_map.json, existing ones never change."""
    frozen = json.loads(MAP_FILE.read_text(encoding="utf-8")) if MAP_FILE.exists() else {}
    frozen.update(EXTRA_IDS)
    used = set(frozen.values()) | set(RENAMED)  # an old id is never handed out again
    for q in questions:
        aid = q["id"]
        if aid in frozen:
            continue
        if aid.startswith("W"):
            base = f"wooclap-q{int(aid[1:]):02d}"
        elif aid.startswith("M"):
            base = f"molnar-ch3-{int(aid[1:]):02d}"
        elif aid.startswith("V"):
            base = f"datatoviz-{int(aid[1:]):02d}"
        elif aid.startswith("S"):
            base = f"l04-sklearn-cm-{int(aid[1:]):02d}"
        else:
            m = re.search(r"\bL0(\d)", q["ref"])
            prefix = f"l0{m.group(1)}-" if m and q["module"] != "Papers" else ""
            stem = prefix + slug(q["topic"])
            k = 1
            while f"{stem}-{k:02d}" in used:
                k += 1
            base = f"{stem}-{k:02d}"
        assert base not in used, f"id collision {base}"
        frozen[aid] = base
        used.add(base)
    MAP_FILE.write_text(json.dumps(frozen, indent=1, ensure_ascii=False), encoding="utf-8")
    return frozen


def concept_of(text, module):
    for name, pat in CONCEPTS:
        if re.search(pat, text, re.I):
            if name == "Precision" and module == "L06-L07":
                return "Precision (process model)"
            return name
    return None


def annotate(questions):
    """Add meta fields in place and switch to semantic ids. Returns the legacy → semantic id map."""
    ids = semantic_ids(questions)
    for q in questions:
        aid = q["id"]
        q["legacy_id"] = aid
        q["id"] = ids[aid]
        q["conceptGroup"] = slug(q["topic"])
        q["cluster"] = CLUSTER_BY_ID.get(aid) or CLUSTER_BY_TOPIC.get(q["topic"])
        q["visuals"] = VISUALS.get(aid, [])
        q["remap_letters"] = aid not in NO_LETTER_REMAP
        for o in q["options"]:
            o["concept"] = concept_of(o["text"], q["module"])
        correct_concepts = {o["concept"] for o in q["options"] if o["id"] in q["correct"] and o["concept"]}
        q["targetConcept"] = next(iter(correct_concepts)) if len(correct_concepts) == 1 else q["topic"]
    return {aid: ids[aid] for aid in ids}
