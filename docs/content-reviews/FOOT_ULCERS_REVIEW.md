# Foot Ulcers — source and content quality review

**Review date:** 2026-12-05  
**Lesson:** `src/LearningEngine/footUlcersLesson.ts`  
**Lesson version:** 1.0.1  
**Status:** Source-inspected and corrected; independent specialist clinical validation remains pending.

## Sources checked

- Jeffrey E. Janis, *Essentials of Plastic Surgery*, 3rd ed. (2022), Chapter 68: Foot Ulcers, pp. 922–941.
- Alex P. Jones and Jeffrey E. Janis, *Essentials of Plastic Surgery: Q&A Companion*, 2nd ed. (2023), Chapter 68, pp. 601–608. Learner-facing SBA questions remain original and are not copied from the companion.
- UEMS European Training Requirements for PRAS, Version 2/2024, Lower Limb module, pp. 110–117. UEMS does not contain a dedicated foot-ulcer module; mapping is limited to relevant lower-limb assessment, vascular status, wound management, soft-tissue reconstruction, amputation and rehabilitation competencies.

## Clinical content reviewed

The existing lesson was retained and checked against the source chapters. Coverage includes ulcer aetiology and morphology; neuropathy and foot biomechanics; Charcot neuroarthropathy; perfusion assessment and diabetic arterial calcification; Meggitt–Wagner and University of Texas classification; multidisciplinary treatment; off-loading and total contact casting; infection and microbiology; osteomyelitis; debridement timing; arterial, venous, malignant and atypical ulcers; soft-tissue coverage; limb salvage versus amputation; recurrence prevention; and EBOPRAS presentation structure.

## Corrections and additions

- Added a dedicated PEDIS teaching section: Perfusion, Extent/size, Depth/tissue loss, Infection and Sensation. Explicitly corrected the common P = paresthesia misconception.
- Added the PEDIS/IDSA infection-severity framework (uninfected, mild, moderate and severe) with clinically useful distinctions.
- Clarified that NPWT is an adjunct only after adequate debridement and infection control; it is not a substitute for source control and must not be used over inadequately debrided or uncontrolled infected wounds.
- Added the free-flap planning nuance that an end-to-side arterial anastomosis may preserve antegrade distal foot flow.
- Updated the EBOPRAS case-presentation framework to include PEDIS alongside Wagner and University of Texas.
- Reordered SBA options without changing the intended correct answers, to remove answer-position bias.

## Structural and question-bank checks

| Check | Result |
|---|---:|
| Teaching sections | 23 |
| Independent Reveal Answer checkpoints | 23 |
| Final SBA questions | 20 |
| Options per SBA | 5 |
| Correct-answer distribution | A: 4 · B: 4 · C: 4 · D: 4 · E: 4 |
| Duplicate checkpoint prompts | 0 |
| Exact checkpoint–SBA prompt overlap | 0 |
| Invalid answer keys detected | 0 |
| Correct answer text matches keyed option | 20/20 |

The generic LessonRenderer checkpoint control was inspected: each section checkpoint has its own Reveal answer / Hide answer state, separate from the final Knowledge Check.

## Integration and verification

- Existing Study Room order confirmed: Pressure Sores → Lower Extremity Reconstruction → Foot Ulcers → Lymphedema.
- Existing direct lesson import and Study Room route retained; no duplicate lesson was created.
- Medical Search and Source Crosswalk integration were already present and retained.
- Lesson version updated to 1.0.1.
- The prior build check #2521 passed `npm install`, `npm run build` and `npm run worker:check` before this review's lesson changes. A new CI run is required for these latest changes; it must not be inferred from the earlier successful run.

## Limitations

This is a source and educational-content audit, not independent specialist clinical sign-off. Final visual UI inspection remains with the project owner. Do not mark the lesson clinically validated until a qualified independent reviewer has completed that step.
