# Mastopexy — Source and Quality Review

**Date:** 2026-12-05  
**Lesson:** `src/LearningEngine/mastopexyLesson.ts`  
**Status:** Source-inspected and source-mapped. Independent specialist clinical validation remains pending.

## Sources inspected

1. **Janis, Essentials of Plastic Surgery, 3rd ed. (2022), Chapter 52: Mastopexy, pp. 710–727.** Primary teaching source for ptosis assessment/classification, measurements, expectations, skin patterns, periareolar/vertical/Wise techniques, parenchymal support, post-weight-loss/explantation considerations, complications and outcomes.
2. **Jones & Janis, Essentials of Plastic Surgery: Q&A Companion, 2nd ed. (2023), Chapter 52, pp. 476–485.** Case-based reinforcement for pseudoptosis, skin-pattern selection, vertical techniques, wound complications, tuberous breast differentiation and post-weight-loss decision-making.
3. **Plastic and Reconstructive Surgery Board Review: Pearls of Wisdom, Chapter 28: Breast Reduction and Mastopexy, pp. 239–245.** Supplementary board-review source; this combined chapter is not the primary source for every lift-specific detail.
4. **Plastic Surgery Case Review: Oral Board Study Guide (2014), Chapter 28: Mastopexy/Augmentation, pp. 119–122.** Case-based source for ptosis work-up, Regnault assessment, skin-pattern options, NAC pedicle preservation, combined/staged augmentation-mastopexy and consent. Historical screening thresholds are not adopted as current universal rules.
5. **UEMS European Training Requirements for PRAS, Version 2/2024, Breast Surgery, pp. 30–31 and 36–37.** Maps breast aesthetic assessment, history/examination, planning and consent, knowledge of reduction/mastopexy patterns, periareolar/vertical/Wise-pattern mastopexy and advanced asymmetric/revision procedures. UEMS specifies competencies, not one mandatory technique or pedicle.

## Existing lesson structure and integrity

- 17 teaching sections and 17 independent section-level Knowledge Check checkpoints.
- 20 final single-best-answer MCQs (`mp-q1`–`mp-q20`), each with five options and a valid correct-answer index.
- No duplicate checkpoint prompts or duplicate final question IDs.
- Confirmed direct import/rendering in `src/App.tsx`, inclusion in `src/data/lessonSearchIndex.ts`, and visible Breast curriculum order.
- Section checkpoints remain separate from the final MCQ bank.
- No teaching prose, checkpoint, final MCQ, option, correct index or explanation was changed. Only source metadata and curriculum source mapping were completed.

## Content alignment confirmed

Goals and limits of mastopexy; Regnault framework; history, upright examination, measurements, photographs and asymmetry; periareolar, vertical and Wise-pattern selection; parenchymal reshaping/support; post-weight-loss contour and lateral rolls; T-junction problems, haematoma, altered sensation, asymmetry, high-riding NAC and recurrent ptosis; augmentation-mastopexy mechanics/staging; psychological suitability, consent and follow-up.

## Findings and recommendations — no teaching changes made

1. **Regnault boundary wording:** the lesson table describes pseudoptosis as NAC “at or above” the IMF, while grade I is NAC “at” the IMF. Clarify pseudoptosis as NAC above the IMF with glandular tissue descending below it; grade I remains NAC at the IMF.
2. **NAC pedicle/perfusion:** pedicle selection and preservation are mentioned, but a dedicated synthesis of prior scars/operations, pedicle choice, blood-supply preservation, undermining/tension and signs of NAC compromise would strengthen operative planning. The 2014 Case Review stresses maintaining a pedicle and conservative superficial undermining. Do not present one pedicle as universally preferred.
3. **Sensory and lactational counselling:** altered sensation and breastfeeding are mentioned, but the uncertainty, effect of prior surgery and potential duct/pedicle disruption could be explained more operationally.
4. **Pseudoptosis management:** correctly represented. When volume and NAC position are satisfactory, an IMF wedge excision may avoid unnecessary NAC transposition; the Q&A Companion supports this.
5. **Post-weight-loss assessment:** appropriately includes lateral chest rolls, loss of lateral curvature, deflation and skin quality rather than focusing on ptosis alone.
6. **Combined augmentation-mastopexy:** correctly distinguished from isolated mastopexy. The 2014 chapter is mainly a combined-procedure case and is contextual support, not a universal current staging rule.
7. **Historical rules:** do not adopt 2014 age-based mammography thresholds or fixed staging intervals as universal rules; use current local screening guidance and individual risk assessment.
8. **Technique selection:** no single skin pattern or pedicle is universally best; selection depends on ptosis, skin excess, tissue quality, NAC movement, desired shape, prior surgery and surgeon expertise.

## Metadata and registration updates

- Corrected Q&A Companion Chapter 52 page range to pp. 476–485.
- Added Pearls of Wisdom Chapter 28 (pp. 239–245) and Case Review 2014 Chapter 28 (pp. 119–122) as supporting sources.
- Expanded UEMS mapping to technical skills on pp. 36–37, alongside assessment/planning on pp. 30–31.
- Updated the Mastopexy source mapping and competency checklist in `src/data/sourceCrosswalk.ts`.
- Updated lesson review date to 2026-12-05.
- No clinical teaching content or question/answer material was modified.

## Verification limits

This review establishes source inspection, source attribution and structural integrity; it does not constitute independent specialist sign-off. GitHub Actions build success verifies software/build integrity only, not clinical correctness.
