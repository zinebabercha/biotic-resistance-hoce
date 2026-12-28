# One hypothesis, three studies: biotic resistance in freshwater

An interactive comparison of how three freshwater studies **interpret, operationalize and test** the *biotic resistance hypothesis*, organised with the H/O/C/E framework (Hypothesis, Operationalization, Context, Evidence). Every claim can be clicked to see its source. Paper claims show a short verbatim quote, the page, the section and the figure or table; interpretations show the passage or sheet row they rest on.


## Live app

**https://YOUR-USERNAME.github.io/ecoaire-biotic-resistance/**

Static site (HTML, CSS and vanilla JavaScript), with no backend and no build step. The data lives in [`data/studies.json`](data/studies.json).

## Screenshots

| Overview: verdicts at a glance | Click a claim: quote, page, link to PDF |
|---|---|
| ![Overview](docs/screenshots/1-overview.png) | ![Source panel](docs/screenshots/2-source-panel.png) |
| **Measurement vs. meaning** | **Highlighting the claims behind a difference** |
| ![Differences](docs/screenshots/3-measurement-vs-meaning.png) | ![Highlighted claims](docs/screenshots/4-highlighted-claims.png) |


## How to use it (one minute)

1. **Cards at the top:** the three studies, ordered from smallest to largest spatial scale. Each shows my evidence label (E) next to the expert verdict from the Hi Knowledge annotation sheet.
2. **Side-by-side grid:** rows are H, O, C and E; columns are the studies. Use the filters to show only some facets, only what the papers say, or only my interpretations (amber, ⚠ = uncertain).
3. **Click any claim** to open the source panel: the quote, page, PDF page, section, figure or table, and a button that opens the free PDF at that page.
4. **"Measurement or meaning?" table:** click a row to highlight the claims it rests on. Links are shareable, for example `#claim=gu-E3` or `#diff=S4`.

## The hypothesis

