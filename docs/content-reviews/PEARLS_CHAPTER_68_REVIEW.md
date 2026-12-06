# Pearls Chapter 68 — Congenital Breast: Internal Content Review

**Status:** Integrated; source-extracted.  
**Primary source:** *Plastic & Reconstructive Surgery Board Review: Pearls of Wisdom*, 3rd ed., Chapter 68, pp. 649–655 (2016).  
**Deck:** `src/data/pearlsChapter68.ts`  
**Index:** `src/data/pearlsFlashcards.ts`  
**Learner-facing source attribution:** Hidden; provenance remains in card metadata.

## Scope and output

- Added **35 original cards** spanning breast embryology and hormonal development; gynecomastia; juvenile/virginal hypertrophy; giant fibroadenoma; accessory nipple and breast tissue; amastia, amazia and athelia; Poland syndrome; tuberous breast; unilateral hypoplasia; synmastia; and congenital reconstruction timing/counselling.
- Gynecomastia cards map to existing sections in `gynecomastia`; congenital anomaly cards map to existing sections in `congenital-breast-deformities`; embryology cards map to `breast-anatomy-embryology`.
- Only existing lesson section IDs were used. No Study Room lesson, lesson prose, checkpoint, MCQ, route, XP or progression logic was created or modified.
- Stable IDs use `pearls:ch68:`; every card stores source chapter and printed-page provenance.

## Clinical/editorial safeguards

1. **Gynecomastia is a diagnosis with a differential.** Cards distinguish glandular gynecomastia from pseudogynecomastia and suspicious eccentric masses. Genital examination is retained as an essential part of assessment.
2. **Investigations are targeted.** Hormonal panels and breast/testicular imaging are selected according to age, history and examination; they are not described as universal tests for every uncomplicated presentation.
3. **Medication lists are modernised.** Rather than reproduce a long historical drug list without context, cards emphasise medication classes and commonly relevant examples. Essential drugs should not be stopped without the prescriber.
4. **Timing is individualised.** The Pearls natural-history estimate and observation period are identified as source-era guidance. Contemporary SIAMS guidance supports case-by-case observation of new pubertal gynecomastia, often up to two years, and at least six months after resolution of secondary causes before elective treatment is considered. Significant psychosocial burden can alter the discussion.
5. **Cancer-risk language is qualified.** Klinefelter syndrome is identified as a risk factor, but the historical “20-fold” estimate is not repeated as a universal individual risk. A suspicious mass still requires standard diagnostic assessment.
6. **Surgical options are not dogmatic.** Liposuction may not remove dense glandular tissue. Skin excision and NAC repositioning are selected according to deformity; the source-era blanket prohibition of Wise-pattern mastopexy is not repeated as an absolute rule.
7. **Juvenile hypertrophy is growth-sensitive.** Reduction mammoplasty may recur if breast development continues. Timing balances growth, symptoms and psychosocial morbidity; no fixed age is prescribed.
8. **Adolescent breast masses need diagnostic care.** Rapid growth should prompt appropriate imaging and tissue assessment; giant fibroadenoma is not assumed without excluding other lesions. Preserve the developing breast bud.
9. **Accessory tissue is distinguished by anatomy.** Polythelia means accessory nipple; polymastia means accessory glandular tissue. Historical routine excision before puberty is not presented as mandatory.
10. **Associated anomalies are assessed selectively.** Poland syndrome requires a broad chest-wall and upper-limb examination. CT/MRI/ultrasound should answer a specific anatomical planning question; routine imaging or renal screening is not implied for every isolated accessory nipple.
11. **Poland reconstruction is anatomy-led.** The ipsilateral latissimus may be hypoplastic or absent. Reconstruction may address skeletal stability, soft-tissue contour and breast volume, but not every patient needs all components.
12. **Classification systems are not merged.** The traditional three-type tuberous-breast scheme is identified as source-era; Meara and other classifications use different criteria.
13. **Reconstruction timing is not tied to a fixed age.** Development, psychosocial burden, anatomy, pregnancy/breastfeeding goals and likely need for revision are considered.

## Contemporary cross-check

- Pozza C, Selice R, Barbonetti A, et al. *Management of gynecomastia in adolescence and adults: the clinical practice guidelines from the Italian Society of Andrology and Sexual Medicine (SIAMS).* Journal of Endocrinological Investigation. Published 8 June 2026. DOI: 10.1007/s40618-026-02915-2. PMID: 42258023. https://pubmed.ncbi.nlm.nih.gov/42258023/
- SIAMS 2026 guideline recommendations on evaluation, testicular ultrasound, observation, secondary causes and surgery: https://www.siams.info/wp-content/uploads/2025/10/management-of-gynecomastia-in-adolescence-and-adults-the-clinical-practice-guidelines-from-the-italian-society-of-andrology-and-sexual-medicine-siams.pdf
- UEMS ETR PRAS Version 2/2024, Breast Surgery competencies, pp. 34–37 (used for competency mapping; no additional Study Room content created).
- Existing PLASTQUEST congenital breast and gynecomastia lesson sections were inspected for accurate mapping; their content was not modified.

## Quality checks

- 35 unique card IDs, all with Chapter 68 provenance and printed pages within pp. 649–654.
- All cards integrated into the central Pearls flashcard index and remain sorted by source chapter.
- Destination lesson IDs and section IDs were checked against the current repository.
- No Study Room content or progression logic was changed.
- Cards remain `source-extracted`; this review is not represented as independent specialist sign-off.

## Release gate — passed

The final integrated Chapter 68 commit passed `npm install`, `npm run build` and `npm run worker:check` in GitHub Actions run [#3268](https://github.com/cyberfa38/plastquest/actions/runs/47664613805).
