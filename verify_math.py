"""Independently recomputes every calculation question in public/courses/ba-course.json.

For each question with a `check` block, the calculation is done here in Python and
compared to the options: the options that come out true must be exactly the options
marked correct. Options carry either a `val` (the computed result they claim) or a
`claim` (a statement that is evaluated, e.g. "b || c" or "the net is safe").

Also validates the file itself: unique ids, valid answer letters, single/calc have one
answer, every module present, 100+ questions, and complete feedback fields.

    python verify_math.py          exit code 0 = everything correct
"""
import json
import math
import re
import sys
from collections import Counter, deque
from itertools import combinations
from pathlib import Path

FILE = Path(__file__).resolve().parent / "public" / "courses" / "ba-course.json"


# ---------------------------------------------------------------- classification metrics
def metric_from_counts(tp, fp, fn, tn, m):
    if m == "precision":
        return tp / (tp + fp)
    if m == "recall":
        return tp / (tp + fn)
    if m == "f1":
        p, r = tp / (tp + fp), tp / (tp + fn)
        return 2 * p * r / (p + r)
    if m == "accuracy":
        return (tp + tn) / (tp + fp + fn + tn)
    raise ValueError(m)


def confusion(c):
    """Default: rows = assigned/predicted, columns = truth/actual (L03, Wooclap, L04 2x2 slide).
    orientation 'rows_actual' = scikit-learn (rows = true label, columns = predicted): transposed first."""
    M, k = c["matrix"], c["cls"]
    if c.get("orientation") == "rows_actual":
        M = [list(col) for col in zip(*M)]
    n = len(M)
    tp = M[k][k]
    fp = sum(M[k][j] for j in range(n)) - tp
    fn = sum(M[i][k] for i in range(n)) - tp
    total = sum(map(sum, M))
    if c["metrics"] == ["accuracy"] or "accuracy" in c["metrics"]:
        acc = sum(M[i][i] for i in range(n)) / total
    out = []
    for m in c["metrics"]:
        if m == "accuracy":
            out.append(acc)
        elif m == "recall" and tp + fn == 0:
            out.append(0.0)
        elif m in ("precision", "f1") and tp + fp == 0:
            out.append(0.0)
        else:
            out.append(metric_from_counts(tp, fp, fn, total - tp - fp - fn, m))
    return out[0] if len(out) == 1 else out


def kappa(c):
    (a, b), (cc, d) = c["table"]
    n = a + b + cc + d
    pr_a = (a + d) / n
    p1_yes, p2_yes = (a + b) / n, (a + cc) / n
    pr_e = p1_yes * p2_yes + (1 - p1_yes) * (1 - p2_yes)
    k = (pr_a - pr_e) / (1 - pr_e)
    label = ("disagreement" if k < 0 else "slight" if k <= 0.20 else "fair" if k <= 0.40 else
             "moderate" if k <= 0.60 else "substantial" if k <= 0.80 else "almost perfect")
    vals = {"kappa": k, "pr_e": pr_e, "pr_a": pr_a, "label": label}
    return [vals[o] for o in c["outputs"]]


def rank(c):
    ranks = c["ranks"]
    out = []
    for m in c["metrics"]:
        if m == "mrr":
            out.append(sum(1 / r if r else 0 for r in ranks) / len(ranks))
        elif m == "acc@1":
            out.append(sum(r == 1 for r in ranks) / len(ranks))
        elif m.startswith("success@"):
            n = int(m.split("@")[1])
            out.append(sum(bool(r) and r <= n for r in ranks) / len(ranks))
    return out[0] if len(out) == 1 else out


# ---------------------------------------------------------------- other calculations
def relu(z):
    return max(z, 0)


def sigmoid(z):
    return 1 / (1 + math.exp(-z))


def neuron(c):
    z = sum(w * x for w, x in zip(c["w"], c["x"])) + c["b"]
    return [z, relu(z), sigmoid(z)]


