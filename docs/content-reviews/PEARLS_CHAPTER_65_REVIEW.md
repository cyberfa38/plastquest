# Pearls Chapter 65 — Orthognathic Surgery: Internal Content Review

**Status:** Integrated; source-extracted.  
**Primary source:** Lin SJ, Hijjawi JB, eds. *Plastic & Reconstructive Surgery Board Review: Pearls of Wisdom*, 3rd ed., Chapter 65, pp. 625–634 (2016).  
**Deck:** `src/data/pearlsChapter65.ts`  
**Index:** `src/data/pearlsFlashcards.ts`  
**Learner-facing source attribution:** Hidden. Provenance remains in card metadata.

## Scope and output

- Created **35 original flashcards** in the printed Pearls chapter sequence.
- Coverage: purpose and indications; osteotomy families; skeletal patterns; dentofacial assessment; treatment records; cephalometric landmarks and interpretation; prediction tracing; vertical and sagittal deformities; SARPE; cleft-related maxillary hypoplasia; Le Fort I perfusion and bleeding; mandibular osteotomy complications; genioplasty; skeletal maturity; nasal effects; TMJ/condylar issues; multidisciplinary planning.
- Cards are original, concise recall prompts with a clinical explanation. They are selective study aids, not a reproduction of the source question bank.
- No dedicated orthognathic Study Room lesson was identified. The deck uses the standalone `pearls-chapter-65` destination; the Facial Analysis and Genioplasty lessons were not treated as substitutes for a complete orthognathic curriculum.
- No Study Room lesson, checkpoint, MCQ, route, XP or progression logic was modified.
- IDs use the stable `pearls:ch65:` prefix. Source chapter and printed pages are stored internally on every card.

## Clinical/editorial safeguards

1. **Skeletal class is not a jaw-specific diagnosis.** A Class II or III relationship must be decomposed into maxillary, mandibular or bimaxillary contributions; vertical and transverse dimensions also matter.
2. **Cephalometric values are not universal cut-offs.** SNA, SNB and ANB are described by what they measure. Cranial-base inclination, vertical pattern, dentoalveolar compensation and individual variation affect interpretation.
3. **Facial proportions are descriptive.** Meso-/brachy-/dolichocephalic labels and facial thirds are not rigid aesthetic targets.
4. **Skeletal maturity is not an age-only decision.** Historical sex-specific ages and wrist-radiograph rules are not presented as universal clearance criteria. Growth stability must be assessed in context.
5. **Distraction is not prescribed by a fixed advancement threshold.** The cleft-related card frames it as a selective option when the scarred soft-tissue envelope limits acute advancement. It does not repeat Chapter 64's general distraction biology or activation protocol.
6. **Maxillary perfusion is collateral and multifactorial.** A 2026 systematic review found that isolated descending palatine artery injury did not consistently explain ischaemic outcomes. The card emphasises preservation of the overall vascular and soft-tissue envelope rather than a single-vessel rule.
7. **Third-molar timing is individualised.** The old fixed 9–12-month extraction interval is not reproduced as a universal recommendation.
8. **TMJ disease requires diagnosis-specific planning.** The source's case-specific joint replacement example is not generalised to all patients with condylar resorption.
9. **Cleft maxillary advancement includes speech risk.** Pre- and postoperative speech/velopharyngeal assessment is included for patients at risk; this is supported by contemporary cleft-care parameters.
10. **Nasal and occlusal changes are assessed, not assumed.** The cards focus on preoperative counselling and intraoperative checks rather than guaranteeing a specific outcome.

## Contemporary cross-check sources

- American Association of Oral and Maxillofacial Surgeons. *Criteria for Orthognathic Surgery* (Clinical Paper, 2024). Primary treatment goal: correction of the underlying skeletal deformity to improve form and function; soft-tissue changes are consequential outcomes. https://aaoms.org/wp-content/uploads/2024/04/ortho_criteria.pdf
- American Cleft Palate-Craniofacial Association. *Parameters of Care* (2024), Longitudinal Evaluation and Care. Supports coordinated orthodontic/surgical planning using facial photographs, panoramic imaging or CBCT, cephalometric analysis and dental models/virtual planning; recommends speech evaluation around maxillary advancement for patients at increased risk of postoperative VPD. https://iskraglobal.org/wp-content/uploads/2025/07/2024-ACPA_ParametersOfCare_Final-compressed.pdf
- Lee C-W, Hwang S-Y, Esmaeili L, et al. *Maxillary avascular necrosis after Le Fort I osteotomy: a systematic review of ischemic complications.* Maxillofacial Plastic and Reconstructive Surgery. 2026;48:23. https://doi.org/10.1186/s40902-026-00523-x
- *Le Fort Osteotomy.* StatPearls / NCBI Bookshelf. Updated anatomical review of maxillary blood supply and posterior vascular risk. https://www.ncbi.nlm.nih.gov/books/NBK564372/

## Quality checks completed before CI

- 35 card IDs are unique and use the Chapter 65 prefix.
- Every card carries source chapter 65 and printed page provenance within pp. 625–634.
- Cards are included in the central Pearls flashcard index and remain sorted by `sourceChapter`.
- No new Study Room content or unrelated lesson mapping was introduced.
- Source review status remains `source-extracted`; this internal editorial cross-check is not represented as external specialist sign-off.

## Remaining release gate

Run and verify `npm install`, `npm run build` and `npm run worker:check` on the final integrated commit. Any later clinical review should be recorded separately from source extraction.
