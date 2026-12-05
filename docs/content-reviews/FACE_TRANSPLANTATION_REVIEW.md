# Face Transplantation — Source and Study Room Audit

**Date:** 2026-12-05  
**Lesson:** `src/LearningEngine/faceTransplantationLesson.ts`  
**Topic key:** `Face transplantation`  
**Review status:** Source-inspected / source-mapped; independent specialist clinical validation pending.

## Sources inspected

1. **Jeffrey E. Janis, _Essentials of Plastic Surgery_, 3rd ed. (2022), Chapter 48: Face Transplantation, pp. 656–663.** Inspected for indications, candidate selection, FACES assessment, donor-recipient matching, operative planning, nerve coaptation, immunosuppression, rejection, outcomes and ethical considerations.
2. **_Essentials of Plastic Surgery: Q&A Companion_ (2023), Chapter 48: Face Transplantation, pp. 439–444.** Inspected for candidate work-up, vascular anatomy, operative sequence, immunosuppression, Banff rejection grading and complications.
3. **_Plastic and Reconstructive Surgery Board Review: Pearls of Wisdom_, Chapter 75: Vascular Composite Allotransplantation, pp. 727–732.** Inspected for VCA terminology, transplant immunology, HLA, acute/chronic rejection, antigenicity, immunosuppressive medication groups, ethics and graft-loss concerns.
4. **UEMS 2024 ETR, Microsurgery, reconstructive surgery and professional/MDT competencies.** Inspected as broad supporting competency coverage. No face-transplant-specific UEMS syllabus item was identified.
5. **_Plastic Surgery Case Review: Oral Board Study Guide_ (2014).** Searches did not identify a directly relevant face-transplantation case/chapter. No Case Review mapping was added.

## Existing lesson and integration inventory

- 15 teaching sections in the existing order.
- **15 independent section-level Knowledge Check checkpoints added**, one per section, each with question, expected answer and explanation. Prompts were refined to avoid duplicating the final MCQ bank.
- 20 final MCQs retained with unique IDs (`face-tx-q01`–`face-tx-q20`), five options each and valid correct indices.
- Added Pearls of Wisdom Chapter 75 to the lesson's internal source metadata.
- Confirmed direct App rendering through `LessonRenderer` for the visible “Face transplantation” topic.
- Confirmed the matching `lessonSearchIndex.ts` entry and the Head & Neck topic entry in `sourceCrosswalk.ts`.
- This is a direct App lesson, not a pilot-catalog lesson. No pilot wrapper was expected or required.
- No learner-facing source-name or curriculum-level attribution was added to the teaching text or MCQ prompts.

## Source-alignment findings

### Broadly aligned

The lesson is broadly aligned with Janis, Q&A Companion, Pearls and UEMS general competencies on:
- vascularised composite allotransplantation as transfer of multiple tissue types in one vascularised unit;
- indications limited to devastating defects when conventional reconstruction cannot provide an acceptable functional/aesthetic result;
- partial versus full face transplantation;
- FACES assessment as a structured aid rather than a validated standalone listing tool;
- absolute and relative contraindications, including the need to assess blindness individually;
- medical, immunologic, psychiatric and psychosocial candidate evaluation;
- ABO/HLA compatibility, panel-reactive antibodies, crossmatch and viral screening;
- donor-recipient matching and CTA-based recipient-vessel planning;
- coordinated donor procurement and recipient preparation;
- arterial/venous anastomosis, sensory and motor nerve coaptation and rehabilitation;
- lifelong immunosuppression and its infection, malignancy, renal and metabolic risks;
- skin as the most antigenic and readily monitored tissue;
- Banff VCA rejection grading and acute rejection management;
- functional recovery, ethical concerns and a graft-loss salvage plan.

### Coverage gaps or source nuances

1. **UEMS scope:** UEMS 2024 provides broad microsurgery, reconstructive planning and MDT competencies but does not contain a dedicated face-transplantation syllabus item. The internal source mapping states this explicitly.
2. **Pearls scope:** Pearls Chapter 75 is a general VCA chapter rather than a face-only chapter. It supports immunology, rejection, immunosuppression and ethical principles; Janis and Q&A remain the direct face-transplant technical sources.
3. **FACES score:** it is a structured functional assessment, not a validated predictor of transplant success. It must not replace the full MDT decision.
4. **Candidate selection:** relative contraindications such as blindness require individual functional and rehabilitation assessment; they should not be treated as automatic absolute exclusions.
5. **Donor procurement:** the lesson correctly includes donor instability and protection of vital-organ procurement. The coordinated donor/recipient team sequence is important to minimise ischaemia and avoid delaying other organ recovery.
6. **Lifelong immunosuppression:** the lesson appropriately avoids prescribing doses. Regimens vary by centre and patient; this lesson should remain conceptual and should not be treated as a medication protocol.
7. **Rejection surveillance:** skin is the most visible and readily biopsied allograft tissue. New skin or mucosal change requires prompt transplant-team assessment and biopsy where indicated.
8. **Long-term evidence:** chronic rejection, graft survival and functional outcomes remain limited by small global case numbers and variable follow-up. Avoid presenting long-term outcomes as predictable or guaranteed.

These are source-comparison observations, not automatic requests to rewrite teaching prose. Any expansion should remain source-grounded and undergo specialist transplant-team review.

## Knowledge Check quality findings

- **Section checkpoints:** 15/15 present after this audit.
- **Final MCQs:** 20/20 preserved, unique IDs, five options each and valid correct indices.
- New checkpoints test complementary concepts: VCA definition, partial versus full transplantation, MDT use of FACES, absolute versus relative contraindications, pre-listing screening, psychosocial readiness, nonvascular imaging, recipient-vessel selection, donor-recipient matching, parallel procurement/preparation, lifelong immunosuppression, long-term rehabilitation, clinical rejection triggers, chronic surveillance and graft-loss salvage planning.
- No final MCQ, answer key or explanation was changed.

## What was not changed

- No existing clinical teaching prose was rewritten.
- No existing final MCQ, answer key or explanation was changed.
- No topic key, route, Study Room order or renderer behaviour was changed.
- The only learner-facing additions were the requested independent section-level checkpoints.
- No independent specialist clinical approval is claimed.

## Audit outcome

- Source inspection: complete for the relevant available material.
- Lesson source metadata: Janis, Q&A Companion, Pearls and broad UEMS competencies recorded; no direct Case Review mapping identified.
- Section checkpoint coverage: 15/15.
- Final MCQ inventory: 20/20 preserved.
- App direct route, LessonRenderer integration, search-index and source-crosswalk topic entry: verified.
- Independent specialist clinical validation: pending.
- Build: GitHub Actions run triggered by source metadata/checkpoint update; final status to be appended after completion.


## Build verification

- GitHub Actions **Build check #2401** completed successfully after the source-metadata/checkpoint update.
