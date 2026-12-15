"""Extract all text from the Business Analytics course material.

Reads every PDF (pypdf, or PyMuPDF when installed) and PPTX (python-pptx) in
ba_brightspace/ and writes one .txt per file to tmp_extracted/, with a marker
per page or slide so questions can point back to their source.

    python extract_sources.py
"""
from pathlib import Path
import sys

ROOT = Path(__file__).resolve().parent
SRC = ROOT / "ba_brightspace"
OUT = ROOT / "tmp_extracted"


def pdf_pages(path):
    try:
        import fitz  # PyMuPDF keeps reading order a bit better

        with fitz.open(path) as doc:
            return [page.get_text() for page in doc]
    except ImportError:
        from pypdf import PdfReader

        return [page.extract_text() or "" for page in PdfReader(path).pages]


def pptx_slides(path):
    from pptx import Presentation

    slides = []
    for slide in Presentation(path).slides:
        parts = []
        for shape in slide.shapes:
            if shape.has_text_frame:
                parts.append(shape.text_frame.text)
            if getattr(shape, "has_table", False) and shape.has_table:
                for row in shape.table.rows:
                    parts.append(" | ".join(c.text for c in row.cells))
        if slide.has_notes_slide:
            notes = slide.notes_slide.notes_text_frame.text.strip()
            if notes:
                parts.append(f"[notes] {notes}")
        slides.append("\n".join(p for p in parts if p.strip()))
    return slides


def main():
    OUT.mkdir(exist_ok=True)
    files = sorted(p for p in SRC.iterdir() if p.suffix.lower() in {".pdf", ".pptx"})
    if not files:
        sys.exit(f"No PDF or PPTX files in {SRC}")
    for f in files:
        if f.suffix.lower() == ".pdf":
            chunks, label = pdf_pages(f), "page"
        else:
            chunks, label = pptx_slides(f), "slide"
        text = "\n\n".join(f"===== {label} {i} =====\n{t.strip()}" for i, t in enumerate(chunks, 1))
        target = OUT / (f.stem + ".txt")
        target.write_text(text, encoding="utf-8")
        print(f"{f.name}: {len(chunks)} {label}s, {len(text):,} chars -> {target.relative_to(ROOT)}")


if __name__ == "__main__":
    main()
