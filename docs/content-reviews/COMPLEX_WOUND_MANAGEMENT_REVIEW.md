# Complex Wound Management — Content Review

Date: 2026-12-04
Lesson: `src/LearningEngine/lessonSchema.ts` — `complexWoundManagementLessonScaffold`
Source status: `inspected` (not independently clinically approved)

## Approved source inspection
- Jeffrey E. Janis, *Essentials of Plastic Surgery*, 3rd edition (2022), Chapter 2, General Management of Complex Wounds, pp. 12–19.
- Alex P. Jones and Jeffrey E. Janis, *Essentials of Plastic Surgery: Q&A Companion*, 2nd edition (2023), Chapter 2, pp. 13–19.
- UEMS 2024 was searched for directly relevant competency language. The located material supports wound assessment, debridement, temporary dressings/NPWT and planning for soft-tissue reconstruction in the lower-limb trauma pathway; it does not provide a verified standalone competency mapping for this general complex-wound lesson. No UEMS competency code has been added.

## Scope checked
The existing lesson covers systematic patient/wound assessment; systemic risk and optimisation; vascular and neurosensory examination; wound description; laboratory assessment; imaging and vascular tests; deep cultures and biopsy; wound-bed preparation and debridement; reconstructive planning; dermal matrices and biologic dressings; NPWT; osteoradionecrosis; and patient-centred treatment decisions.

## Changes in this pass
- Removed 11 inline checkpoints whose answers were disclosed in the same teaching section. The end-of-lesson Knowledge Check remains the active recall assessment.
- Expanded all 12 original Knowledge Checks from four to five answer options. Existing correct-answer indices were preserved.
- Corrected a clinically important unit/terminology issue: the <30 mmHg threshold refers to **toe pressure**, not the dimensionless toe-brachial index. The teaching text now distinguishes the two.
- Retained the 11 existing teaching sections and did not create a duplicate curriculum topic.
- Kept learner-facing content free of source names, chapter references and curriculum provenance.

## Review cautions
- ABI and TcPO2 threshold values are presented as teaching reference values from the inspected chapter, not as a substitute for current local vascular pathways or individual clinical interpretation.
- Albumin and prealbumin are contextual risk/nutrition markers, not standalone diagnoses.
- NPWT contraindications and wound-bed suitability require case-specific clinical assessment and protection of critical structures.
- Adjunctive treatments for osteoradionecrosis and chronic wounds should not be represented as universally available or universally indicated.
- The lesson's source status remains `inspected`; it is not marked `approved` or `learning-ready`. No XP/mastery eligibility change is authorised by this content pass.

## Verification
- Existing scaffold: 11 teaching sections and 12 original single-best-answer Knowledge Checks.
- Updated question bank: 12/12 questions have five non-empty options; correct-answer indices retained.
- Inline checkpoint count: 0.
- CI run `47420099462`: all three checks passed — `npm install`, `npm run build`, and `npm run worker:check`.
