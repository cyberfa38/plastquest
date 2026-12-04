# Noninvasive Body Contouring — Internal Content Review

**Status:** Source review and technical CI completed; eligible for Interactive release  
**Lesson:** `src/LearningEngine/noninvasiveBodyContouringLesson.ts`  
**Study Room sequence:** Aesthetic Surgery, Chapter 127  
**Source mapping:** Janis, *Essentials of Plastic Surgery*, 3rd ed., Chapter 127, pp. 1797–1803; Q&A Companion, 2nd ed., Chapter 127, pp. 1138–1143; UEMS ETR PRAS Version 2/2024, Technology — Energy-Based Devices, p. 147.

## Source inspection

### Janis Chapter 127
- Pre-treatment evaluation: weight history, diet and exercise, skin laxity, prior procedures, pinch test, caliper measurement, BMI and visceral-fat assessment.
- Consent: discomfort, erythema/oedema, temporary sensory disturbance, under/overcorrection, contour irregularity and lack of guaranteed aesthetic outcome.
- Cryolipolysis: proposed apoptosis/inflammatory and cold-induced thermogenesis mechanisms; patient selection; cold-related contraindications; applicator principles; transient erythema, oedema and sensory changes; PAH and contour irregularity.
- HIFU: focal thermal energy, adipocyte coagulative necrosis and neocollagenesis; candidate tissue thickness and BMI; local contraindications; treatment-node planning, focal depth, delayed response and transient local effects.
- LLLT: nonthermal proposed mechanism, repeated sessions, indication areas, contraindications, suspended diode positioning and skin injury when positioning is incorrect.
- PAH: persistent paradoxical enlargement after cryolipolysis, unlikely spontaneous resolution and delayed correction after tissue softening, commonly with liposuction and/or excisional surgery.

### Q&A Companion Chapter 127
- Inspected all ten question themes and answer explanations: treatment expectations and repeat sessions; modality mechanisms; cryolipolysis effects and evidence; HIFU mechanism, patient selection and response timing; LLLT mechanism, session pattern and skin injury; PAH diagnosis and management.
- PLASTQUEST questions are original, clinically framed single-best-answer items. No source question or answer wording has been copied into the learner-facing bank.

### UEMS 2024
- p. 147, Technology — Energy-Based Devices.
- BASIC knowledge: working principles of energy-based devices.
- INTERMEDIATE knowledge: differences and mechanisms of action.
- ADVANCED knowledge: indication-based device selection, laser physics/types/mechanisms, radiofrequency and HIFU.
- Clinical skills: assess skin type, elasticity and subcutaneous fat thickness; select a device for patient needs; plan treatment and manage complications.
- Technical skills: intermediate radiofrequency, plasma and polarisation technologies for selected patients; advanced selection of lasers including laser lipolysis.
- These are general energy-device competencies, not a separately defined procedural credential for each commercial body-contouring platform.

### Other agreed sources
- *Pearls of Wisdom* was searched for direct cryolipolysis/HIFU/LLLT or noninvasive body-contouring coverage; no directly matching chapter content was identified. It is not used to extend or override the primary chapter.
- *Plastic Surgery Case Review: Oral Board Study Guide* remains a Case Arena source. No chapter-specific Study Room mapping was identified; case-based material is not inserted into this Essentials chapter sequence.

## Clinical and editorial safeguards
- Do not present noninvasive body contouring as obesity treatment, visceral-fat treatment or a substitute for weight management.
- Device indications, approved settings and treatment protocols vary. Do not universalise a specific platform's parameters.
- Distinguish cryolipolysis cooling, HIFU focal thermal injury and LLLT's proposed nonthermal mechanism.
- PAH is not routine oedema; persistent firm enlargement requires assessment and may require delayed surgical correction.
- Keep Janis, Q&A, UEMS, chapter/page references and source-attribution phrasing out of learner-facing prose and questions.

## Automated content audit
- 20 unique teaching sections.
- 20 original single-best-answer Knowledge Check questions.
- Each question has five options, a valid answer index and a separate clinical rationale that explains the decision.
- Section-level answer reveals are omitted where the answer would repeat visible teaching; the end-of-lesson Knowledge Check provides the active-recall assessment.
- Existing Study Room topic was reused; no duplicate curriculum node was created.
- App import, direct lesson availability and Study Room renderer route have been added.
- Technical CI is complete: GitHub Actions run `47340763200` passed `npm install`, `npm run build` and `npm run worker:check`.

## Release gate
- `sourceReviewStatus` is reviewed.
- GitHub Actions run `47340763200` passed `npm install`, `npm run build` and `npm run worker:check`.
- The lesson is eligible for Interactive Study Room release.
- Mobile/desktop visual acceptance remains a project-wide end-stage task.
