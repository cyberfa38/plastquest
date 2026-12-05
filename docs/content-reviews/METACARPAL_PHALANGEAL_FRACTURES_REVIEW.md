# Metacarpal and Phalangeal Fractures — source and quality review

**Review date:** 2026-12-05  
**Lesson:** `src/LearningEngine/metacarpalPhalangealFracturesLesson.ts`  
**Lesson version:** 1.0.2  
**Status:** Source re-inspected and corrected; independent specialist clinical validation remains pending.

## Sources re-inspected

- Jeffrey E. Janis, *Essentials of Plastic Surgery*, 3rd ed. (2022), Chapter 76: Metacarpal and Phalangeal Fractures, pp. 1068–1087.
- Alex P. Jones and Jeffrey E. Janis, *Essentials of Plastic Surgery: Q&A Companion*, 2nd ed. (2023), Chapter 76, pp. 671–681.
- UEMS European Training Requirements for PRAS, Version 2/2024, Hand Surgery — Fractures and Joint Injuries including Wrist Instability, pp. 86–87.

## Coverage verified

First priorities and treatment philosophy; relevant bone/joint anatomy; fracture terminology and Salter–Harris classification; focused history and examination; rotation, shortening and angulation; three-view and dedicated finger radiographs; operative versus nonoperative decision-making; intrinsic-plus splinting; metacarpal head, neck, shaft and base fractures; Bennett and Rolando; phalangeal deforming forces; proximal, middle and distal phalanx fractures; PIP stability; fixation methods and soft-tissue cost; open fractures and fight bites; rehabilitation; complications; and structured oral presentation.

## Corrections and additions

- Found a major interaction gap: the lesson had only 1 independent Reveal Answer checkpoint for 22 teaching sections. Added independent checkpoints to all remaining sections. The lesson now has 22/22.
- Rebalanced the 20 final SBA answer positions without changing the intended correct answers: A–E now appear four times each.
- Normalised answer text to match keyed options exactly.
- Rephrased one checkpoint to eliminate exact overlap with the final SBA question about proximal phalanx deforming forces.
- Added source-specific metacarpal-neck nuance: professional boxers more commonly sustain sagittal-band injury/extensor tendon subluxation (boxer's knuckle), rather than the classic fifth metacarpal neck fracture.
- Added typical ray-specific angulation thresholds for index/middle, ring and small metacarpals, clearly labelled as guides rather than absolute rules.
- Added the >40% middle-phalanx base avulsion threshold as a warning for loss of collateral ligament support and dorsal PIP subluxation.
- Reconfirmed the intrinsic-plus splint position, Jahss manoeuvre, Bennett versus Rolando, interosseous deforming forces, lag-screw indications, fight-bite urgency and early safe movement.
- Updated lesson version to 1.0.2 and review date.

## Structural checks

| Check | Result |
|---|---:|
| Teaching sections | 22 |
| Independent Reveal Answer checkpoints | 22 |
| Final SBA questions | 20 |
| Options per SBA | 5 |
| Correct-answer distribution | A: 4 · B: 4 · C: 4 · D: 4 · E: 4 |
| Duplicate checkpoint prompts | 0 |
| Exact checkpoint–SBA prompt overlap | 0 |
| Duplicate SBA prompts | 0 |
| Invalid answer keys | 0 |
| Correct answer text matches keyed option | 20/20 |

The shared LessonRenderer is retained; checkpoint answers reveal independently and remain separate from the final Knowledge Check.

## Integration and verification

- Existing dedicated Study Room lesson and route retained; no duplicate lesson created.
- The older `HandFracturesPilot.tsx` remains a legacy component; the canonical Study Room topic is the shared LessonRenderer lesson.
- UEMS mapping is to the broader fractures and joint injuries module, not a standalone metacarpal/phalangeal fracture module.
- Latest lesson/report/roadmap edits require fresh GitHub Actions verification.

## Limitations

This is a source and educational-content audit, not independent specialist clinical sign-off. Final visual UI inspection remains with the project owner.