def xor(c):
    x1, x2 = c["x"]
    # weights and biases exactly as on L02 slide 90
    h1 = relu(1 * x1 + 1 * x2 + 0)
    h2 = relu(1 * x1 + 1 * x2 - 1)
    y = 1 * h1 - 2 * h2 + 0
    return [h1, h2, y]


def perceptron_fn(w, b):
    """Name the logical function a step unit (1 if w·x + b > 0) computes on {0,1}²."""
    table = tuple(int(w[0] * x1 + w[1] * x2 + b > 0) for x1 in (0, 1) for x2 in (0, 1))
    names = {(0, 0, 0, 1): "AND", (0, 1, 1, 1): "OR", (0, 1, 1, 0): "XOR", (1, 1, 1, 0): "NAND", (1, 0, 0, 0): "NOR"}
    return names.get(table, str(table))


def softmax(c):
    e = [math.exp(v) for v in c["z"]]
    return e[c["i"]] / sum(e)


def knn(c):
    nb = sorted(c["neighbors"])[: c["k"]]
    votes = Counter(lab for _, lab in nb).most_common()
    assert len(votes) == 1 or votes[0][1] > votes[1][1], "kNN tie"
    return [votes[0][0], "example"]  # kNN is example-based by definition


def kernel(c):
    x, y = c["point"]
    z = x * x + y * y
    return [z, c["inside"] if z < c["k"] else c["outside"]]


def tfidf(c):
    out = []
    for t in c["terms"]:
        tf = 1 + math.log10(t["tc"]) if t["tc"] > 0 else 0
        idf = math.log10(c["N"] / t["df"])
        out.append(tf * idf)
    return out[0] if len(out) == 1 else out


def maxpool(c):
    M, s = c["matrix"], c["size"]
    return [[max(M[i + a][j + b] for a in range(s) for b in range(s)) for j in range(0, len(M[0]), s)]
            for i in range(0, len(M), s)]


def sax(c):
    s, k = c["series"], c["segments"]
    w = len(s) // k
    paa = [sum(s[i * w:(i + 1) * w]) / w for i in range(k)]
    return "".join(c["alphabet"][sum(v >= b for b in c["breaks"])] for v in paa)


def simpson_truth(c, claim):
    g = c["groups"]
    rate = lambda pairs: [s / n for s, n in pairs]
    overall = {k: sum(s for s, _ in v) / sum(n for _, n in v) for k, v in g.items()}
    ra, rb = rate(g["A"]), rate(g["B"])
    all_a = all(a > b for a, b in zip(ra, rb))
    all_b = all(b > a for a, b in zip(ra, rb))
    best_groups = "A" if all_a else "B" if all_b else None
    best_overall = "A" if overall["A"] > overall["B"] else "B"
    return claim["better_all_groups"] == best_groups and claim["better_overall"] == best_overall


# ---------------------------------------------------------------- Petri nets
def mkey(m):
    return ",".join(f"{p}:{n}" for p, n in sorted(m.items()) if n > 0)


def enabled(net, m):
    return [t for t, a in net.items() if all(m.get(p, 0) >= n for p, n in Counter(a["in"]).items())]


def fire(net, m, t):
    m = dict(m)
    for p in net[t]["in"]:
        m[p] -= 1
    for p in net[t]["out"]:
        m[p] = m.get(p, 0) + 1
    return {p: n for p, n in m.items() if n > 0}


def reach(net, m0, limit=5000):
    seen, edges, q = {mkey(m0): m0}, {}, deque([m0])
    while q:
        m = q.popleft()
        k = mkey(m)
        edges[k] = []
        for t in enabled(net, m):
            m2 = fire(net, m, t)
            k2 = mkey(m2)
            edges[k].append((t, k2))
            if k2 not in seen:
                seen[k2] = m2
                q.append(m2)
                if len(seen) > limit:
                    raise RuntimeError("net looks unbounded")
    return seen, edges


