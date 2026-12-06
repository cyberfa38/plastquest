# Pearls Chapter 91 — Basic Statistical Methods: Internal Content Review

Date: 2026-12-06  
Primary source: *Plastic and Reconstructive Surgery Board Review: Pearls of Wisdom*, 3rd edition (2016), Chapter 91, printed pages 853–860.  
Destination: independent **Research & Evidence** flashcard deck; no Study Room lesson exists for this topic and none was created.  
Deck size: **35 cards**.

## Scope and integration
- Added `src/data/pearlsChapter91.ts` with 35 original, paraphrased recall cards.
- Integrated `chapter91Cards` into `src/data/pearlsFlashcards.ts`; canonical chapter sorting remains controlled by `sourceChapter`.
- The deck uses the internal grouping key `lessonId: 'pearls-chapter-91'`, `world: 'Research & Evidence'`, and `topic: 'Basic Statistical Methods'`. This is a deck grouping key, not a claim that a Study Room lesson exists.
- No Study Room lesson, lesson section, objective, Knowledge Check, progression, XP or navigation was created or modified.

## Card coverage
1. Descriptive statistics and central tendency: mean, median, mode, skewed data.
2. Dispersion and precision: SD, SE, range and IQR.
3. Variable types and selection of statistical methods.
4. Parametric assumptions and test-selection framework.
5. Independent and paired t-tests.
6. Mann–Whitney U and Wilcoxon signed-rank tests.
7. ANOVA, Kruskal–Wallis and repeated-measures analysis.
8. Chi-square, Fisher exact and paired categorical data considerations.
9. P-value interpretation, statistical versus clinical significance, confidence intervals and null values.
10. Correlation, Pearson/Spearman, linear/logistic regression and coefficient interpretation.
11. Type I/II errors, power and sample-size planning.
12. Evidence-based medicine and limitations of rigid evidence hierarchies.
13. Sensitivity, specificity, PPV/NPV and prevalence.
14. Selection bias, confounding, measurement/recall bias and lead-time bias.

## Accuracy safeguards
- A P value is defined conditionally under the null hypothesis and statistical model; it is not the probability that the null hypothesis is true or that the result occurred “by chance”.
- A frequentist 95% confidence interval is interpreted through long-run coverage, not as a 95% posterior probability for the fixed parameter in the observed interval.
- Statistical significance is distinguished from clinical importance; effect magnitude, precision and patient relevance remain central.
- Test selection considers the research question, outcome scale, number of groups, paired/independent structure, distribution, assumptions and need for covariate adjustment.
- Parametric methods are not reduced to “continuous = parametric”; ordinal and continuous data may require different approaches depending on design and assumptions.
- Mann–Whitney U is described as a rank-distribution comparison, not automatically as a median comparison.
- Chi-square/Fisher selection is based on expected cell counts and design; paired binary outcomes may require McNemar’s test.
- Non-significant results are not treated as proof of no effect; power and confidence intervals are considered.
- Predictive values are identified as prevalence-dependent, unlike sensitivity and specificity.
- Correlation is not interpreted as causation; regression adjustment is not claimed to eliminate unmeasured confounding.
- Evidence hierarchies are not treated as absolute: the clinical question, risk of bias, precision, consistency and applicability matter.

## Integration and duplication QA
- 35 rows; each card has a unique `pearls:ch91:` ID.
- Each card carries Pearls chapter/page provenance and the internal `source-extracted` status.
- No Study Room Knowledge Check questions were converted into cards.
- No Study Room lesson content or curriculum structure was changed.
- The standalone deck is discoverable through the existing flashcard grouping fields (`world` and `topic`); it is not routed to a Study Room lesson.
- Final repository-wide duplicate and build/worker checks are required before formal closure.

## Source alignment
- Pearls of Wisdom, 3rd ed. (2016), Chapter 91, pp. 853–860.
- University of Sheffield, MASH, “Choosing a Hypothesis Test” (updated 2026): https://sheffield.ac.uk/mash/stats-resources/choosing
- Song JW, Chung KC. “How to choose and interpret a statistical test? An update for budding researchers.” 2021. PMCID: PMC8483143. https://pmc.ncbi.nlm.nih.gov/articles/PMC8483143/
- Kim HY. “Statistical notes for clinical researchers: Choosing the right statistical test.” 2015. PMCID: PMC2996580. https://pmc.ncbi.nlm.nih.gov/articles/PMC2996580/
- Cochrane/AHRQ, taxonomy of core biases: https://www.ncbi.nlm.nih.gov/books/NBK91433/table/cerguidebias.t2/
- American Statistical Association, “Statement on p-Values: Context, Process, and Purpose” (2016): https://www.tandfonline.com/doi/full/10.1080/00031305.2016.1154108
- NCBI Bookshelf, “Understanding Biostatistics Interpretation”: https://www.ncbi.nlm.nih.gov/sites/books/NBK431056/

Cards remain `source-extracted`; independent specialist sign-off is not claimed.
