# Gynecomastia — Source and Structure Review

**Review date:** 2026-12-05  
**Study Room position:** Breast, after Breast Reduction and before Breast Cancer  
**Lesson:** `src/LearningEngine/gynecomastiaLesson.ts`  
**Status:** Source-inspected/source-mapped; independent specialist clinical validation remains pending.

## Sources inspected

1. Jeffrey E. Janis, *Essentials of Plastic Surgery*, 3rd ed. (2022), Chapter 55: Gynecomastia, pp. 753–762 — primary teaching source.
2. Alex P. Jones and Jeffrey E. Janis, *Essentials of Plastic Surgery: Q&A Companion*, 2nd ed. (2023), Chapter 55, pp. 499–507 — supporting questions and explanations.
3. *Plastic and Reconstructive Surgery Board Review: Pearls of Wisdom* (2016), Chapter 27: Gynecomastia, pp. 231–238 — supplementary board-review source.
4. UEMS European Training Requirements for PRAS, Version 2/2024, Breast Surgery, pp. 34–37 — competency mapping.
5. The 2014 *Plastic Surgery Case Review: Oral Board Study Guide* was not mapped as a direct source for this topic; no directly relevant chapter/case was established in this review.

## Structure and registration

- Confirmed the visible App order: Breast reduction → **Gynecomastia** → Breast cancer.
- Confirmed import/rendering in `src/App.tsx`, search registration in `src/data/lessonSearchIndex.ts`, and the curriculum node in `src/data/sourceCrosswalk.ts`.
- Confirmed **16 teaching sections and 16 independent section-level Knowledge Check checkpoints**. All checkpoint prompts are unique.
- Confirmed **20 final MCQs**, IDs `gy-q1`–`gy-q20`, each with five options, a valid correct-answer index, answer and explanation.
- Section-level checkpoints and final MCQs remain separate. Some cover the same core concepts by design (true vs pseudo, investigations, IMF disruption, saucer deformity, haematoma); no duplicate exact prompts were found.
- Added missing Pearls Chapter 27 source metadata to the lesson and source crosswalk, and updated `lastReviewed` to 2026-12-05.
- No teaching prose, checkpoint wording/answers, final MCQs, options, correct indices or explanations were changed in this audit.

## Clinical/source alignment

### Confirmed strengths

- Correct distinction between true glandular gynecomastia and pseudogynecomastia; mixed cases are acknowledged.
- Focused history includes onset, duration, drugs, supplements, anabolic steroids, substances, reproductive history and systemic symptoms.
- Examination includes both breasts, red flags, axilla when suspicious, testes and secondary sexual characteristics.
- Investigations are targeted. Janis explicitly states that routine radiology is unnecessary in most cases; mammography/biopsy are for suspicious breast findings, and testicular ultrasound is indicated for prepubertal bilateral disease, under-virilisation or a testicular mass.
- The lesson appropriately avoids indiscriminate endocrine panels and testicular ultrasound in every uncomplicated adult.
- Observation of typical new-onset cases and reduced regression after prolonged fibrotic disease are represented.
- Classification is used as a communication/planning aid, not a substitute for examination.
- Treatment selection separates liposuction, residual gland excision, skin excision and NAC repositioning. Severe skin excess is not treated as a liposuction-only problem.
- The subareolar tissue-preservation principle to avoid saucer deformity, and the importance of haematoma prevention, are represented.
- UEMS mapping appropriately covers aetiology, presentation, management, complications, assessment, investigation and excision with appropriate liposuction.

### Nuances and recommendations

1. **Pearls Chapter 27 vs current teaching:** Pearls contains older categorical statements (e.g. fixed minimum duration before surgery and discouraging Wise-pattern use). Janis supports individualised options, including skin excision and NAC repositioning for severe skin excess. The lesson correctly avoids importing rigid historical rules.
2. **Classification systems:** Simon, UTSW and McMaster are named, but their exact grading criteria are not fully reproduced. This is acceptable for a concise overview; consider a comparative table if a deeper specialist-level layer is desired.
3. **Medical therapy:** The lesson correctly limits medical therapy to selected recent painful pubertal cases under specialist direction. Do not imply that SERMs are routine or universally effective.
4. **Cancer risk:** The lesson appropriately distinguishes uncomplicated gynecomastia from independent risk factors such as Klinefelter syndrome and family/genetic risk.
5. **Imaging:** Preserve the current targeted approach. A suspicious eccentric/hard mass or nipple/skin change should enter a male breast cancer diagnostic pathway; routine imaging for every patient is not supported.
6. **Liposuction modality:** SAL, PAL and UAL are options selected by tissue characteristics and surgeon experience. Older Pearls claims about UAL as a near-universal primary modality should not override Janis's individualised approach.
7. **Male chest anatomy:** The NAC size and sternal-notch-to-nipple distance are approximate descriptive averages, not operative targets or universal measurements.
8. **Haematoma:** The lesson identifies haematoma as the key early complication and covers prevention. Ensure future refinements retain prompt recognition and evacuation when clinically indicated.
9. **Checkpoint/MCQ overlap:** Some final questions revisit section checkpoint concepts. No exact duplicates exist; any attempt to increase assessment variety should be a separate authorised editorial pass.

## Corrections made

- Added the previously missing supplementary Pearls of Wisdom Chapter 27 (pp. 231–238) source metadata to the lesson and sourceCrosswalk.
- Updated the review date.
- No medical teaching or assessment answer was changed because this source review did not establish a definite clinical error requiring correction.

## Conclusion

The lesson is broadly aligned with the inspected Janis primary chapter, Q&A Companion, Pearls supplementary material and UEMS 2024 competencies. It presents a clinically sensible targeted work-up and anatomy-driven treatment selection. The main opportunities are deeper classification comparison and optional assessment diversification. Independent specialist clinical sign-off remains outstanding.
