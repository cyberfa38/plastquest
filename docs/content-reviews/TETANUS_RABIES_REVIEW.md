# Tetanus and Rabies Considerations — Internal Content Review

**Date:** 2026-12-04  
**Status:** New concise exposure/prophylaxis lesson; source-inspected, independent clinical/editorial approval pending.  
**Learner-facing source citations:** Prohibited. Provenance remains internal.

## Existing-content audit

- `softTissueTraumaLesson.ts` checks tetanus immunisation status but does not provide a full prophylaxis decision pathway.
- `handInfectionsLesson.ts` covers human and animal bite infection, deep injury, antibiotics and source control; it does not provide a separate rabies exposure algorithm or detailed tetanus decision framework.
- `facialSoftTissueTraumaLesson.ts` covers facial bites and flags tetanus/rabies risk, but does not provide a dedicated exposure pathway.
- Existing bite and wound lessons have been updated with cross-links to this new module. Antibiotic selection, debridement and wound closure remain in their existing lessons.

## Source verification

- **Janis Essentials of Plastic Surgery, 3rd ed. (2022), Chapter 34 — Facial Soft Tissue Trauma, pp. 431–434.** Inspected bite-wound risk, tetanus wound factors, tetanus immunisation history, the historical prophylaxis table and animal/rabies assessment.
- **Janis Essentials, Chapter 95 — Hand Infections, pp. 1326–1327.** Inspected human and animal bite assessment, animal rabies status, tetanus status and wound management context.
- **Essentials of Plastic Surgery: Q&A Companion, 2nd ed. (2023), Chapter 34, pp. 306–307.** Inspected tetanus history and bite-wound questions; the text itself notes that schedules differ and not every contaminated wound needs a booster.
- **UEMS ETR PRAS 2024.** No standalone tetanus or rabies prophylaxis competency was identified in the cited PRAS curriculum. The topic is mapped as a patient-safety support for acute wound assessment, infection prevention and appropriate referral, not as a separately listed UEMS competency.

## New lesson scope

Seven concise teaching sections and eight original Knowledge Check questions cover:
- Separate wound care from tetanus and rabies prophylaxis
- Tetanus wound-risk classification and immunisation history
- Vaccine and immunoglobulin decision principles
- Rabies exposure assessment by species, animal health, exposure type, local epidemiology and availability for observation/testing
- Immediate wound cleansing and urgent public-health assessment
- Special situations and documentation
- Routing to Hand Infections, Facial Soft-Tissue Trauma and Soft-Tissue Trauma

## Clinical/editorial safeguards

- No fixed vaccine schedules, intervals, doses or immunoglobulin doses are copied from older textbook tables.
- Exact tetanus and rabies products, timing and dosing are deferred to current national/local public-health protocols.
- Healthy domestic animal observation is not presented as a universal rule; public-health authorities determine whether observation/testing is appropriate.
- Rabies risk is not decided solely by whether a bite was provoked or unprovoked.
- Bat and wildlife exposures prompt urgent public-health assessment, including when a wound is not obvious.
- Tetanus prophylaxis and rabies PEP are separate decisions; antibiotics do not replace either.
- Existing hand/facial bite lessons retain antibiotic, debridement and wound-closure teaching; this module does not duplicate them.
- Learner-facing content contains no source-attribution wording.

## Implementation

- Lesson: `src/LearningEngine/tetanusRabiesLesson.ts`
- Study Room import, availability and renderer: `src/App.tsx`
- Curriculum mapping: `src/data/sourceCrosswalk.ts`
- Cross-links: `src/LearningEngine/handInfectionsLesson.ts`, `facialSoftTissueTraumaLesson.ts` and `softTissueTraumaLesson.ts`
- Source status: `inspected`; not independently clinically approved.
- CI must pass `npm install`, `npm run build` and `npm run worker:check` before release.
