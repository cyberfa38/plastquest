# Pearls Chapter 66 — Congenital Ear Deformities: Internal Content Review

**Status:** Integrated; source-extracted.  
**Primary source:** *Plastic & Reconstructive Surgery Board Review: Pearls of Wisdom*, 3rd ed., Chapter 66, pp. 635–641 (2016).  
**Deck:** `src/data/pearlsChapter66.ts`  
**Index:** `src/data/pearlsFlashcards.ts`  
**Learner-facing source attribution:** Hidden; source provenance remains in card metadata.

## Scope and output

- Created **33 original cards** in Pearls chapter order.
- Coverage includes: first- and second-arch hillock derivatives; external auditory meatus origin; auricular dimensions and growth; vascular supply and sensory innervation; microtia and syndromic associations; microtia timing and staged reconstruction; costal-cartilage harvest and morbidity; temporoparietal fascia coverage; porous polyethylene; aural atresia and hearing rehabilitation; prominent ear components; neonatal moulding; antihelical and conchal correction; Mustardé and Furnas principles; otoplasty complications; cryptotia; constricted ear; Stahl ear.
- Cards are paraphrased recall prompts with clinically useful explanations, not copied source Q&A.
- Existing Study Room lessons were inspected and used only as destinations: `microtia-assessment-and-auricular-reconstruction`, `prominent-ear-assessment-and-otoplasty`, and `head-neck-ear-reconstruction`.
- Section IDs were checked against the current lesson source. No Study Room lesson, section prose, checkpoint, MCQ, route, XP or progression logic was modified.
- Stable IDs use `pearls:ch66:`; every card retains source chapter and printed page provenance.

## Clinical/editorial safeguards

1. **Embryology:** The six-hillock model is presented as the traditional examination framework, not as a complete explanation of auricular morphogenesis. The external auditory meatus is correctly separated as a first-cleft derivative.
2. **Microtia pathogenesis:** Stapedial artery disruption is labelled as a historical proposed mechanism, not a proven universal cause.
3. **Growth and dimensions:** The chapter's adult measurements and growth estimate are framed as reference values, not operative targets or rigid timing rules.
4. **Reconstruction timing:** Historical fixed age recommendations are replaced with a patient-specific decision based on donor cartilage availability, auricular size, psychosocial readiness, hearing needs and family preference. Contemporary craniofacial microsomia guidance notes that autologous rib reconstruction is often feasible from around 8 years, while alloplastic timing is different and depends on the individual.
5. **Autologous reconstruction:** Framework construction, vascularised soft-tissue coverage and later ear elevation are distinguished. Rib levels are given as common source-derived donor segments, not mandatory in every case.
6. **Alloplastic reconstruction:** The benefits of avoiding rib harvest are balanced against exposure/infection risks and the requirement for robust vascularised coverage.
7. **Aural atresia:** Jahrsdoerfer scoring is described as a predictor supporting candidacy, not a substitute for audiology, imaging and multidisciplinary assessment. Hearing-device sequencing is no longer presented as a universal “after reconstruction only” rule.
8. **Ear moulding:** The textbook's 3–6 month window is not repeated as a guaranteed therapeutic window. A 2024 systematic review supports early initiation in the first weeks; a 2025 retrospective analysis reported highest efficiency when treatment began within 21 days while selected deformities may still respond later.
9. **Otoplasty:** Antihelical fold recreation and conchal setback are treated as distinct deformity targets. The cards explain how overcorrection, suture failure and meatal distortion arise.
10. **Classification:** Cryptotia, constricted ear and Stahl ear are described by their structural features and the need to address skin deficiency where relevant.

## Contemporary cross-check sources

- European Guideline on Craniofacial Microsomia, chapter 5.4 (Microtia): treatment selection should reflect patient/family preferences, psychosocial development, donor cartilage availability and multidisciplinary planning. https://doi.org/10.1097/SCS.0000000000006691
- Sulibhavi A, Reddy SP, Butts SC, Schmalbach CE. *Ear Molding in Children—Timing, Technique, and Follow-up: A Systematic Review.* Facial Plast Surg Aesthet Med. 2024;26(6):730–739. DOI: 10.1089/fpsam.2023.0321. https://pubmed.ncbi.nlm.nih.gov/38963392/
- Liu L, et al. *Efficacy Analysis of Ear Molding Correction for Congenital Auricular Deformities at Different Ages.* Aesthetic Plastic Surgery. 2025. https://pubmed.ncbi.nlm.nih.gov/40970950/
- *Integrated microtia and aural atresia management.* Frontiers in Surgery. 2022. https://pmc.ncbi.nlm.nih.gov/articles/PMC9831057/
- Vella JB. *Pediatric Otoplasty and Auricular Molding.* Facial Plast Surg Clin North Am. 2024;32(1):95–103. DOI: 10.1016/j.fsc.2023.07.006. https://pubmed.ncbi.nlm.nih.gov/37981420/

## Quality checks completed before CI

- 33 card IDs are unique and use the Chapter 66 prefix.
- All cards carry source chapter 66 and printed page provenance within pp. 635–641.
- All cards are integrated into the central Pearls flashcard index, which sorts by source chapter.
- Existing destination section IDs were verified against the current lesson files.
- No new Study Room content or progression logic was introduced.
- Cards remain `source-extracted`; this internal editorial review is not represented as external specialist approval.

## Remaining release gate

Verify `npm install`, `npm run build` and `npm run worker:check` on the final integrated commit. Record any future specialist review separately from source extraction.
