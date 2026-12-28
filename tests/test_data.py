"""Validation tests for data/studies.json and the static app.

Run:  python -m unittest discover -s tests -v      (standard library only)
"""
import json
import re
import subprocess
import sys
import unittest
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
DATA = json.loads((ROOT / "data" / "studies.json").read_text(encoding="utf-8"))
STUDIES = DATA["studies"]
CLAIMS = [(s, c) for s in STUDIES for c in s["claims"]]

FACETS = {"H", "O", "C", "E"}
KINDS = {"paper", "interpretation"}
CONFIDENCE = {"high", "uncertain"}
EVIDENCE = {"supports", "contradicts", "neutral"}
DIFF_TYPES = {"measurement", "borderline", "meaning"}
DOI_RE = re.compile(r"^10\.\d{4,9}/\S+$")
MAX_QUOTE_WORDS = 25  # keep quotes short (copyright and readability)


class TestStudies(unittest.TestCase):
    def test_three_freshwater_studies(self):
        self.assertEqual(len(STUDIES), 3)
        for s in STUDIES:
            self.assertEqual(s["expert_annotation"]["habitat"], "Freshwater", s["id"])

    def test_required_fields_and_links(self):
        for s in STUDIES:
            for key in ("id", "short", "citation", "doi", "url", "pdf_url", "licence",
                        "evidence_label", "expert_annotation", "claims", "pdf_pages", "scale"):
                self.assertIn(key, s, f"{s.get('id')} missing {key}")
            self.assertRegex(s["doi"], DOI_RE)
            self.assertEqual(s["url"], "https://doi.org/" + s["doi"])
            self.assertTrue(s["pdf_url"].startswith("https://"), s["id"])
            self.assertIn(s["evidence_label"], EVIDENCE)

    def test_expert_verdict_is_valid_and_mapped(self):
        mapping = DATA["hypothesis"]["expert_sheet"]["mapping_to_E"]
        for s in STUDIES:
            verdict = s["expert_annotation"]["verdict"]
            self.assertIn(verdict, mapping, s["id"])
            self.assertIsInstance(s["expert_annotation"]["sheet_row"], int)

    def test_every_study_covers_all_four_facets(self):
        for s in STUDIES:
            self.assertEqual({c["facet"] for c in s["claims"]}, FACETS, s["id"])


class TestClaims(unittest.TestCase):
    def test_ids_unique(self):
        ids = [c["id"] for _, c in CLAIMS]
        self.assertEqual(len(ids), len(set(ids)))

    def test_enumerations(self):
        for s, c in CLAIMS:
            self.assertIn(c["facet"], FACETS, c["id"])
            self.assertIn(c["kind"], KINDS, c["id"])
            self.assertIn(c["confidence"], CONFIDENCE, c["id"])
            self.assertTrue(c["text"].strip(), c["id"])

    def test_paper_claims_have_a_quote(self):
        """Anything presented as 'the paper says' must carry a verbatim quote."""
        for s, c in CLAIMS:
            if c["kind"] == "paper":
                self.assertTrue(c.get("quote"), f"{c['id']} is a paper claim without a quote")

    def test_quotes_are_short(self):
        for s, c in CLAIMS:
            if c.get("quote"):
                self.assertLessEqual(len(c["quote"].split()), MAX_QUOTE_WORDS, c["id"])

    def test_locations_are_precise(self):
        for s, c in CLAIMS:
            loc = c["loc"]
            self.assertTrue(str(loc.get("page", "")).strip(), c["id"])
            self.assertTrue(loc.get("section", "").strip(), c["id"])
            if "pdf_page" in loc:
                self.assertIsInstance(loc["pdf_page"], int, c["id"])
                self.assertTrue(1 <= loc["pdf_page"] <= s["pdf_pages"], c["id"])

    def test_interpretations_are_marked_in_text(self):
        """Interpretations must read as mine, not as the authors' claim."""
        for s, c in CLAIMS:
            if c["kind"] == "interpretation":
                self.assertRegex(c["text"], r"^(My reading|Unclear in the paper|Inconsistency in the paper|Expert sheet note)",
                                 c["id"])


class TestComparison(unittest.TestCase):
    def test_comparison_entries(self):
        claim_ids = {c["id"] for _, c in CLAIMS}
        study_ids = {s["id"] for s in STUDIES}
        diff_ids = [d["id"] for d in DATA["comparison"]]
        self.assertEqual(len(diff_ids), len(set(diff_ids)))
        for d in DATA["comparison"]:
            self.assertIn(d["type"], DIFF_TYPES, d["id"])
            self.assertEqual(set(d["studies"]), study_ids, d["id"])
            self.assertTrue(d["refs"], d["id"])
            for r in d["refs"]:
                self.assertIn(r, claim_ids, f"{d['id']} refers to unknown claim {r}")
            for q in d.get("quotes", []):
                self.assertIn(q["study"], study_ids)
                self.assertLessEqual(len(q["quote"].split()), MAX_QUOTE_WORDS)

    def test_both_kinds_of_difference_present(self):
        types = {d["type"] for d in DATA["comparison"]}
        self.assertTrue({"measurement", "meaning"} <= types)

    def test_summary_lists_every_difference_once(self):
        summ = DATA["comparison_summary"]
        listed = summ["measurement_only"] + summ["borderline"] + summ["meaning"]
        self.assertEqual(sorted(listed), sorted(d["id"] for d in DATA["comparison"]))
        by_type = {d["id"]: d["type"] for d in DATA["comparison"]}
        for key, t in (("measurement_only", "measurement"), ("borderline", "borderline"), ("meaning", "meaning")):
            for i in summ[key]:
                self.assertEqual(by_type[i], t, i)


class TestAppAndDocs(unittest.TestCase):
    def test_app_files_present_and_linked(self):
        html = (ROOT / "index.html").read_text(encoding="utf-8")
        self.assertIn('href="css/style.css"', html)
        self.assertIn('src="js/app.js"', html)
        js = (ROOT / "js" / "app.js").read_text(encoding="utf-8")
        self.assertIn('fetch("data/studies.json")', js)

    def test_no_pdfs_committed(self):
        """Paper PDFs must not be in the public repository."""
        tracked = [p for p in ROOT.rglob("*.pdf") if "papers" not in p.parts and ".git" not in p.parts]
        self.assertEqual(tracked, [])

    def test_extraction_markdown_in_sync(self):
        result = subprocess.run([sys.executable, str(ROOT / "scripts" / "render_extraction.py"), "--check"],
                                capture_output=True, text=True)
        self.assertEqual(result.returncode, 0, result.stdout)


if __name__ == "__main__":
    unittest.main()
