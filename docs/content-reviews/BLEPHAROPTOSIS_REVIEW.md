# Blepharoptosis lesson review

Date: 2026-12-04  
Lesson: `src/LearningEngine/blepharoptosisLesson.ts`  
Curriculum position: Aesthetic Surgery, immediately after Blepharoplasty and before Face Lift.

## Sources inspected

- Jeffrey E. Janis, *Essentials of Plastic Surgery*, 3rd ed. (2022), Chapter 111, pp. 1546–1559. The chapter content was inspected for levator and Müller anatomy, pseudoptosis, congenital and acquired ptosis, measurements, ocular-surface assessment, Hering law, anaesthesia, operative techniques and complications.
- Alex P. Jones and Jeffrey E. Janis, *Essentials of Plastic Surgery: Q&A Companion*, 2nd ed. (2023), Chapter 111, pp. 980–987. The questions and explanations were inspected as an assessment blueprint; no question wording or option set was copied.
- UEMS European Training Requirements for PRAS, Version 2/2024, Aesthetic Surgery of Face, Orbit, Forehead, Scalp, Lips & Neck, pp. 19–20. Used only for broad eyelid/periorbital competency coverage. No separate named blepharoptosis competency or unverified competency code is claimed.

## Changes made

- Expanded the existing lesson rather than creating a duplicate.
- Increased teaching sections from 18 to 24.
- Expanded acquired ptosis patterns, congenital levator dysgenesis, downgaze lagophthalmos, Marcus Gunn jaw-winking, pseudoptosis, lid crease assessment and ptosis grading.
- Clarified measurements: MRD1, adult and infant palpebral fissure, lid descent relative to the upper limbus, and levator excursion thresholds.
- Expanded levator aponeurosis advancement, external levator resection, MMCR/Putterman, Fasanella–Servat, frontalis suspension and dynamic frontalis flap options.
- Added operative planning details including the commonly described levator advancement estimate and the importance of intraoperative lid-height assessment.
- Expanded anaesthesia considerations and the complications list, including temporal overcorrection, lash abnormalities and upper-lid malposition.
- Expanded the original Knowledge Check from 20 to 26 original five-option single-best-answer questions. Added clinical testing of congenital ptosis, Marcus Gunn phenomenon, levator excursion, aponeurotic ptosis and phenylephrine response.

## Automated content checks

- 24 unique section IDs.
- 26 unique Knowledge Check IDs.
- All Knowledge Check items have five options and a valid correct-answer index.
- No curriculum/source-recall wording found in learner-facing content. Bibliographic data remains internal lesson metadata.
- Section checkpoint prompts, expected answers and explanations are distinct and clinically focused; continue rendered reveal-state inspection before release.

## Status and remaining gate

- Source mapping is present in the internal Source Crosswalk.
- Lesson source status remains `inspected`; this is not independent specialist clinical approval.
- The topic remains `In development` in the learner-facing curriculum until the latest CI run and rendered mobile/desktop review are complete.
- Do not add it to the interactive-availability registry or change its review status until those gates pass.
- Do not award XP/mastery solely on the basis of compilation or AI-assisted content inspection.

## Active-recall renderer compatibility

- Inspected the current `LessonRenderer` checkpoint visibility rule. It suppresses a checkpoint when the expected answer already appears in the section body.
- The initial expansion had five checkpoints whose answers were therefore hidden by the renderer. Rewrote those expected answers to provide distinct clinical reasoning rather than repeating a phrase already present in the section.
- Re-ran the same visibility-rule check against all 24 sections: **0 hidden checkpoints**. This is a code-level check; final visual reveal-state inspection remains part of the release gate.

- Added one integrated clinical-application case for involutional aponeurotic ptosis, with structured assessment and operative selection. No unrelated or duplicate Case Arena case was linked.

## CI verification after syntax correction

- Fixed the missing comma between the clinical-application case and the following lesson section.
- Latest GitHub Actions run for commit `fd102763ff68d827797ccb24b367cc6f8b1f9549` completed successfully: `npm install`, `npm run build`, and `npm run worker:check` all passed.
- Automated content checks still pass: 24 unique sections, 26 unique MCQs, five options per MCQ, valid correct-answer indices, and no hidden checkpoints under the renderer's duplicate-content predicate.
- Remaining release gate: inspect the actual deployed lesson on mobile and desktop, including section navigation, checkpoint reveal states, Knowledge Check feedback, and XP/completion behaviour. Until that UI check is completed, do not promote the curriculum status.