def can_reach(edges, start, pred):
    seen, q = {start}, deque([start])
    while q:
        k = q.popleft()
        if pred(k):
            return True
        for _, k2 in edges[k]:
            if k2 not in seen:
                seen.add(k2)
                q.append(k2)
    return False


def petri_props(c):
    net, m0 = c["net"], c["marking"]
    seen, edges = reach(net, m0)
    places = {p for a in net.values() for p in a["in"] + a["out"]}
    kb = max(n for m in seen.values() for n in m.values())
    sources = [p for p in places if not any(p in a["out"] for a in net.values())]
    sinks = [p for p in places if not any(p in a["in"] for a in net.values())]
    wf = len(sources) == 1 and len(sinks) == 1 and mkey(m0) == f"{sources[0]}:1"
    deadlock_free = all(edges[k] for k in seen)

    def live(t):
        return all(can_reach(edges, k, lambda k2: any(tt == t for tt, _ in edges[k2])) for k in seen)

    sound = False
    if wf:
        o = sinks[0]
        final = f"{o}:1"
        proper = all(k == final for k, m in seen.items() if m.get(o))
        option = all(can_reach(edges, k, lambda k2: k2 == final) for k in seen)
        no_dead = all(any(tt == t for k in seen for tt, _ in edges[k]) for t in net)
        sound = kb <= 1 and proper and option and no_dead
    return {"kbound": kb, "safe": kb <= 1, "deadlock_free": deadlock_free, "live": live, "wfnet": wf, "sound": sound}


def petri_claim(props, claim):
    (key, val), = claim.items()
    if key == "live":
        return props["live"](val)
    return props[key] == val


# ---------------------------------------------------------------- alpha algorithm
def alpha(log):
    traces = [t for t, _ in log]
    succ = {(t[i], t[i + 1]) for t in traces for i in range(len(t) - 1)}
    acts = sorted({a for t in traces for a in t})

    def rel(x, y):
        if (x, y) in succ and (y, x) not in succ:
            return "->"
        if (y, x) in succ and (x, y) not in succ:
            return "<-"
        if (x, y) in succ:
            return "||"
        return "#"

    subsets = [frozenset(s) for r in range(1, len(acts) + 1) for s in combinations(acts, r)]
    indep = lambda S: all(rel(a, b) == "#" for a in S for b in S)
    XL = [(A, B) for A in subsets if indep(A) for B in subsets if indep(B)
          if all(rel(a, b) == "->" for a in A for b in B)]
    YL = [(A, B) for A, B in XL if not any((A <= A2 and B <= B2) and (A, B) != (A2, B2) for A2, B2 in XL)]
    return {"succ": succ, "rel": rel, "XL": XL, "YL": YL, "places": len(YL) + 2,
            "TI": {t[0] for t in traces}, "TO": {t[-1] for t in traces}}


def alpha_claim(a, claim):
    if "rel" in claim:
        if claim["rel"] == ">":
            return (claim["x"], claim["y"]) in a["succ"]
        return a["rel"](claim["x"], claim["y"]) == claim["rel"]
    if "in_YL" in claim:
        A, B = (frozenset(s) for s in claim["in_YL"])
        return (A, B) in a["YL"]
    raise ValueError(claim)


# ---------------------------------------------------------------- comparison
def close(a, b):
    if isinstance(a, list) or isinstance(b, list):
        return isinstance(a, list) and isinstance(b, list) and len(a) == len(b) and all(close(x, y) for x, y in zip(a, b))
    if isinstance(a, bool) or isinstance(b, bool) or isinstance(a, str) or isinstance(b, str):
        return a == b
    return abs(a - b) <= max(0.005, 0.001 * abs(b))


