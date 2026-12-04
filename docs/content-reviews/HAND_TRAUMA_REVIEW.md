# Hand Trauma — Internal Content Review

**Date:** 2026-12-04  
**Status:** Integrated acute trauma lesson created; source-inspected, independent clinical/editorial approval pending.  
**Learner-facing source citations:** Prohibited. Source provenance remains internal.

## Existing-content audit

Before authoring, the existing hand injury lessons were inspected:
- `basicHandExaminationLesson.ts`: detailed history, immediate safety, tendon/motor, sensory, vascular and skeletal examination, imaging and clinical tests. This remains the detailed examination reference.
- `carpalBoneFracturesLesson.ts`, `distalRadiusFracturesLesson.ts`, `metacarpalPhalangealFracturesLesson.ts`: fracture-specific classification and treatment.
- `fingertipNailBedLesson.ts`: fingertip, pulp and nail-bed injury classification and reconstruction.
- `flexorTendonInjuriesLesson.ts`, `extensorTendonInjuriesLesson.ts`: tendon-specific assessment, repair and rehabilitation.
- `peripheralNerveInjuriesLesson.ts`: nerve injury assessment, exploration and repair.
- `handFingerAmputationsLesson.ts`, `replantationLesson.ts`: amputation, preservation, replantation and revision decisions.
- `handInfectionsLesson.ts`: bites, fight bites and deep infection.
- `upperExtremityVascularLesson.ts` and the new Trauma `vascularInjuryLesson.ts`: non-traumatic vascular disorders and acute traumatic arterial injury respectively.
- `compartmentSyndromeLesson.ts`: detailed compartment syndrome diagnosis and treatment.

Conclusion: no integrated acute hand trauma first-contact lesson existed. A new module is justified, but it must focus on triage, safe initial care, referral and routing rather than repeat detailed operative teaching.

## Source verification

- **Janis Essentials of Plastic Surgery, 3rd ed. (2022), Chapter 71 — Basic Hand Examination, pp. 975–987.** Inspected the structured examination of the injured hand, immediate threats, tendon, nerve, vascular and skeletal assessment and initial imaging.
- **Essentials of Plastic Surgery: Q&A Companion, 2nd ed. (2023), Chapter 71, pp. 633–638.** Mapped to clinical hand examination and initial interpretation.
- **Janis Essentials, Chapter 85 — Replantation, pp. 1183–1198; Chapter 91 — Compartment Syndrome, pp. 1260–1271; Chapter 95 — Hand Infections, pp. 1316–1336.** Inspected supporting principles for amputated-part preservation, compartment syndrome recognition and bite/deep infection risk.
- **UEMS ETR PRAS 2024, Hand Surgery, pp. 84–95; critical conditions and emergency index procedures, pp. 151–152.** Mapped acute hand/wrist injury assessment, emergency upper-limb trauma, replantation/revascularisation, fracture fixation, tendon and nerve repair.

## New lesson scope

Nine teaching sections and ten original single-best-answer questions cover:
- First priorities and threatened hand/digit recognition
- Mechanism and focused history
- Pre-anaesthetic vascular, sensory, motor, tendon, skeletal and skin examination
- Initial radiographs and selected adjunct imaging
- Safe wound care, immobilisation, antibiotics/tetanus according to local protocols
- Triage to dedicated fracture, tendon, nerve, vascular, fingertip, amputation/replantation and infection lessons
- High-risk patterns including fight bite, crush, partial amputation and high-pressure injection
- Referral, sequencing, documentation and oral-board presentation

## Duplication boundaries

- Basic Hand Examination retains detailed named examination tests and systematic anatomy; the new module gives an acute trauma-focused overview and links to it.
- Fracture, tendon, nerve, fingertip, infection, vascular, compartment syndrome, amputation and replantation lessons retain their detailed classifications and operative treatment.
- No duplicate operative sequence or detailed rehabilitation protocol is added.
- The module links to specialist topics instead of repeating their teaching.

## Clinical/editorial safeguards

- Pre-anaesthetic sensory and motor findings are documented before local infiltration or regional block.
- Threatened perfusion, compartment syndrome, open fracture, bite, crush, amputation and high-pressure injection are treated as high-risk patterns.
- Imaging is selected to answer a clinical question and does not delay urgent treatment.
- Antibiotic and tetanus regimens are not hard-coded; local protocols and current public-health guidance apply.
- Amputated-part preservation is described without direct ice contact; definitive replantation suitability remains a specialist decision.
- Learner-facing content contains no source-attribution wording.

## Implementation

- Lesson: `src/LearningEngine/handTraumaLesson.ts`
- Study Room import, availability and renderer: `src/App.tsx`
- Curriculum mapping: `src/data/sourceCrosswalk.ts`
- Source status: `inspected`; not independently clinically approved.
- CI must pass `npm install`, `npm run build` and `npm run worker:check` before release.
