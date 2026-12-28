"""Render data/studies.json as docs/extraction.md (human-readable copy of the extracted data).

Usage:  python scripts/render_extraction.py          # writes docs/extraction.md
        python scripts/render_extraction.py --check  # exits 1 if docs/extraction.md is out of date
"""
import json
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
DATA = ROOT / "data" / "studies.json"
OUT = ROOT / "docs" / "extraction.md"

FACETS = {"H": "H — Hypothesis", "O": "O — Operationalization", "C": "C — Context", "E": "E — Evidence"}
TYPES = {"measurement": "Measurement only", "borderline": "Borderline", "meaning": "Changes the meaning"}


def loc_text(loc):
    out = f"p. {loc['page']}"
    if loc.get("pdf_page"):
        out += f" [PDF p. {loc['pdf_page']}]"
    out += f", {loc['section']}"
    for key in ("figure", "table"):
        if loc.get(key):
            out += f", {loc[key]}"
    return out


def render(d):
    hyp = d["hypothesis"]
    lines = [
        "# Extracted data (generated from `data/studies.json`)",
        "",
        "Do not edit by hand: run `python scripts/render_extraction.py`.",
        "",
        f"**Hypothesis:** {hyp['name']}: {hyp['definition_hik']}",
        "",
        "Legend: 📄 the paper says it (quote checked against the PDF text) · 🧠 my interpretation · ⚠️ uncertain.",
        "Pages are the journal's own page labels; PDF pages count from the first page of the publisher PDF.",
        "",
    ]
    for s in d["studies"]:
        a = s["expert_annotation"]
        lines += [
            f"## {s['short']} — E: **{s['evidence_label']}**",
            "",
            s["citation"],
            f"DOI: [{s['doi']}]({s['url']}) · Free PDF: <{s['pdf_url']}> · Licence: {s['licence']}",
            "",
            f"Expert sheet (row {a['sheet_row']}): **{a['verdict']}** · diversity = {a['biodiversity_measure']}"
            f" · resistance = {a['resistance_measure']} · {a['design']} / {a['setting']}",
            "",
        ]
        if s.get("correction"):
            lines += [f"Correction: {s['correction']}", ""]
        for f, title in FACETS.items():
            claims = [c for c in s["claims"] if c["facet"] == f]
            lines += [f"### {title}", ""]
            for c in claims:
                icon = "📄" if c["kind"] == "paper" else "🧠"
                if c["confidence"] == "uncertain":
                    icon += " ⚠️"
                quote = f' — *"{c["quote"]}"*' if c.get("quote") else ""
                lines.append(f"- {icon} {c['text']}{quote}  ")
                lines.append(f"  `{c['id']}` · {loc_text(c['loc'])}")
            lines.append("")
    lines += ["## Measurement or meaning?", "", "| ID | Type | Difference | Why |", "|---|---|---|---|"]
    for c in d["comparison"]:
        why = c["why"].replace("|", "\\|")
        lines.append(f"| {c['id']} | {TYPES[c['type']]} | {c['dimension']} | {why} |")
    lines += ["", f"**Takeaway:** {d['comparison_summary']['takeaway']}", ""]
    return "\n".join(lines)


def main():
    text = render(json.loads(DATA.read_text(encoding="utf-8")))
    if "--check" in sys.argv:
        current = OUT.read_text(encoding="utf-8") if OUT.exists() else ""
        if current != text:
            print("docs/extraction.md is out of date; run python scripts/render_extraction.py")
            sys.exit(1)
        print("docs/extraction.md is up to date")
        return
    OUT.write_text(text, encoding="utf-8")
    print(f"wrote {OUT.relative_to(ROOT)}")


if __name__ == "__main__":
    main()
