"""Optional: verify quotes against the PDFs, if they have been downloaded into papers/.

Skipped automatically when the PDFs or pdftotext are not available (e.g. in CI).
"""
import shutil
import sys
import unittest
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
sys.path.insert(0, str(ROOT / "scripts"))
import verify_quotes  # noqa: E402

HAVE_PDFS = all((ROOT / "papers" / f"{n}.pdf").exists() for n in ("fernandes2013", "gu2014", "leprieur2008"))


@unittest.skipUnless(HAVE_PDFS and shutil.which("pdftotext"), "PDFs not in papers/ or pdftotext missing")
class TestQuotesAgainstPdfs(unittest.TestCase):
    def test_every_quote_on_its_stated_page(self):
        self.assertEqual(verify_quotes.main(), 0)


if __name__ == "__main__":
    unittest.main()