def compute(c):
    k = c["kind"]
    if k == "confusion":
        return confusion(c)
    if k == "counts":
        tp, fp, fn = c["tp"], c["fp"], c["fn"]
        out = [metric_from_counts(tp, fp, fn, 0, m) for m in c["metrics"]]
        return out[0] if len(out) == 1 else out
    if k == "kappa":
        return kappa(c)
    if k == "rank":
        return rank(c)
    if k == "area":
        return c["factor"] ** c["dims"]
    if k == "neuron":
        return neuron(c)
    if k == "xor":
        return xor(c)
    if k == "softmax":
        return softmax(c)
    if k == "knn":
        return knn(c)
    if k == "kernel":
        return kernel(c)
    if k == "shap":
        return c["base"] + sum(c["contrib"])
    if k == "cv":
        return [c["n"] - c["n"] // c["k"], c["n"]]
    if k == "scale":
        return [(c["x"] - c["min"]) / (c["max"] - c["min"]), (c["x"] - c["mean"]) / c["std"]]
    if k == "tfidf":
        return tfidf(c)
    if k == "maxpool":
        return maxpool(c)
    if k == "windows":
        return (c["n"] - c["w"]) // c["s"] + 1
    if k == "sax":
        return sax(c)
    if k == "expected":
        return c["n"] * c["p"]
    if k == "bayes":
        tp = c["prevalence"] * c["sensitivity"]
        fp = (1 - c["prevalence"]) * c["fpr"]
        return tp / (tp + fp)
    if k == "logistic":
        z = sum(w * x for w, x in zip(c["w"], c["x"])) + c["b"]
        p = sigmoid(z)
        return [p, 1 if p > 0.5 else 0]
    if k == "perceptron":
        return [perceptron_fn(c["w"], b) for b in c["biases"]]
    if k == "mse":
        mse = sum((a - b) ** 2 for a, b in zip(c["yhat"], c["y"])) / len(c["y"])
        return [mse, math.sqrt(mse)]
    if k == "petri_maxfire":
        m, n = c["marking"], 0
        while (en := enabled(c["net"], m)):
            assert len(en) == 1, "only defined for a single transition"
            m, n = fire(c["net"], m, en[0]), n + 1
        return [n, mkey(m)]
    if k == "petri_fire":
        m = c["marking"]
        for t in c["fire"]:
            assert t in enabled(c["net"], m), f"{t} not enabled"
            m = fire(c["net"], m, t)
        return [mkey(m), c["probe"] in enabled(c["net"], m)]
    if k == "reach_count":
        return len(reach(c["net"], c["marking"])[0])
    if k == "reach_pair":
        return [len(reach(n, m)[0]) for n, m in zip(c["nets"], c["markings"])]
    return None  # claim-based kinds


def truth_of(q):
    c = q["check"]
    k = c["kind"]
    if k == "simpson":
        return [simpson_truth(c, o["claim"]) for o in q["options"]], "Simpson rates"
    if k == "petri_props":
        props = petri_props(c)
        shown = {x: v for x, v in props.items() if x != "live"}
        return [petri_claim(props, o["claim"]) for o in q["options"]], shown
    if k == "alpha":
        a = alpha(c["log"])
        if c.get("output") == "places":
            return [close(o["val"], a["places"]) for o in q["options"]], f"{a['places']} places, |X_L|={len(a['XL'])}, |Y_L|={len(a['YL'])}"
        return [alpha_claim(a, o["claim"]) for o in q["options"]], f"Y_L={[(sorted(A), sorted(B)) for A, B in a['YL']]}"
    if k == "petri_states":
        seen, edges = reach(c["net"], c["marking"])
        dead = {x for x in seen if not edges[x]}
        home = {x for x in seen if all(can_reach(edges, y, lambda z, x=x: z == x) for y in seen)}

        def holds(claim):
            (key, m), = claim.items()
            return m in (dead if key == "dead" else home)
        return [holds(o["claim"]) for o in q["options"]], f"dead={sorted(dead)}, home={sorted(home)}"
    if k == "unreachable":
        seen, _ = reach(c["net"], c["marking"])
        return [o["val"] not in seen for o in q["options"]], f"reachable: {sorted(seen)}"
    result = compute(c)
    # Two options can give the same number; then the formula decides (e.g. TP / (TP + FP) vs TP / (TP + FN)).
    formula_ok = lambda o: "formula" not in o or o["formula"] == c.get("formula")
    return [close(o["val"], result) and formula_ok(o) for o in q["options"]], result


def fmt(v):
    if isinstance(v, float):
        return f"{v:.4f}"
    if isinstance(v, list):
        return "[" + ", ".join(fmt(x) for x in v) + "]"
    return str(v)


def main():
    data = json.loads(FILE.read_text(encoding="utf-8"))
    qs = data["questions"]
    errors = []

    # structure
    ids = [q["id"] for q in qs]
    for i, n in Counter(ids).items():
        if n > 1:
            errors.append(f"{i}: duplicate id")
    for q in qs:
        letters = {o["id"] for o in q["options"]}
        if not q["correct"] or not set(q["correct"]) <= letters:
            errors.append(f"{q['id']}: correct {q['correct']} not in options {sorted(letters)}")
        if q["type"] in ("single", "calc") and len(q["correct"]) != 1:
            errors.append(f"{q['id']}: {q['type']} question needs exactly 1 correct answer")
        if q["type"] == "multi" and len(q["correct"]) < 1:
            errors.append(f"{q['id']}: multi question without answers")
        for field in ("explanation", "simple_example"):
            if not (q.get(field) or "").strip():
                errors.append(f"{q['id']}: missing {field}")
        fb = q.get("option_feedback") or {}
        if set(fb) != letters or not all(str(v).strip() for v in fb.values()):
            errors.append(f"{q['id']}: option_feedback must have one sentence per option {sorted(letters)}")
        if q.get("calc") and not (q.get("steps") or "").strip():
            errors.append(f"{q['id']}: calculation question without steps")
    for q in qs:
        if not re.fullmatch(r"[a-z0-9]+(-[a-z0-9]+)+", q["id"]):
            errors.append(f"{q['id']}: not a semantic id")
        if not q.get("conceptGroup"):
            errors.append(f"{q['id']}: missing conceptGroup")
    if len(set(data.get("legacy_ids", {}).values())) != len(data.get("legacy_ids", {})):
        errors.append("legacy_ids map is not one-to-one")
    if len(qs) < 100:
        errors.append(f"only {len(qs)} questions (need 100+)")
    if sum(q["source"] == "Wooclap" for q in qs) != 37:
        errors.append("expected exactly 37 Wooclap questions")
    for m in data["modules"]:
        if not any(q["module"] == m for q in qs):
            errors.append(f"module {m} has no questions")

    # math
    checked = 0
    for q in qs:
        if not q.get("check"):
            continue
        checked += 1
        try:
            truths, result = truth_of(q)
        except Exception as e:  # noqa: BLE001
            errors.append(f"{q['id']}: check failed: {e}")
            continue
        true_set = {o["id"] for o, t in zip(q["options"], truths) if t}
        ok = true_set == set(q["correct"])
        print(f"{'OK ' if ok else 'ERR'} {q['id']:<4} {q['check']['kind']:<12} computed {fmt(result)}  -> true: {''.join(sorted(true_set)) or '-'}  marked: {''.join(q['correct'])}")
        if not ok:
            errors.append(f"{q['id']}: options that compute as true {sorted(true_set)} != marked {q['correct']}")

    print(f"\n{len(qs)} questions, {checked} calculations verified, modules: {dict(Counter(q['module'] for q in qs))}")
    if errors:
        print(f"\n{len(errors)} PROBLEM(S):")
        for e in errors:
            print("  -", e)
        sys.exit(1)
    print("All answers and calculations are correct.")


if __name__ == "__main__":
    main()
