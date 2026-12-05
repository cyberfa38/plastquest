# Basic Hand Examination — source and content quality review

**Review date:** 2026-12-05  
**Lesson:** `src/LearningEngine/basicHandExaminationLesson.ts`  
**Lesson version:** 1.0.1  
**Status:** Source re-inspected and corrections committed; independent specialist clinical validation remains pending.

## Sources re-inspected

- Jeffrey E. Janis, *Essentials of Plastic Surgery*, 3rd ed. (2022), Chapter 71: Basic Hand Examination, pp. 975–987.
- Alex P. Jones and Jeffrey E. Janis, *Essentials of Plastic Surgery: Q&A Companion*, 2nd ed. (2023), Chapter 71, pp. 631–639. The chapter's question stems and explanations were reviewed for source cross-checking; PLASTQUEST's 15 final SBA questions remain original.
- UEMS European Training Requirements for PRAS, Version 2/2024, Hand Surgery, pp. 84–87. Mapping is to the BASIC targeted hand-related history/examination and relevant imaging/clinical competencies, not a separate UEMS Basic Hand Examination module.

## Coverage verified

Immediate viability and emergency threats; traumatic/non-traumatic history; exposure and inspection of the whole upper extremity; active/passive ROM and finger cascade; isolated FDS/FDP/FPL/EPL and extensor testing; intrinsic muscle tests including Froment; sensory mapping, static/dynamic 2PD, Ten-test, sweating/papillary ridges and immersion wrinkle test; pulses, capillary refill, Allen testing and Doppler; skeletal/joint examination; PA/lateral radiographs and comparison views; snuffbox tenderness, grind test, Finkelstein, Tinel, Phalen and Durkan; structured case presentation and a laceration case.

## Corrections made

- Rebalanced the 15 final SBA answer positions without changing keyed correct answers: A–E now appear three times each.
- Made the answer text for the static 2PD question match its keyed option exactly; the explanation retains the threshold of approximately 6 mm or less.
- Changed a checkpoint prompt to eliminate exact duplication of the final Durkan SBA prompt.
- Updated lesson version to 1.0.1 and review date.
- Confirmed the Study Room route renders this lesson through the shared LessonRenderer. The older standalone `HandExaminationPilot.tsx` remains in the repository as legacy material; the direct Study Room branch renders the current lesson and its Knowledge Check.

## Structural checks

| Check | Result |
|---|---:|
| Teaching sections | 14 |
| Independent Reveal Answer checkpoints | 14 |
| Final SBA questions | 15 |
| Options per SBA | 5 |
| Correct-answer distribution | A: 3 · B: 3 · C: 3 · D: 3 · E: 3 |
| Duplicate checkpoint prompts | 0 |
| Exact checkpoint–SBA prompt overlap | 0 |
| Duplicate SBA prompts | 0 |
| Invalid answer keys | 0 |
| Correct answer text matches keyed option | 15/15 |

The LessonRenderer's independent checkpoint reveal/hide state was checked; checkpoint answers remain separate from the final Knowledge Check.

## Integration and verification

- Existing Study Room sequence retained: Hand Anatomy and Biomechanics → Basic Hand Examination → Congenital Hand Anomalies.
- Existing direct Study Room route, Medical Search and Source Crosswalk integration retained.
- Existing lesson file updated; no duplicate lesson created.
- Latest edits require fresh GitHub Actions verification.

## Limitations

This is a source and educational-content audit, not independent specialist clinical sign-off. Final visual UI inspection remains with the project owner.
