# Mangled Extremity and Salvage Decisions — Internal Content Review

**Date:** 2026-12-04  
**Status:** Source-inspected; independent clinical/editorial approval pending  
**Learner-facing source citations:** Prohibited. Provenance is retained in this internal document and lesson metadata only.

## Source verification

- **Janis Essentials of Plastic Surgery, 3rd ed. (2022), Chapter 67 — Lower Extremity Reconstruction, pp. 915–916.** Inspected the amputation section, factors that may contribute to an amputation decision, spare-parts reconstruction, compartment syndrome notes and complications relevant to severe lower-limb trauma.
- **Essentials of Plastic Surgery: Q&A Companion, 2nd ed. (2023), Chapter 67 — Lower Extremity Reconstruction, pp. 592–597.** Mapped to the lower-extremity trauma and outcome review content. The lesson avoids reproducing dated numerical prognostic claims as individual predictions.
- **UEMS ETR PRAS 2024, Lower Limb, pp. 110–118.** Inspected the complex lower-limb injury and reconstruction competencies, advanced salvage or amputation after flap failure, and outcome measures including SIP, SF-36 and Enneking score. The curriculum emphasises MDT assessment, analysis, judgement and surgical planning.

## Scope

The lesson addresses the decision between attempted limb salvage and amputation after severe lower-extremity trauma:
- Structured assessment of patient and limb
- MESS domains and limitations of injury severity scores
- Factors influencing salvage and amputation
- Neurological injury and the insensate foot
- Comparison of functional pathways and treatment burden
- MDT and shared decision-making
- Primary amputation level, residual-limb goals and spare-parts reconstruction
- Failed salvage and secondary amputation

## Boundaries

- Initial resuscitation and whole-patient ABCDE remain in **Initial assessment and resuscitation**.
- Gustilo classification, open-fracture debridement, skeletal stabilisation and early flap coverage remain in **Open fractures and orthoplastic care**.
- Acute vascular repair remains in **Vascular injury**.
- Detailed compartment pressure assessment and fasciotomy remain in **Compartment syndrome**.
- Crush and degloving injury patterns remain in **Crush and degloving**.
- This lesson focuses on decision-making and expected function, not detailed operative techniques for vascular repair or flap reconstruction.

## Clinical/editorial safeguards

- MESS is described as an adjunct, never a stand-alone amputation rule.
- High scores are not presented as proof that salvage will fail.
- An initially insensate foot is not presented as an absolute indication for amputation.
- Janis' listed amputation-associated factors are contextualised as contributors to MDT judgement, not a rigid checklist or mandatory numeric threshold.
- Salvage and amputation are compared across function, pain, operation burden, rehabilitation and patient priorities; neither is declared universally superior.
- Patient preference, occupation, social support, prosthetic access and rehabilitation resources are included.
- Spare-parts surgery is described as use of viable tissue when appropriate, not as a routine requirement.
- Learner-facing content contains no source-attribution wording.
- Knowledge Check contains 10 original clinical questions with explanatory rationales and no duplicated section-level answer reveals.

## Implementation

- Lesson: `src/LearningEngine/mangledExtremitySalvageLesson.ts`
- Study Room import, availability and renderer: `src/App.tsx`
- Curriculum mapping: `src/data/sourceCrosswalk.ts`
- Lesson commit: `652e56a22d3b0eb097e57c961ec5a8b9a55ec05e`
- App integration commit: `6d4d5c8daa2255bf6e27a2582316ed5383e7844d`
- Crosswalk commit: `549a0e094f5a2b9a17d652a73b8fd4edca9b4d36`
- Source status: `inspected`; not independently clinically approved.
- CI for this lesson is pending verification. Do not mark it release-ready until `npm install`, `npm run build` and `npm run worker:check` all pass.
