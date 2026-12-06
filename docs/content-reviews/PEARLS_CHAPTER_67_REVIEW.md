# Pearls Chapter 67 — Congenital Nevi / Tissue Expansion: Internal Content Review

**Status:** Integrated; source-extracted.  
**Primary source:** *Plastic & Reconstructive Surgery Board Review: Pearls of Wisdom*, 3rd ed., Chapter 67, pp. 643–647 (2016).  
**Deck:** `src/data/pearlsChapter67.ts`  
**Index:** `src/data/pearlsFlashcards.ts`  
**Learner-facing source attribution:** Hidden; provenance remains in card metadata.

## Scope and output

- Created **31 original cards**: 16 congenital melanocytic naevus cards and 15 tissue-expansion cards.
- CMN coverage: definition and projected adult size; histology; risk counselling; surveillance; biopsy red flags; neurocutaneous melanosis; MRI selection; naevus of Ota; indications and limitations of excision; staged reconstruction; superficial destructive treatment limitations.
- Tissue-expansion coverage: like-for-like reconstruction; mechanical creep and biological response; vascular adaptation; epidermal/dermal changes; anatomical applications; contraindications; staged-treatment disadvantages; incision and pocket planning; expansion timing and clinical endpoints; complications and exposure management.
- Mapped to existing `giant-congenital-melanocytic-nevus-assessment-and-reconstruction`, `skin-soft-tissue-congenital-melanocytic-nevi`, and `foundations-tissue-expansion` lessons using verified section IDs only.
- No Study Room lesson, section prose, checkpoint, MCQ, route, XP or progression logic was modified.
- Stable IDs use `pearls:ch67:`; every card stores chapter and printed-page provenance.

## Clinical/editorial safeguards

1. **Classification systems differ.** The source-era >20 cm giant-naevus threshold is labelled as the traditional Pearls convention. Contemporary systems subdivide large and giant CMN differently; cards require the classification system and projected adult size to be stated.
2. **Risk is phenotype-dependent.** No single historical lifetime melanoma percentage is repeated as universal. Size, number of CMN, satellite naevi and distribution affect risk, and published estimates vary.
3. **Excision does not abolish melanoma risk.** Melanoma may arise at extracutaneous sites or from residual naevus cells. Surgery is not presented as proven prophylaxis for all benign large CMN.
4. **MRI is risk-based.** The cards do not imply that every child with one CMN requires routine brain/spine MRI. High-risk phenotypes and neurological symptoms warrant a specialist pathway; timing and screening criteria vary.
5. **Biopsy is targeted.** New or rapidly enlarging nodules, focal firmness, ulceration, bleeding, persistent pain or disproportionate growth prompt assessment. Benign proliferative nodules can occur, so change is not equated automatically with melanoma.
6. **Superficial destructive treatments are not oncological clearance.** Laser, dermabrasion and curettage may reduce superficial pigment or bulk but may leave deep naevus cells and do not eliminate risk.
7. **Tissue-expansion terminology is separated.** Mechanical creep is distinguished from longer-term biological growth and matrix remodelling.
8. **Tissue response is described accurately.** Epidermal thickening, dermal thinning and possible atrophy of underlying fat/muscle are included; the vascular response does not guarantee safety from pressure-related ischaemia.
9. **Contraindications are contextualised.** Open infection, open wounds and proximity to malignancy are treated as major contraindications; grafted, irradiated or poorly compliant tissue is identified as high risk rather than an absolute rule in every context.
10. **Exposure management is not oversimplified.** Removal is often required, while immediate replacement or completion of expansion is presented only as selected specialist exceptions.
11. **Complication risk is evidence-updated.** A 2025 meta-analysis identified lower-limb site, burn reconstruction and myelomeningocele as risk factors for premature expander removal; these are not generalised to every anatomical region.

## Contemporary cross-check sources

- Mologousis MA, Tsai SY-C, Tissera K, et al. *Updates in the Management of Congenital Melanocytic Nevi.* Children. 2024;11(1):62. DOI: 10.3390/children11010062. https://pmc.ncbi.nlm.nih.gov/articles/PMC10814732/
- *Congenital melanocytic naevi.* 2025 review of the Dutch multidisciplinary guideline and risk-based follow-up. DOI: 10.1002/jvc2.70079. https://onlinelibrary.wiley.com/doi/full/10.1002/jvc2.70079
- *Congenital melanocytic nevi and risk of melanoma.* Clinics in Dermatology. 2025;43(3):378–384. DOI: 10.1016/j.clindermatol.2024.09.004. https://pubmed.ncbi.nlm.nih.gov/39304091/
- Jiang M, Liu X, Li D, et al. *Risk factors for complications of tissue expansion: An updated systematic review and meta-analysis.* Surgery. 2025;181:109282. DOI: 10.1016/j.surg.2025.109282. https://pubmed.ncbi.nlm.nih.gov/40086105/
- American Academy of Pediatrics. *Care of Congenital Melanocytic Nevi in Newborns and Infants: Review and Management Recommendations.* Pediatrics. 2021. https://pubmed.ncbi.nlm.nih.gov/34845496/

## Quality checks completed before CI

- 31 card IDs are unique and use the Chapter 67 prefix.
- Every card carries source chapter 67 and printed page provenance within pp. 643–647.
- Cards are integrated into the central Pearls flashcard index and remain sorted by source chapter.
- Existing destination section IDs were verified against the current lesson files.
- No Study Room content or progression logic was changed.
- Cards remain `source-extracted`; this internal review is not represented as independent specialist sign-off.

## Remaining release gate

Verify `npm install`, `npm run build` and `npm run worker:check` on the final integrated commit.
