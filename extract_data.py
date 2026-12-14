"""Extract the 20 exam questions and all red slide text into data/study_data.json.

Usage: python extract_data.py
"""
import colorsys
import glob
import json
import os
import re
import sys
from collections import OrderedDict

from lxml import etree
from pptx import Presentation
from pptx.enum.dml import MSO_COLOR_TYPE
from pptx.enum.shapes import MSO_SHAPE_TYPE

ROOT = os.path.dirname(os.path.abspath(__file__))
OUT = os.path.join(ROOT, "data", "study_data.json")
EXPLANATIONS = os.path.join(ROOT, "data", "explanations_en.json")
CARDS = os.path.join(ROOT, "data", "cards_en.json")  # mini-cards for fast memorizing
BONUS_CARDS = os.path.join(ROOT, "data", "bonus_cards.json")  # from scripts/make_bonus_cards.mjs
MD_NAME = "TOM antwoordenblad — 20 tentamenvragen.md"

# Short codes used in the "Bron" lines of the answer sheet.
DECK_CODES = {
    "I": "TechnologyOperationsManagement2026_I.pptx",
    "II": "TechnologyManagement2026_II.pptx",
    "INTRO": "TechnologyOperationsManagementINTRO2026.pptx",
}
DECK_LABELS = {
    "TechnologyOperationsManagement2026_I.pptx": "TOM 2026 I",
    "TechnologyManagement2026_II.pptx": "TM 2026 II",
    "TechnologyOperationsManagementINTRO2026.pptx": "INTRO 2026",
    "TechnologyManagementAppendixInnovation.pptx": "Appendix Innovation",
    "TechnologyManagementAppendixRisk.pptx": "Appendix Risk",
    "WelcomeLeiden2026.pptx": "Welcome Leiden",
}

NS = {"a": "http://schemas.openxmlformats.org/drawingml/2006/main"}
THEME_KEYS = {
    "TEXT_1": "dk1", "BACKGROUND_1": "lt1", "TEXT_2": "dk2", "BACKGROUND_2": "lt2",
    "DARK_1": "dk1", "LIGHT_1": "lt1", "DARK_2": "dk2", "LIGHT_2": "lt2",
    "ACCENT_1": "accent1", "ACCENT_2": "accent2", "ACCENT_3": "accent3",
    "ACCENT_4": "accent4", "ACCENT_5": "accent5", "ACCENT_6": "accent6",
    "HYPERLINK": "hlink", "FOLLOWED_HYPERLINK": "folHlink",
}


# The answer sheet is Dutch around the edges; the app is English.
NL_TO_EN = [
    ("+ bijbehorend vakonderdeel", "+ matching course part"),
    ("voorbeeld Amazon", "example Amazon"),
    ("SMA voorbeeld 8.67", "SMA example 8.67"),
    ("uitleg: agents + edge", "explain: agents + edge"),
    ("alternatief Hinton", "alternative Hinton"),
    ("(deels uit het college)", "(partly from the lecture)"),
    ("niet in slidetekst; past bij OLAP", "not in slide text; fits OLAP"),
    ("Check je aantekeningen.", "Check your notes."),
    ("Monte Carlo niet in slidetekst.", "Monte Carlo not in slide text."),
    ("e-scooter-voorbeeld uit het college, check je aantekeningen", "e-scooter example from the lecture, check your notes"),
    ("rode tekst", "red text"),
]


def to_en(text):
    for nl, en in NL_TO_EN:
        text = text.replace(nl, en)
    return text


# ---------------------------------------------------------------- answer sheet

def find_answer_sheet():
    candidates = [
        os.path.join(ROOT, MD_NAME),
        os.path.join(os.path.expanduser("~"), "Downloads", MD_NAME),
    ]
    candidates += glob.glob(os.path.join(ROOT, "*antwoordenblad*.md"))
    for c in candidates:
        if os.path.exists(c):
            return c
    sys.exit(f"Answer sheet not found. Put '{MD_NAME}' in {ROOT}")


