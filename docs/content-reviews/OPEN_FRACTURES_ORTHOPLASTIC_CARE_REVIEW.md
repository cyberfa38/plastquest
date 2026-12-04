# Open Fractures and Orthoplastic Care — Internal Content Review

**Date:** 2026-12-04  
**Status:** Source-inspected; independent clinical/editorial approval pending  
**Learner-facing source citations:** Prohibited; source provenance is retained only in this internal document and lesson metadata.

## Source verification

- **Janis Essentials of Plastic Surgery, 3rd ed. (2022), Chapter 67 — Lower Extremity Reconstruction, pp. 902–916.** Inspected content includes Gustilo-Anderson and Byrd classifications (pp. 902–903), prognostic factors and acute treatment sequence (p. 904), timing of reconstruction (pp. 904–905), amputation considerations and compartment syndrome (pp. 915–916), and temporary wound therapy.
- **Essentials of Plastic Surgery: Q&A Companion, 2nd ed. (2023), Chapter 67, pp. 592–597.** Inspected questions and explanations cover Gustilo classification, prognostic factors, acute treatment order, early soft-tissue reconstruction, and tibial blood supply.
- **UEMS ETR PRAS 2024, Lower Limb, pp. 110–114.** Inspected curriculum includes open-fracture assessment, ATLS, Gustilo classification, antibiotic and debridement timing, investigations, MDT coordination, bone fixation, tissue preservation, temporary dressings, flap selection and soft-tissue reconstruction of open tibial fractures.

## Scope

This lesson is specifically the integrated orthoplastic pathway for open lower-limb fractures. It covers:
- Initial trauma priorities, early antibiotics and tetanus assessment
- Gustilo-Anderson classification and its limitations before operative assessment
- Orthoplastic MDT planning
- Operative debridement and tissue preservation
- Temporary and definitive fracture stabilisation
- Soft-tissue coverage options and flap selection
- Timing of definitive coverage and fix-and-flap
- Complications, rehabilitation and oral presentation

## Boundaries to prevent duplication

- Whole-patient trauma-team and ABCDE detail belongs primarily in **Initial assessment and resuscitation**; this lesson applies those priorities to open fractures.
- General wound mechanism, wound examination, irrigation and closure principles belong in **Soft-tissue trauma**; this lesson focuses on open-fracture-specific operative debridement and coordinated fixation/coverage.
- Detailed crush/degloving injury pathophysiology and patterns belong in **Crush and degloving**.
- Detailed compartment syndrome diagnosis and pressure assessment belong in **Compartment syndrome**; this lesson only flags the need to assess and decompress when indicated.
- Primary amputation and limb salvage decision-making will receive a dedicated treatment in **Mangled extremity and salvage decisions**; this lesson only flags when the issue needs escalation.

## Clinical/editorial safeguards

- Gustilo-Anderson grade is described as provisional until operative assessment; the wound length alone is not treated as definitive.
- Antibiotic agent, spectrum and duration are deferred to local open-fracture protocol. No dated or universal antibiotic regimen is reproduced.
- The acute sequence is not presented as a rigid universal order: vascular restoration, debridement, stabilisation and fasciotomy are prioritised according to physiology and injury.
- The lesson explains early coverage, a possible fix-and-flap target within 48 hours in suitable systems, and coverage within the first week as a general target. It explicitly allows delay for patient instability, contamination or evolving tissue viability.
- Negative-pressure therapy is presented only as a temporary adjunct, not definitive treatment or permission for indefinite delay.
- Learner-facing teaching and questions do not mention Janis, Q&A Companion or UEMS as authorities.
- Knowledge Check contains 12 original clinical questions with explanatory rationales; there are no repeated section-level answer reveals.

## Implementation

- Lesson: `src/LearningEngine/openFracturesOrthoplasticCareLesson.ts`
- Study Room import, availability and renderer: `src/App.tsx`
- Curriculum mapping: `src/data/sourceCrosswalk.ts`
- Lesson commit: `717f7f3365cda1cced75e1c4355d827266b65b90`
- App integration commit: `0050e7b187c5b4056c7a3c300ecb97b6019c46cc`
- Crosswalk commit: `2ddbb5a46c9b3d89016a1c8e44357e0d9a79e488`
- CI: initial build attempts failed at TypeScript parsing because apostrophes in two learner-facing strings were not escaped. Corrected in lesson commit `17249048e0bcea193efec5a61c5d03dbd8f6c060`; rerun `47347116269` is in progress. Do not mark CI complete until all three required checks pass.
- Do not mark the lesson fully reviewed or approved until independent clinical review and all required CI checks pass.
