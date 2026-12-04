# Perforator Flaps — implementation QA review

**Date:** 2026-12-05  
**Lesson:** Foundations → Perforator Flaps  
**Primary source:** Jeffrey E. Janis, *Essentials of Plastic Surgery*, 3rd edition, Chapter 5, pp. 57–68  
**Supporting source:** Alex P. Jones and Jeffrey E. Janis, *Essentials of Plastic Surgery: Q&A Companion*, 2nd edition, Chapter 5, pp. 46–53  
**Curriculum mapping:** UEMS European Training Requirements for PRAS, Version 2/2024, “Reconstructive Techniques for Skin and Soft Tissue Surgery,” pp. 134–135

## Review scope

The existing `perforatorFlapsLessonScaffold` was revised in place. No duplicate lesson was created and the existing Foundations Study Room route was retained.

## Implementation QA changes

- Retained the existing seven core teaching sections and added an eighth section for freestyle, propeller and keystone perforator-based flaps.
- Preserved all seven section-level Knowledge Check checkpoints. Each checkpoint keeps its answer hidden until the learner chooses to reveal it; the end-of-lesson Knowledge Check remains available for scored recall.
- Expanded the Knowledge Check from 12 to 14 questions and standardised all 14 to five answer options.
- Corrected incomplete learner-facing wording in the perforator-quality and ALT-thickness questions and explanations.
- Added source-supported propeller-flap rotation (usually 90–180 degrees around an off-centre perforator) and clarified that a keystone flap is better described as a perforator-based advancement flap, not a true island flap.
- Added UEMS 2024.31 source mapping for pp. 134–135, which explicitly includes perforator and angiosome anatomy for local, regional and distal flap planning, flap classification, flap advantages/disadvantages, donor-site considerations, microsurgery, preoperative investigations, angiographic interpretation, postoperative monitoring and complications.
- Replaced generic, unverified UEMS competency labels with statements traceable to the actual UEMS syllabus wording.
- Retained the existing Study Room registration; the existing App import and route were not duplicated.

## Validation

- Eight teaching sections.
- Fourteen Knowledge Checks.
- All 14 questions have five options.
- Correct-answer indices are within their option arrays.
- Seven section-level checkpoints retained/restored with learner-controlled answer reveal.
- Source references recorded for Janis Chapter 5, Q&A Companion Chapter 5 and UEMS 2024 pp. 134–135.
- Lesson version updated to `0.1.1`, last reviewed `2026-12-05`.

## Status and limitations

**Implementation QA: complete.**  
**Independent clinical approval: pending.**  
**Source status: `inspected`, not `reviewed` or `approved`.**

This pass does not grant clinical approval, learning-ready status, XP/mastery eligibility or independent expert sign-off. The established independent clinical review gate remains required.