def parse_sources(bron):
    """'I:4–6, II:9' -> [{'deck': ..., 'slides': [4,5,6]}, ...]"""
    refs = []
    # "Amazon I:13" only points at an example slide; its red text belongs to another question.
    bron = re.sub(r"\bAmazon\s+(INTRO|II|I):\d+", "", bron)
    for code, start, end in re.findall(r"\b(INTRO|II|I):(\d+)(?:\s*[–-]\s*(\d+))?", bron):
        a = int(start)
        b = int(end) if end else a
        refs.append({"deck": DECK_CODES[code], "code": code, "slides": list(range(a, b + 1))})
    return refs


def parse_questions(path):
    text = open(path, encoding="utf-8").read()
    blocks = re.split(r"^### (\d+)\. (.+)$", text, flags=re.M)
    questions = []
    # blocks = [preamble, num, title, body, num, title, body, ...]
    for i in range(1, len(blocks), 3):
        num, title, body = int(blocks[i]), blocks[i + 1].strip(), blocks[i + 2]
        body = re.split(r"^## ", body, flags=re.M)[0]  # strip next section header
        kw_match = re.search(r"\*\*Kernwoorden:\*\*\s*(.+)", body)
        bron_match = re.search(r"^\*Bron:\s*(.+?)\*\s*$", body, flags=re.M)
        keywords = [k.strip() for k in kw_match.group(1).split("·")] if kw_match else []
        bron = bron_match.group(1).strip() if bron_match else ""
        answer = body
        if kw_match:
            answer = answer[: kw_match.start()]
        answer = answer.strip()
        visualize = None
        vm = re.search(r"\*\*Visualize:\*\*\s*(.+)", answer)
        if vm:
            visualize = vm.group(1).strip()
            answer = (answer[: vm.start()] + answer[vm.end():]).strip()
        questions.append({
            "id": f"q{num}",
            "number": num,
            "type": "exam",
            "question": title,
            "model_answer": answer,
            "visualize_tip": visualize,
            "keywords": [to_en(k) for k in keywords if k],
            "source": to_en(bron),
            "source_refs": parse_sources(bron),
            "partly_from_lecture": "niet in slidetekst" in bron.lower() or "college" in bron.lower(),
        })
    return questions


# ---------------------------------------------------------------- red text

def theme_colors(prs):
    """Map scheme names (dk1, accent2, ...) to hex for the first slide master's theme."""
    colors = {}
    try:
        master = prs.slide_masters[0]
        for rel in master.part.rels.values():
            if rel.reltype.endswith("/theme"):
                root = etree.fromstring(rel.target_part.blob)
                scheme = root.find(".//a:clrScheme", NS)
                for el in scheme:
                    name = etree.QName(el).localname
                    srgb = el.find("a:srgbClr", NS)
                    sys_ = el.find("a:sysClr", NS)
                    if srgb is not None:
                        colors[name] = srgb.get("val")
                    elif sys_ is not None:
                        colors[name] = sys_.get("lastClr")
    except Exception:
        pass
    return colors


def is_red(hex_color):
    if not hex_color or len(hex_color) != 6:
        return False
    r, g, b = (int(hex_color[i:i + 2], 16) / 255 for i in (0, 2, 4))
    h, s, v = colorsys.rgb_to_hsv(r, g, b)
    hue = h * 360
    # Red hue band (excludes orange like EE7D31 at ~24°), clearly saturated, not near-black.
    return (hue <= 15 or hue >= 340) and s >= 0.5 and v >= 0.35 and r > g + 0.25 and r > b + 0.25


def run_hex(run, theme):
    try:
        col = run.font.color
        if col.type == MSO_COLOR_TYPE.RGB:
            return str(col.rgb)
        if col.type == MSO_COLOR_TYPE.SCHEME:
            key = str(col.theme_color).split(" ")[0]
            return theme.get(THEME_KEYS.get(key, ""), None)
    except Exception:
        return None
    return None


def iter_text_frames(shapes):
    for sh in shapes:
        if sh.shape_type == MSO_SHAPE_TYPE.GROUP:
            yield from iter_text_frames(sh.shapes)
            continue
        if sh.has_text_frame:
            yield sh.text_frame
        if getattr(sh, "has_table", False) and sh.has_table:
            for row in sh.table.rows:
                for cell in row.cells:
                    yield cell.text_frame


