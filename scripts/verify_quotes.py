"""Check that every quote in data/studies.json appears on the PDF page it cites.

The PDFs are not in the repository (licences). Download them from the `pdf_url`
fields into papers/ with these names, then run this script:

    papers/fernandes2013.pdf   papers/gu2014.pdf   papers/leprieur2008.pdf

Requires `pdftotext` (poppler-utils).  Usage:  python scripts/verify_quotes.py
Exit code 0 = all quotes found on their stated page, 1 = problems, 2 = PDFs or pdftotext missing.
"""
import json
import re
import shutil
import subprocess
import sys
import unicodedata
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
PAPERS = ROOT / "papers"


def norm(text):
    """Normalise PDF text and quotes the same way: unicode forms, quotes, dashes, whitespace, case."""
    text = unicodedata.normalize("NFKC", text)
    for a, b in {"\u2018": "'", "\u2019": "'", "\u201c": '"', "\u201d": '"',
                 "\u2013": "-", "\u2212": "-", "\u00b2": "2"}.items():
        text = text.replace(a, b)
    text = re.sub(r"-\s*\n\s*", "-", text)
    return re.sub(r"\s+", " ", text).lower()


def page_texts(pdf, n_pages):
    return {p: norm(subprocess.run(["pdftotext", "-f", str(p), "-l", str(p), str(pdf), "-"],
                                   capture_output=True, text=True, check=True).stdout)
            for p in range(1, n_pages + 1)}


def found_on(pages, quote):
    q = norm(quote)
    squash = q.replace(" ", "")
    return [p for p, t in pages.items() if q in t or squash in t.replace(" ", "")]


def items(data):
    """Yield (study_id, item_id, quote, pdf_page) for claims and comparison quotes."""
    for s in data["studies"]:
        for c in s["claims"]:
            if c.get("quote") and c["loc"].get("pdf_page"):
                yield s["id"], c["id"], c["quote"], c["loc"]["pdf_page"]
    for d in data["comparison"]:
        for i, q in enumerate(d.get("quotes", [])):
            yield q["study"], f"{d['id']}.q{i + 1}", q["quote"], q["loc"]["pdf_page"]


def main():
    data = json.loads((ROOT / "data" / "studies.json").read_text(encoding="utf-8"))
    if not shutil.which("pdftotext"):
        print("pdftotext not found (install poppler-utils)")
        return 2
    missing = [s["id"] for s in data["studies"] if not (PAPERS / f"{s['id']}.pdf").exists()]
    if missing:
        print("Missing PDFs in papers/: " + ", ".join(f"{m}.pdf" for m in missing))
        return 2
    texts = {s["id"]: page_texts(PAPERS / f"{s['id']}.pdf", s["pdf_pages"]) for s in data["studies"]}
    problems = 0
    for study, item, quote, page in items(data):
        hits = found_on(texts[study], quote)
        ok = page in hits
        problems += not ok
        print(f"{'OK ' if ok else 'XX '} {item:<10} stated PDF p.{page:<3} found on {hits}")
    print(f"{problems} problem(s)")
    return 1 if problems else 0


if __name__ == "__main__":
    sys.exit(main())
