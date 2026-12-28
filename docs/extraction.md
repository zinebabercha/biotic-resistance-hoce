# Extracted data (generated from `data/studies.json`)

Do not edit by hand: run `python scripts/render_extraction.py`.

**Hypothesis:** Biotic resistance hypothesis: An ecosystem with high biodiversity is more resistant against non-native species than an ecosystem with lower biodiversity.

Legend: 📄 the paper says it (quote checked against the PDF text) · 🧠 my interpretation · ⚠️ uncertain.
Pages are the journal's own page labels; PDF pages count from the first page of the publisher PDF.

## Fernandes et al. 2013 — E: **neutral**

Fernandes LFG, Teixeira MC, Thomaz SM (2013) Diversity and biomass of native macrophytes are negatively related to dominance of an invasive Poaceae in Brazilian sub-tropical streams. Acta Limnologica Brasiliensia 25(2): 202–209.
DOI: [10.1590/S2179-975X2013000200011](https://doi.org/10.1590/S2179-975X2013000200011) · Free PDF: <https://scielo.br/j/alb/a/cpnCKgfRLnH64yQn6MVHvGm/?format=pdf&lang=en> · Licence: Creative Commons (SciELO page states CC BY-NC 4.0 in the article body and CC BY 4.0 in the footer). Repository holds links and short quotes only.

Expert sheet (row 63): **Undecided** · diversity = Shannon index · resistance = Biomass of exotic species · Observational or correlational / Field

### H — Hypothesis

- 📄 The paper's own hypothesis is about the invader's effect on natives: invader establishment is negatively associated with native macrophyte success. — *"hypothesized that its establishment is negatively associated with the success of native aquatic macrophytes"*  
  `fer-H1` · p. 203 [PDF p. 2], Introduction (last paragraph)
- 📄 Biotic resistance enters only as an alternative explanation of the same pattern: the invader did less well where native plants were well developed. — *"the invasive species reached lower success in patches where native plants were well developed"*  
  `fer-H2` · p. 206 [PDF p. 5], Discussion, paragraph 2
- 📄 Authors state that their space-for-time design cannot tell impact from biotic resistance. — *"does not allow concluding whether an invasive species success causes negative impacts on native assemblages"*  
  `fer-H3` · p. 206 [PDF p. 5], Discussion, paragraph 2

### O — Operationalization

- 📄 Design: 16 patches in 8 streams, one patch dominated and one not dominated by U. arrecta per stream; dominance is the grouping factor in paired t-tests. — *"In total 16 patches, which varied in size from approximately 2 to 20 m2, were surveyed"*  
  `fer-O1` · p. 203 [PDF p. 2], Methods
- 📄 Native richness and Shannon diversity from a 1 × 1 m quadrat split into 25 cells; relative abundance = number of cells occupied. — *"calculated Shannon diversity values from the relative abundance of each taxa"*  
  `fer-O2` · p. 204–205 [PDF p. 4], Methods
- 📄 Biomass: all above-water plants in a central 0.25 × 0.25 m square, separated by taxon, dried and weighed. — *"Only material that was above water surface was collected."*  
  `fer-O3` · p. 203 [PDF p. 2], Methods
- 📄 Paired t-tests on taxa richness and biomass (STATISTICA 8); taxa accumulation curves (EstimateS) for sampling sufficiency. — *"we used paired t-tests with dominance or non-dominance of U. arrecta as the grouping factor"*  
  `fer-O4` · p. 205 [PDF p. 4], Methods (end)
- 🧠 ⚠️ My reading: the expert sheet codes the resistance measure as 'Biomass of exotic species', but the paper does not report invader biomass separately; it reports total biomass in dominated patches (mostly mono-specific U. arrecta stands). The sheet also spells the first author 'Fernandez'. — *"The highest values were found in the mono-specific stands of U. arrecta"*  
  `fer-I3` · p. 205 [PDF p. 4], Results

### C — Context

- 📄 Eight sub-tropical streams in northwest Paraná State, Brazil, chosen from 20 visited because they had both patch types close together. — *"We found eight streams which shared both types of patches close to each other"*  
  `fer-C1` · p. 203 [PDF p. 2], Methods, Figure 1 (map, p. 204)
- 📄 Field note: in streams with well-preserved riparian vegetation, U. arrecta was not dominant or absent (data not shown); propagule pressure was not measured. — *"Despite the lack of information on propagule pressure in these streams"*  
  `fer-C2` · p. 207 [PDF p. 6], Discussion, paragraph 6

### E — Evidence

- 📄 Native richness: 3–5 taxa in non-dominated patches; native species absent in 7 of 8 dominated patches; paired t = –7.87, DF = 7, p < 0.001. — *"t = –7.87; DF = 7; p < 0.001"*  
  `fer-E1` · p. 205 [PDF p. 4], Results, Figure 3A (p. 206)
- 📄 Shannon index 0.76–1.33 in non-dominated patches; not computable in 7 of 8 dominated patches (0.8 in the remaining one). — *"Shannon diversity index varied from 0.76 to 1.33 in sites not dominated by U. arrecta."*  
  `fer-E2` · p. 205 [PDF p. 4], Results
- 📄 Total biomass higher in dominated patches (449 ± 218 vs 113 ± 85 gDW/m²; t = 3.98, p = 0.005); native biomass also differed (t = 3.36, DF = 7, p = 0.01). — *"Total biomass difference between dominated and non-dominated locals was highly significant"*  
  `fer-E3` · p. 205 [PDF p. 4], Results, Figure 3B (p. 206)
- 📄 Authors' conclusion: the pattern is most likely impact by the invader, but biotic resistance remains a possible explanation. — *"biotic resistance by native communities could also be an explanation"*  
  `fer-E4` · p. 207 [PDF p. 6], Discussion (conclusion paragraph)
- 🧠 My reading: the data are consistent with biotic resistance but cannot separate it from invader impact (the arrow could point either way), so the evidence is neutral with respect to the hypothesis. This matches the expert verdict 'Undecided'.  
  `fer-I1` · p. 206 [PDF p. 5], Discussion, paragraph 2
- 🧠 ⚠️ Inconsistency in the paper: the Discussion mentions a t-test of Shannon diversity, but Results report no Shannon test, and the index could not be computed in 7 of 8 dominated patches. I treat Shannon as descriptive only. — *"t-test of taxa richness, Shannon diversity and plant biomass"*  
  `fer-I2` · p. 205 [PDF p. 4], Discussion, paragraph 1

## Gu et al. 2014 — E: **supports**

Gu DE, Luo D, Xu M, Ma GM, Mu XD, Luo JR, Hu YC (2014) Species diversity defends against the invasion of Nile tilapia (Oreochromis niloticus). Knowledge and Management of Aquatic Ecosystems 414, 07.
DOI: [10.1051/kmae/2014018](https://doi.org/10.1051/kmae/2014018) · Free PDF: <https://www.kmae-journal.org/articles/kmae/pdf/2014/03/kmae140013.pdf> · Licence: Open access; '© ONEMA, 2014'; no Creative Commons licence stated on the article page. Repository holds links and short quotes only.

Expert sheet (row 71): **Supported** · diversity = Number of native species · resistance = Biomass of exotic species · Experimental / Lab/Field

### H — Hypothesis

- 📄 States biotic resistance as the prediction that more diverse communities resist exotic species. — *"Theory predicts that communities that are more diverse should be more resistant to exotic species"*  
  `gu-H1` · p. 07p1 [PDF p. 1], Abstract
- 📄 Re-scopes the hypothesis from preventing establishment to limiting an invader that is already established (its biomass and growth). — *"affect Nile tilapia populations that have been established"*  
  `gu-H2` · p. 07p3 [PDF p. 3], Introduction (last paragraph)
- 📄 Argues that testing effects on biomass and growth is a valid test of biotic resistance. — *"biomass and growth will also test the theory of biotic resistance"*  
  `gu-H3` · p. 07p2 [PDF p. 2], Introduction, paragraph 2

### O — Operationalization

- 📄 Field predictor: number of fish species identified in the fishery catch per survey and per site. — *"Fishes were then identified and the number of species quantified."*  
  `gu-O1` · p. 07p4 [PDF p. 4], Methods > Experiment 1: Field survey
- 📄 Field response: tilapia weight ratio (tilapia weight / weight of all fish caught) and total tilapia weight, used as biomass proxies; ratio log-transformed and analysed with linear regression. — *"The weight ratio and the total weight of Nile tilapia were used as a proxy of Nile tilapia biomass."*  
  `gu-O2` · p. 07p4 [PDF p. 4], Methods > Experiment 1: Field survey
- 📄 Fish came from commercial fishing (gillnets and shrimp pots, same gear in all surveys); tilapia hybrids were counted as Nile tilapia. — *"such hybrids were counted as Nile tilapia"*  
  `gu-O3` · p. 07p4 [PDF p. 4], Methods > Experiment 1: Field survey
- 📄 Experiment: richness manipulated from 1 (tilapia only) to 5 species using four native carps, in outdoor mesocosms (450 L, each split into three 150 L systems, 20 fish per system), substitutive design, 3 replicates. — *"The experimental design was substitutive"*  
  `gu-O4` · p. 07p4 [PDF p. 4], Methods > Experiment 2: Laboratory experiment
- 📄 Experiment response: relative growth of tilapia over two weeks, (final - initial)/initial weight; compared by one-way ANOVA and linear/logistic regression. — *"The relative growth ((final g – initial g)/initial g) of Nile tilapia"*  
  `gu-O5` · p. 07p4 [PDF p. 4], Methods > Experiment 2: Laboratory experiment
- 🧠 ⚠️ My reading: the weight ratio has native fish in its denominator, so a richer native catch can lower the ratio partly by arithmetic, not only by resisting tilapia. The total-weight result (R² = 0.458) is the cleaner field test.  
  `gu-I2` · p. 07p4 [PDF p. 4], Methods > Experiment 1 (R equation)
- 🧠 ⚠️ Unclear in the paper: it says the design was substitutive (20 fish per system) but also that the number of Nile tilapia was the same in each group. Both cannot hold if the 1-species treatment is tilapia only, so tilapia density may differ between treatments; lower growth with more species could partly reflect less intraspecific competition at low richness. The paper also reports relative growth in 'grams' while Figure 6 shows g/g. — *"the number of Nile tilapia and the total numbers of each species were the same in each group"*  
  `gu-I3` · p. 07p4 [PDF p. 4], Methods > Experiment 2
- 🧠 Expert sheet note: row 71 records only 'Biomass of exotic species' as the resistance measure; the experiment's growth response (a 'Survival, growth, reproduction' measure category in the Hi Knowledge BR panel) is not captured in that row.  
  `gu-I4` · p. Expert sheet, Relevant papers, row 71

### C — Context

- 📄 Five sites on the Pearl River and Jianjiang River systems, Guangdong, South China; 16 surveys between August 2011 and October 2013. — *"Fish were sampled 16 times in all between August 2011 and October 2013."*  
  `gu-C1` · p. 07p3 [PDF p. 3], Methods > Experiment 1, Figure 1 (map)
- 📄 Mesocosms were outdoors and seeded with plankton from a local lake, run April to June 2013 (labelled a 'laboratory experiment'). — *"The mesocosms were placed outside and seeded with algae and zooplankton from a local lake"*  
  `gu-C2` · p. 07p4 [PDF p. 4], Methods > Experiment 2
- 📄 The invader is already established in these rivers; the authors argue abiotic limits (temperature, salinity) are not decisive here. — *"abiotic characteristics are not critical factors determining their invasion success"*  
  `gu-C3` · p. 07p8 [PDF p. 8], Discussion, paragraph 1
- 📄 Authors frame the two parts as two scales: mesocosms as small scale, field survey as large scale. — *"experiments in mesocosms on small spatial scales and field surveys on large spatial scales"*  
  `gu-C4` · p. 07p9 [PDF p. 9], Discussion

### E — Evidence

- 📄 Across the 5 sites (59, 51, 48, 32 and 25 species), tilapia weight ratio fell with species number: F = 254.8, P = 0.001, R² = 0.988. — *"linear regression F = 254.8, P = 0.001"*  
  `gu-E1` · p. 07p6 [PDF p. 6], Results > Experiment 1, Figure 3
- 📄 Across all 16 surveys, weight ratio fell with species number (F = 55.14, P < 0.001, R² = 0.798) and total tilapia catch fell too (F = 11.83, P = 0.004, R² = 0.458). — *"linear regression: F = 55.14, P < 0.001, R2 = 0.798"*  
  `gu-E2` · p. 07p6 [PDF p. 6], Results > Experiment 1, Figures 4 and 5 (on 07p7)
- 📄 Tilapia relative growth declined from 1.98 ± 0.11 (alone) to 0.38 ± 0.05 (5 species); ANOVA F(4,16) = 25.56, P < 0.001; linear regression F = 39.02, R² = 0.673. — *"Species richness had significant negative effects on the growth of Nile tilapia"*  
  `gu-E3` · p. 07p6 [PDF p. 6], Results > Experiment 2, Figure 6 (on 07p8)
- 📄 Authors' conclusion: the study supports biotic resistance. — *"our study supports the theory of"*  
  `gu-E4` · p. 07p1 [PDF p. 1], Abstract (repeated in Discussion, 07p9)
- 🧠 ⚠️ My reading: the 5-site regression (R² = 0.988) rests on 5 points, and sites differ in river, catch size and other unmeasured conditions; the 16 surveys are repeat visits to the same 5 sites, so they are not independent. The paper does not control for site environment in the field analysis. Internal inconsistency: the text on 07p6 pairs Meihua with 59 species and Zhaoqing with 25, but the weight ratios from Figure 2 (Meihua 28.93/51.50 = 0.56; Zhaoqing 4.08/325.93 = 0.0125) sit at about 25 and 59 species in Figure 3. The text list is in reverse order; read literally it would give a positive relationship. I follow the figure.  
  `gu-I1` · p. 07p4–07p6 [PDF p. 4], Methods > Experiment 1; Results

## Leprieur et al. 2008 — E: **contradicts**

Leprieur F, Beauchard O, Blanchet S, Oberdorff T, Brosse S (2008) Fish invasions in the world's river systems: when natural processes are blurred by human activities. PLoS Biology 6(2): e28.
DOI: [10.1371/journal.pbio.0060028](https://doi.org/10.1371/journal.pbio.0060028) · Free PDF: <https://pmc.ncbi.nlm.nih.gov/articles/PMC2225436/pdf/pbio.0060028.pdf> · Licence: Creative Commons Attribution License (stated on p. 404).

Expert sheet (row 95): **Questioned** · diversity = Number of native species · resistance = Number of exotic species · Observational or correlational / Field

Correction: Correction PLoS Biol 6(12): e322, doi:10.1371/journal.pbio.0060322 — only Dataset S1 was wrong; the notice states figures and analyses are not affected.

### H — Hypothesis

- 📄 Defines biotic resistance as species-poor communities hosting more non-native species than species-rich ones, because rich communities are highly competitive. — *"species-poor communities will host more non-native species than species-rich communities"*  
  `lep-H1` · p. 405 [PDF p. 2], Introduction, paragraph 2 (continued)
- 📄 Derives the testable prediction: a negative relationship between native and non-native species richness. — *"a negative relationship is expected between native and non-native species richness"*  
  `lep-H2` · p. 405 [PDF p. 2], Introduction, paragraph 2 (continued)
- 📄 Restricts biotic resistance (and biotic acceptance) to the establishment and spread stages, unlike the human-activity hypothesis, and tests it against two competing hypotheses. — *"address only the establishment and spread stages"*  
  `lep-H3` · p. 404 [PDF p. 1], Introduction, paragraph 2
- 🧠 My reading: this tests resistance as a pattern across regional species pools, not as an interaction inside a local community. The authors themselves link their result to studies that do not find resistance at broad scales. — *"do not report biotic resistance at broad spatial scales"*  
  `lep-I2` · p. 406 [PDF p. 3], Discussion, paragraph 2

### O — Operationalization

- 📄 Response: number of established non-native fish species per river basin; non-native = not historically present and forming self-reproducing populations. — *"that was successfully established, i.e., self-reproducing populations"*  
  `lep-O1` · p. 408 [PDF p. 5], Materials and Methods > Databases
- 📄 Predictor for biotic resistance: number of native fish species per basin (the same variable is also used for the biotic acceptance test). — *"the number of native species and the residuals from a GLM"*  
  `lep-O2` · p. 409 [PDF p. 6], Materials and Methods > Modelling method
- 📄 Controls: GDP, % urban area and population density as surrogates of propagule pressure and disturbance; basin area, altitudinal range and net primary productivity as environmental variables. — *"were used as quantitative surrogates for propagule pressure and habitat disturbance"*  
  `lep-O3` · p. 408 [PDF p. 5], Materials and Methods > Databases
- 📄 Analysis: Poisson GLM of non-native richness on the six other variables, then Spearman correlation of its residuals with native richness; plus hierarchical partitioning of independent effects. 597 of 1,055 basins had all variables. — *"We applied hierarchical partitioning to a subsample of 597 basins"*  
  `lep-O4` · p. 409 [PDF p. 6], Materials and Methods > Modelling method

### C — Context

- 📄 Global dataset: 9,968 fish species in 1,055 river basins covering more than 80% of Earth's surface, compiled from more than 400 sources of complete basin checklists. — *"1,055 basins covering more than 80% of Earth"*  
  `lep-C1` · p. 405 [PDF p. 2], Introduction, paragraph 3
- 📄 River basins are treated as isolated units for fish ('biogeographical islands'), which the authors argue lets natural and human factors be separated. — *"rivers are separated from one another by barriers insurmountable for freshwater fish"*  
  `lep-C2` · p. 405 [PDF p. 2], Introduction, paragraph 3
- 📄 Human and environmental descriptors covary only weakly at the global extent (r < 0.35), which the authors use to separate their effects. — *"we found a weak covariation between environmental and"*  
  `lep-C3` · p. 407 [PDF p. 4], Discussion, paragraph 3, Table S1 (supplement)

### E — Evidence

- 📄 Biotic resistance test: native richness vs residual non-native richness, rs = –0.034, p = 0.400 (n = 597); not significant. — *"was not significant after controlling for the effects of environmental conditions"*  
  `lep-E1` · p. 405 [PDF p. 2], Results, paragraph 2, Table 1 (p. 407), row 'Biotic resistance hypothesis'
- 📄 Hierarchical partitioning: number of native species has an independent effect of 5.16% [3.57; 7.46], against 43.06% for GDP; the three human variables together exceed 70%. — *"The human factors had together the greatest independent effect"*  
  `lep-E2` · p. 405 [PDF p. 2], Results, paragraph 3, Table 2 (p. 407)
- 📄 Authors' conclusion: biotic resistance cannot explain the global pattern; species-rich regional communities are not necessarily a barrier. — *"cannot explain the pattern of fish invasions observed"*  
  `lep-E3` · p. 406 [PDF p. 3], Discussion, paragraph 2
- 🧠 ⚠️ My reading: the hierarchical partitioning says native richness has a small but significant independent effect (the paper states each variable is significant) without giving its sign, while the directional test is null. So 'contradicts' here means 'no predicted negative relationship', not 'positive relationship'. This fits the sheet's definition of Questioned (absence of the suggested relationship). — *"Each variable display a significant independent effect."*  
  `lep-I1` · p. 409 [PDF p. 6], Materials and Methods > Modelling method

## Measurement or meaning?

| ID | Type | Difference | Why |
|---|---|---|---|
| M1 | Measurement only | How native biodiversity is counted | All three estimate the same quantity, native diversity, with different instruments and sampling effort. Swapping one instrument for another changes precision and bias but not what the hypothesis says. The Hi Knowledge scheme codes two of the three as the same category ('Number of native species'). |
| M2 | Measurement only | Which abundance proxy is used for the invader | Weight ratio vs total weight are two proxies for the same thing (invader biomass), and Gu reports that both give the same result. That is a pure measurement difference. |
| M3 | Borderline | Statistical test | Mostly measurement. But Leprieur's residual approach tests a conditional claim ('richness matters once human activity and environment are held constant'), while Gu's raw regressions test an unconditional one. A null partial effect and a strong raw effect can both be true, so the choice of controls moves into meaning. |
| S1 | Changes the meaning | Invasion stage the hypothesis is about | These are three different claims. Biotic resistance to establishment can be false while resistance to growth after establishment is true, and the reverse. Gu explicitly widens the hypothesis to established invaders. |
| S2 | Changes the meaning | What is resisted, and by what unit | 'A rich community suppresses this invader' (Gu, Fernandes) differs from 'rich regions accumulate fewer invaders' (Leprieur). The second includes how many species arrive, which human activity drives, so it is a statement about regional assembly, not local interaction. |
| S3 | Changes the meaning | Spatial scale | The predicted sign of the native–exotic relationship is expected to change with scale (the 'invasion paradox': negative at small scales, often positive at large ones). Gu discusses this explicitly, and Leprieur places its null result among broad-scale studies. Scale here changes the hypothesis's prediction, not just its precision. |
| S4 | Changes the meaning | Causal direction and design | Biotic resistance is a causal claim (diversity causes resistance). Only Gu's experiment fixes the direction. In Fernandes the same pattern is equally consistent with the opposite claim (invader impact), so the study cannot count for or against the hypothesis. That is why E = neutral. |
| S5 | Changes the meaning | Mechanism and rival explanations | How the hypothesis is framed against rivals changes its content. In Leprieur, BR becomes one share of explained variation competing with GDP. In Fernandes it competes with impact. In Gu it stands alone. A 'support' from Gu and a 'contradiction' from Leprieur therefore answer different questions. |

**Takeaway:** The three studies disagree less than their E labels suggest. Gu's support is for local, post-establishment suppression of one invader. Leprieur's contradiction is about global, regional-pool establishment once human pressure is controlled. Fernandes cannot fix the causal direction. The expert scheme's two measure axes capture M1 and M2 but not the stage, unit, scale or causal design (S1 to S5), and those are what decide whether the results really conflict.