def clean(s):
    s = s.replace("\u000b", " ").replace("\xa0", " ")
    return re.sub(r"\s+", " ", s).strip()


def slide_title(slide):
    try:
        if slide.shapes.title is not None and slide.shapes.title.text.strip():
            return clean(slide.shapes.title.text)
    except Exception:
        pass
    for tf in iter_text_frames(slide.shapes):
        t = clean(tf.text)
        if t:
            return t[:90]
    return ""


def extract_deck(path):
    prs = Presentation(path)
    theme = theme_colors(prs)
    name = os.path.basename(path)
    slides = []
    for idx, slide in enumerate(prs.slides, start=1):
        red_snippets, contexts = [], []
        all_text = []
        for tf in iter_text_frames(slide.shapes):
            for para in tf.paragraphs:
                para_text = clean("".join(r.text for r in para.runs))
                if para_text:
                    all_text.append(para_text)
                # Merge consecutive red runs into one snippet.
                current = []
                for run in para.runs:
                    if is_red(run_hex(run, theme)):
                        current.append(run.text)
                    else:
                        if clean("".join(current)):
                            red_snippets.append(clean("".join(current)))
                            contexts.append(para_text)
                        current = []
                if clean("".join(current)):
                    red_snippets.append(clean("".join(current)))
                    contexts.append(para_text)
        notes = ""
        if slide.has_notes_slide:
            notes = clean(slide.notes_slide.notes_text_frame.text) if slide.notes_slide.notes_text_frame else ""
        red = []
        seen = set()
        for snip, ctx in zip(red_snippets, contexts):
            if len(re.sub(r"[^A-Za-z0-9]", "", snip)) < 2 or snip.lower() in seen:
                continue
            seen.add(snip.lower())
            red.append({"text": snip, "context": ctx if ctx != snip else "", "concept": is_concept(snip)})
        slides.append({
            "deck": name,
            "deck_label": DECK_LABELS.get(name, name),
            "slide": idx,
            "title": slide_title(slide),
            "red": red,
            "text": " | ".join(all_text)[:1500],
            "notes": notes[:1500],
        })
    return slides


# ---------------------------------------------------------------- merge

def norm(s):
    # "k-means" and "KMEANS" should match, so hyphens are dropped before splitting.
    return re.sub(r"[^a-z0-9 ]", " ", s.lower().replace("-", "")).split()


# Red text that is a slide title, a heading, a sentence fragment or a loose word, not a concept.
NOT_CONCEPT = re.compile(
    r"^(https?://|www\.)|\?\W*$|…|\.\.\.|"
    r"^(big data )?video$|^summary$|master thesis|^the future$|^the vision|^outlook:|^conclusion|"
    r"^what(’|')?s new|^what (are|is)\b|^how\b|^why\b|^types of|^major types of|^evolution of|^understanding\b|"
    r"^the i ?t infrastructure ecosystem$|acatech|avant la lettre|multi-agenten|^based on\b",
    re.I,
)
LOOSE_WORDS = {"use", "being made", "business", "output", "platform", "experiments", "matching",
               "short-term", "long-term", "anticipate", "four factors"}


def is_concept(text):
    t = text.strip(" “”\"")
    if NOT_CONCEPT.search(t) or t.lower() in LOOSE_WORDS:
        return False
    return len(t.split()) <= 7


NOISE = re.compile(r"^(https?://|www\.)|^(big data )?video$|^summary$|^master thesis|^\W*$", re.I)


def covered(term, corpus_words, corpus_text):
    if NOISE.search(term.strip(" “”\"")):
        return True  # not a study term: treat as covered so it never becomes a bonus item
    words = [w for w in norm(term) if len(w) > 2]
    if not words:
        return True
    joined = "".join(norm(term))
    if " ".join(norm(term)) in corpus_text or (len(norm(term)) > 1 and joined in corpus_text.replace(" ", "")):
        return True
    hits = sum(1 for w in words if w in corpus_words)
    return hits / len(words) >= 0.8


