# Congenital Breast Deformities — Source and Study Room Audit

**Date:** 2026-12-05  
**Lesson:** `src/LearningEngine/congenitalBreastDeformitiesLesson.ts`  
**Topic key:** `Congenital breast deformities`  
**Review status:** Source-inspected / source-mapped; independent specialist clinical validation pending.

## Sources inspected

1. **Jeffrey E. Janis, _Essentials of Plastic Surgery_, 3rd ed. (2022), Chapter 50: Congenital Breast Deformities, pp. 678–685.** Inspected for Poland syndrome, accessory breast tissue, athelia/amastia/amazia, hypomastia, nipple abnormalities, tuberous breast, Meara classification and synmastia.
2. **_Essentials of Plastic Surgery: Q&A Companion_ (2023), Chapter 50, pp. 456–462.** Inspected for clinical scenarios covering Poland syndrome, polythelia/polymastia, endocrine assessment, tuberous breast classification and management, nipple inversion and synmastia.
3. **_Plastic and Reconstructive Surgery Board Review: Pearls of Wisdom_, Chapter 18: Congenital Breast Deformities, pp. 143–148.** Inspected for Poland syndrome reconstruction, tuberous breast classification and management, and hypoplastic breast timing.
4. **UEMS European Training Requirements for PRAS, Version 2/2024, Breast Surgery — Basic Sciences and Breast Assessment, p. 30.** Used for broad competency mapping of developmental breast abnormalities, hypoplasia, asymmetry, Poland syndrome and assessment.
5. **_Plastic Surgery Case Review: Oral Board Study Guide_ (2014), Chapter 26: Tuberous Breast Deformity, pp. 113–116.** Inspected for case presentation, history, examination, Grolleau classification, staging, operative components, contralateral procedures and critical errors.

## Existing lesson and integration inventory

- 18 teaching sections in the existing order.
- 18 independent section-level Knowledge Check checkpoints, one per teaching section.
- 20 final MCQs retained (`cbd-q1`–`cbd-q20`), each with five options and a valid correct index.
- All 18 checkpoint prompts, expected answers and explanations are populated; no exact duplicate checkpoint prompts were detected.
- Source metadata maps Janis Chapter 50, Q&A Companion Chapter 50, UEMS 2024, Pearls Chapter 18 and Case Review Chapter 26.
- Direct App import and Breast curriculum topic order confirmed; lesson is registered in `lessonSearchIndex.ts` and `sourceCrosswalk.ts`.
- No learner-facing source-name or curriculum attribution was identified in the MCQ prompts.

## Source-alignment findings

### Broadly aligned

The lesson is broadly aligned with the inspected sources on:
- comprehensive breast, NAC, chest-wall, axillary and upper-limb assessment;
- Poland syndrome phenotype, pectoral deficiency, rib/chest-wall findings and reconstructive planning;
- Kajava classification and management of polythelia/polymastia;
- definitions and syndromic associations of athelia, amastia and amazia;
- Trier grouping and the principle of finalising breast mound reconstruction after breast development;
- hypomastia assessment and endocrine work-up when puberty is abnormal;
- tuberous breast morphology, Meara grading components and individualised correction;
- congenital nipple inversion, exclusion of acquired causes, duct injury and breastfeeding considerations;
- congenital and acquired synmastia and reconstructive options.

### Coverage gaps / source nuances requiring attention

1. **Tuberous breast classification systems:** the lesson teaches the Meara three-type grading system and briefly names von Heimburg. The Q&A Companion also describes von Heimburg and Grolleau systems, while the 2014 Case Review Chapter 26 specifically uses Grolleau Types I–III for the oral-board case. Add a clear comparison/recognition of Grolleau (and optionally von Heimburg) so learners do not mistake the case-review classification for Meara. Do not collapse different systems into one.
2. **Poland syndrome work-up and reconstruction:** Janis/Pearls describe imaging to define skeletal abnormalities and assess latissimus dorsi availability in selected patients. The lesson appropriately says assessment should be targeted but could make the role of chest imaging and donor-muscle assessment more explicit when they affect operative planning.
3. **Accessory breast tissue:** the lesson appropriately includes renal ultrasound when polymastia coexists with other congenital abnormalities. Preserve this as a selective investigation, not a universal screening rule.
4. **Nipple inversion:** the lesson correctly states that no single operation is superior and includes duct injury/breastfeeding risk. The sources also stress that new inversion requires exclusion of an acquired mass or infection; this safety point is present in the lesson and final MCQ.
5. **Tuberous breast surgery:** the lesson appropriately treats the deformity as a composite problem and includes staged expansion, glandular release, fold correction, volume restoration and areolar correction. The Case Review emphasizes that augmentation alone without correction of tuberous features is a critical error; retain this as a high-yield oral-board warning.
6. **UEMS scope:** UEMS p. 30 supports broad breast developmental abnormality and assessment competencies; it does not prescribe the detailed operative algorithms or classifications. Those details should remain attributed to the relevant textbooks/case source internally, not represented as explicit UEMS requirements.

These are source-comparison observations and targeted improvement recommendations, not independent specialist approval. Existing teaching prose and answer keys have not been changed in this audit.

## Knowledge Check quality findings

- Section checkpoints: 18/18 present and populated.
- Final MCQs: 20/20 present and retained.
- Options: 100/100.
- Correct indices: 20/20 valid.
- Duplicate section/final question IDs: none detected.
- Exact duplicate checkpoint prompts: none detected.
- MCQs cover definitions, Poland syndrome, polythelia/polymastia, endocrine work-up, tuberous breast, nipple inversion, synmastia, Trier classification and reconstruction timing.

## What was not changed

- No existing clinical teaching prose was rewritten.
- No final MCQ, answer key or explanation was changed.
- No route, topic key, Study Room order or renderer behaviour was changed.
- No independent specialist clinical approval is claimed.

## Audit outcome

- Source inspection: complete for the relevant available material.
- Source metadata and curriculum mapping: present.
- Section checkpoint coverage: 18/18.
- Final MCQ inventory: 20/20; all five-option structures and answer indices valid.
- Direct App route and search/crosswalk registration: confirmed.
- Independent specialist clinical validation: pending.
- Recommended content refinement: teach Grolleau and von Heimburg alongside Meara, with the 2014 Case Review case explicitly mapped to Grolleau.
- Build verification: pending after audit-record update.

## PR #9 implementation update — 2026-12-12

- Added the Grolleau classification as a distinct system: Type I lower-medial quadrant deficiency; Type II entire lower-pole (lower medial and lateral quadrant) deficiency; Type III deficiency of all quadrants.
- Retained Meara as its own five-component classification and kept von Heimburg identified as a separate four-grade system. The lesson does not collapse the systems.
- Existing section ID, topic key and MCQ IDs/keys are unchanged. Review status remains source-inspected/source-mapped; independent specialist clinical validation is pending.