**Biotic resistance (BR):** *"An ecosystem with high biodiversity is more resistant against non-native species than an ecosystem with lower biodiversity."* (Hi Knowledge, [invasion biology network](https://hi-knowledge.org/invasion-biology/), BR node.)

In plain words: the more native species a place already has, the harder it should be for a newcomer to get in, grow or become abundant.

The Hi Knowledge network panel for BR lists 155 publications (47 supporting, 81 questioning, 27 undecided). The expert sheet (downloaded from the BR node, "download .xls") has 155 non-duplicate rows (51 Supported, 83 Questioned, 21 Undecided). It codes each study by **measure of native biodiversity** (e.g. number of native species, Shannon index) and **measure of resistance** (e.g. number of exotic species, biomass, establishment success). All three studies below appear in that sheet, so my labels can be checked against expert verdicts. The sheet itself is not redistributed here.

## Publications

| # | Study | Design and scale | Expert sheet | My E label |
|---|---|---|---|---|
| 1 | Fernandes LFG, Teixeira MC, Thomaz SM (2013) Diversity and biomass of native macrophytes are negatively related to dominance of an invasive Poaceae in Brazilian sub-tropical streams. *Acta Limnologica Brasiliensia* 25(2): 202–209. [doi:10.1590/S2179-975X2013000200011](https://doi.org/10.1590/S2179-975X2013000200011) · [free PDF](https://scielo.br/j/alb/a/cpnCKgfRLnH64yQn6MVHvGm/?format=pdf&lang=en) | Observational, paired patches; 8 streams, Brazil | Undecided (row 63) | **neutral** |
| 2 | Gu DE, Luo D, Xu M, Ma GM, Mu XD, Luo JR, Hu YC (2014) Species diversity defends against the invasion of Nile tilapia (*Oreochromis niloticus*). *Knowledge and Management of Aquatic Ecosystems* 414, 07. [doi:10.1051/kmae/2014018](https://doi.org/10.1051/kmae/2014018) · [free PDF](https://www.kmae-journal.org/articles/kmae/pdf/2014/03/kmae140013.pdf) | Field survey (5 river sites, China) + mesocosm experiment | Supported (row 71) | **supports** |
| 3 | Leprieur F, Beauchard O, Blanchet S, Oberdorff T, Brosse S (2008) Fish invasions in the world's river systems: when natural processes are blurred by human activities. *PLoS Biology* 6(2): e28. [doi:10.1371/journal.pbio.0060028](https://doi.org/10.1371/journal.pbio.0060028) · [free PDF](https://pmc.ncbi.nlm.nih.gov/articles/PMC2225436/pdf/pbio.0060028.pdf) | Observational, global; 1,055 river basins | Questioned (row 95) | **contradicts** |

Leprieur et al. has a correction ([doi:10.1371/journal.pbio.0060322](https://doi.org/10.1371/journal.pbio.0060322)). It fixes only the supplementary Dataset S1, and the notice states that the analyses and figures are not affected.

Hypothesis source: Hi Knowledge, https://hi-knowledge.org; Jeschke JM & Heger T (eds.) (2018) *Invasion Biology: Hypotheses and Evidence*. CABI. [doi:10.1079/9781780647647.0000](https://doi.org/10.1079/9781780647647.0000)

## Extracted data


- **Machine-readable:** [`data/studies.json`](data/studies.json): 51 claims (42 from the papers, 9 interpretations), 8 comparison entries, and 50 verbatim quotes (47 on claims, 3 on comparison entries).
- **Human-readable:** [`docs/extraction.md`](docs/extraction.md), generated from the JSON.

Summary:

| | Fernandes 2013 | Gu 2014 | Leprieur 2008 |
|---|---|---|---|
| **H** | Main hypothesis is invader impact on natives; BR is offered as an alternative explanation (p. 206) | Diverse communities limit an invader that is already established (07p3) | Species-poor basins host more non-native species, because rich ones are more competitive (p. 405) |
| **O** | Paired dominated vs. non-dominated patches; native richness, Shannon index, biomass; paired t-tests | Fish species in catches vs. tilapia weight ratio and total weight; 1–5-species mesocosms vs. tilapia relative growth | Native fish species vs. established non-native species per basin; residuals after human and environmental controls; hierarchical partitioning |
| **C** | 8 sub-tropical streams, 2–20 m² patches | 5 sites in the Pearl and Jianjiang river systems, plus outdoor mesocosms | Global, 597 of 1,055 basins analysed |
| **E** | t = –7.87, p < 0.001 for richness, but direction of cause is not identifiable (p. 205–206) | Weight ratio R² = 0.988 (5 sites), 0.798 (16 surveys); growth from 1.98 to 0.38 (07p6) | rs = –0.034, p = 0.400 (Table 1, p. 407) |

**Data model.** Each claim has `facet` (H/O/C/E), `kind` (`paper` = what the authors state, always with a quote; `interpretation` = my reading), `confidence` (`high`/`uncertain`), `text` (my paraphrase), `quote` and `loc` (journal page, PDF page, section, figure or table). `measure_category` uses the measure categories of the Hi Knowledge BR panel (website); the `expert_annotation` fields use the Excel sheet's own terms. Comparison entries have a `type` (`measurement`, `borderline`, `meaning`), a short value per study, a rationale, and `refs` to the claims they rest on.

## Methodology

**1. Hypothesis choice.** I reviewed the 12-hypothesis Hi Knowledge network for hypotheses with a substantial freshwater literature (biotic resistance, enemy release, invasional meltdown). I chose biotic resistance because its expert scheme separates *how biodiversity is measured* from *how resistance is measured*. That maps directly onto the O facet and the task's question of measurement vs. meaning.

**2. Study selection.** I filtered the BR expert sheet to the 20 rows whose habitat includes Freshwater. I then selected three studies that (a) are open access, (b) differ in design (experiment and field survey, global observational, local paired observational), taxon (fish, plants), scale (patch to globe) and expert verdict (Supported, Questioned, Undecided), and (c) could be read in full. Using the sheet means every study has an independent expert label to compare with.

**3. Extraction (H/O/C/E).** I read each PDF in full and recorded claims per facet. Each claim separates *what the paper says* (a paraphrase plus a verbatim quote of 25 words or fewer) from *my interpretation* (labelled "My reading", "Unclear in the paper", etc.). Locations use the journal's own page labels plus the PDF page, so links can open the right page. Methodological doubts are recorded as uncertain interpretations, not as facts. Examples: the 5-point regression in Gu; an internal inconsistency about the experimental design; a Shannon test mentioned but not reported in Fernandes.

**4. Evidence labels.** E follows the expert sheet's definitions: *supports* = evidence supports the focal concept; *contradicts* = shows the opposite or no suggested relationship; *neutral* = the sheet's Undecided (conflicting evidence). I also use neutral when a design cannot tell the hypothesis from a rival explanation, as in Fernandes. I assigned the labels from the papers first, then compared them with the sheet. All three agree.

**5. Comparison.** For each dimension on which the studies differ, I asked: *if the measure were swapped, would the claim being tested stay the same?* If yes, the difference is **measurement** (e.g. weight ratio vs. total weight; checklist vs. quadrat richness). If no, it is **meaning** (invasion stage, unit of resistance, spatial scale, causal direction, rival hypotheses). Statistical controls are **borderline**: they turn an unconditional claim into a conditional one.

**6. Verification.** `scripts/verify_quotes.py` extracts each PDF page with `pdftotext` and checks that every quote occurs on the stated page (50/50 pass). Every number in the paraphrases was also checked against the PDF text. The unit tests validate the data structure and links on every push (GitHub Actions).

**Limitations.** One annotator; no inter-annotator agreement. Three studies cannot represent the 155 in the network. Paraphrases simplify. The expert sheet itself contains small errors (e.g. "Fernandez" for Fernandes), which shows that provenance links are useful.

## Repository structure

```
index.html            app shell
css/style.css         styles
js/app.js             rendering and interactions (no dependencies)
data/studies.json     extracted data (single source of truth)
docs/extraction.md    human-readable copy of the data (generated)
docs/screenshots/     interface screenshots
scripts/              render_extraction.py, verify_quotes.py
tests/                unittest data validation (+ optional quote check)
.github/workflows/    CI: tests + JS syntax check
```

## Run locally and test

```bash
python -m http.server 8000          # then open http://localhost:8000
python -m unittest discover -s tests -v
python scripts/render_extraction.py # regenerate docs/extraction.md after editing the JSON
```

To re-verify the quotes, download the three free PDFs into `papers/` as `fernandes2013.pdf`, `gu2014.pdf` and `leprieur2008.pdf`, then run `python scripts/verify_quotes.py` (needs `pdftotext` from poppler-utils). `papers/` is git-ignored: **no paper PDFs or figures are in this repository.**

Opening `index.html` directly from disk will not load the data (browsers block `fetch` on `file://`); use the local server above.

## Disclosure of AI-assisted tools

I used **Claude (Anthropic via claude.ai)** as an assistant throughout:

- **Code:** drafting the web app, tests, scripts, license and this README.
- **Writing:** rephrasing text and improving clarity.

The research work itself was mine. I chose the hypothesis and the papers, read the PDFs, and reviewed the expert annotation sheet and all supporting materials. I also extracted the data, assigned the evidence labels, worked out which differences come from measurement and which from meaning, and tested the deployed application.
Quotes and page numbers were verified automatically against the PDF text (`scripts/verify_quotes.py`). Every interpretation is labelled as such in the data and the app. 

## Licence

Code: MIT. Annotations and summaries: CC BY 4.0. Short quotations remain the work of the cited authors. See [LICENSE](LICENSE).
