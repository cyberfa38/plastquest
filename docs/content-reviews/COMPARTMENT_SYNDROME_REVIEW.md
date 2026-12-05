# Compartment Syndrome — source and quality review

**Review date:** 2026-12-05  
**Lesson:** `src/LearningEngine/compartmentSyndromeLesson.ts`  
**Lesson version:** 1.0.1  
**Status:** Source re-inspected and corrected; independent specialist clinical validation remains pending.

## Sources re-inspected

- Jeffrey E. Janis, *Essentials of Plastic Surgery*, 3rd ed. (2022), Chapter 91: Compartment Syndrome, pp. 1260–1271.
- Alex P. Jones and Jeffrey E. Janis, *Essentials of Plastic Surgery: Q&A Companion*, 2nd ed. (2023), Chapter 91, pp. 796–802.
- UEMS European Training Requirements for PRAS, Version 2/2024, Lower Limb — Debridement, Stabilisation and Compartment Syndrome, pp. 110–112; supporting Hand Surgery pp. 84–85 and Microsurgery pp. 121–122.

## Coverage verified

Definition and emergency recognition; pathophysiology; causes and risk factors; upper- and lower-limb compartment anatomy; early clinical signs and six Ps; serial examination; pressure measurement and delta pressure; investigations and differential diagnosis; ATLS and immediate management; timing; fasciotomy principles; upper- and lower-limb release approaches; rhabdomyolysis; wound closure; delayed presentation; Volkmann ischaemic contracture; and chronic exertional compartment syndrome.

## Corrections and additions

- Found a major interaction gap: the lesson had 0 independent Reveal Answer checkpoints across 20 teaching sections. Added one independent checkpoint to every section; now 20/20.
- Rebalanced the 20 final SBA answer positions without changing keyed correct answers: A–E now appear four times each.
- Rephrased the wound-closure checkpoint to remove exact overlap with the final SBA question while preserving the learning objective.
- Corrected a sentence-start capitalisation issue in the rhabdomyolysis urine-output section.
- Reconfirmed absolute pressure above 30 mmHg and delta pressure 30 mmHg or less as commonly used thresholds, interpreted with the clinical picture and systemic blood pressure.
- Reconfirmed that normal pulses do not exclude ACS, pain on passive stretch is an early warning, and pulselessness/paralysis are late signs.
- Reconfirmed the need to release all involved fascial compartments, two-incision forearm and leg approaches, and the lateral leg incision release of anterior/lateral compartments.
- Reconfirmed that late presentations with established necrosis require senior multidisciplinary assessment rather than automatic fasciotomy.
- Reconfirmed rhabdomyolysis monitoring, delayed wound closure/skin graft options and occupational therapy as an initial step for established Volkmann contracture.
- Updated lesson version to 1.0.1.

## Structural checks

| Check | Result |
|---|---:|
| Teaching sections | 20 |
| Independent Reveal Answer checkpoints | 20 |
| Final SBA questions | 20 |
| Options per SBA | 5 |
| Correct-answer distribution | A: 4 · B: 4 · C: 4 · D: 4 · E: 4 |
| Sections missing checkpoints | 0 |
| Duplicate checkpoint prompts | 0 |
| Exact checkpoint–SBA prompt overlap | 0 |
| Duplicate SBA prompts | 0 |
| Invalid answer keys | 0 |
| Correct answer text matches keyed option | 20/20 |

The shared LessonRenderer keeps each checkpoint's reveal/hide state separate from the final Knowledge Check.

## Integration and verification

- Existing dedicated Trauma & Emergency Study Room lesson and route retained; no duplicate lesson created.
- UEMS 2024 Lower Limb pp. 110–112 directly covers compartment syndrome, raised-pressure monitoring/measurement and four-compartment leg release. Hand Surgery and Microsurgery pages remain supporting context.
- Latest lesson/report/roadmap edits require fresh GitHub Actions verification.

## Limitations

This is a source and educational-content audit, not independent specialist clinical sign-off. Final visual UI inspection remains with the project owner.