def main():
    try:
        sys.stdout.reconfigure(encoding="utf-8")
    except Exception:
        pass
    md = find_answer_sheet()
    questions = parse_questions(md)
    print(f"[ok] {len(questions)} questions parsed from {os.path.basename(md)}")

    decks = sorted(glob.glob(os.path.join(ROOT, "*.pptx")))
    all_slides = []
    for d in decks:
        print(f"[..] scan {os.path.basename(d)}", flush=True)
        slides = extract_deck(d)
        n = sum(len(s["red"]) for s in slides)
        print(f"     {len(slides)} slides, {n} red text fragments on {sum(1 for s in slides if s['red'])} slides")
        all_slides.extend(slides)

    by_key = {(s["deck"], s["slide"]): s for s in all_slides}

    load = lambda p: json.load(open(p, encoding="utf-8")) if os.path.exists(p) else {}
    explanations, cards, bonus_cards = load(EXPLANATIONS), load(CARDS), load(BONUS_CARDS)

    # Attach red text from the referenced slides to each question.
    for q in questions:
        rel = []
        for ref in q["source_refs"]:
            for n in ref["slides"]:
                s = by_key.get((ref["deck"], n))
                if s and s["red"]:
                    concepts = [r["text"] for r in s["red"] if r["concept"]]
                    if concepts:
                        rel.append({"deck_label": s["deck_label"], "slide": n, "title": s["title"], "red": concepts})
        q["red_slide_text"] = rel
        q["explanation"] = explanations.get(q["id"], {}).get("explanation", "")
        q["visualize_tip"] = explanations.get(q["id"], {}).get("visualize", q["visualize_tip"])
        q["example"] = explanations.get(q["id"], {}).get("example", "")
        q["short_answer"] = explanations.get(q["id"], {}).get("short_answer", "")
        q["card"] = cards.get(q["id"])

    # Red terms not yet in the 20 questions -> bonus items (grouped per slide).
    corpus_text = " ".join(" ".join(norm(q["model_answer"] + " " + " ".join(q["keywords"]) + " " + q["question"])) for q in questions)
    corpus_words = set(corpus_text.split())
    bonus = []
    seen_bonus = set()
    for s in all_slides:
        new_terms = [r for r in s["red"] if r["concept"] and not covered(r["text"], corpus_words, corpus_text)]
        if not new_terms:
            continue
        key = frozenset(r["text"].lower() for r in new_terms)
        if key in seen_bonus:  # same red terms repeated on a later slide
            continue
        seen_bonus.add(key)
        bonus.append({
            "id": f"bonus-{os.path.splitext(s['deck'])[0]}-{s['slide']}",
            "type": "bonus",
            "question": f"Red Terms Bonus — {s['deck_label']} slide {s['slide']}: {s['title'] or '(no title)'}",
            "deck_label": s["deck_label"],
            "slide": s["slide"],
            "slide_title": s["title"],
            "terms": [r["text"] for r in new_terms],
            "contexts": [r["context"] for r in new_terms if r["context"]],
            "slide_text": s["text"],
            "keywords": [r["text"] for r in new_terms],
        })
        bonus[-1]["card"] = bonus_cards.get(bonus[-1]["id"])

    red_overview = OrderedDict()
    for s in all_slides:
        if s["red"]:
            red_overview.setdefault(s["deck_label"], []).append(
                {"slide": s["slide"], "title": s["title"], "red": s["red"]})

    total_red = sum(len(s["red"]) for s in all_slides)
    data = {
        "meta": {
            "answer_sheet": os.path.basename(md),
            "decks": [os.path.basename(d) for d in decks],
            "question_count": len(questions),
            "red_fragment_count": total_red,
            "bonus_count": len(bonus),
        },
        "questions": questions,
        "bonus": bonus,
        "red_slides": [{"deck": k, "slides": v} for k, v in red_overview.items()],
    }
    os.makedirs(os.path.dirname(OUT), exist_ok=True)
    with open(OUT, "w", encoding="utf-8") as f:
        json.dump(data, f, ensure_ascii=False, indent=1)
    print(f"[ok] {total_red} red fragments total, {len(bonus)} bonus-items → {os.path.relpath(OUT, ROOT)}")
    if total_red == 0:
        sys.exit("[!] No red text found — check the colour detection.")


if __name__ == "__main__":
    main()
