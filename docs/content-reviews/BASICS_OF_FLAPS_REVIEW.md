# Basics of Flaps — implementation QA review

**Date:** 2026-12-04  
**Lesson:** Foundations → Basics of Flaps  
**Primary source:** *Essentials of Plastic Surgery*, 3rd ed., Chapter 4, pp. 33–55  
**Supporting source:** *Essentials of Plastic Surgery: Q&A Companion*, Chapter 4, pp. 29–45  
**Curriculum mapping:** UEMS 2024.31 Revised ETR, reconstructive techniques for skin and soft-tissue surgery and head-and-neck reconstruction, pp. 104–105 and 134–135

## Review scope

The existing `basicsOfFlapsLessonScaffold` was reviewed in place. No duplicate lesson was created. The existing Study Room route in `src/App.tsx`, Medical Search topic in `src/components/KnowledgeSearch.tsx`, automatic full-text registration through `src/data/lessonSearchIndex.ts`, and Foundations topic registration were verified and retained.

## Implementation QA changes

- Retained the eight-section teaching structure and expanded the lesson to 14 single-best-answer Knowledge Checks.
- Standardised every Knowledge Check to five answer options; correct-answer indices were preserved for the original ten questions.
- Corrected the incomplete Mathes–Nahai checkpoint wording.
- Corrected the incomplete perforator-flap distractor referring to an unspecified artery.
- Added the three venous-flap patterns and clarified that venous-flap perfusion mechanisms and survival are less predictable.
- Expanded Z-plasty teaching with theoretical central-limb length gains at 30°, 45° and 60° and the limitation of theoretical gains in clinical tissue.
- Added the source-supported Limberg versus Dufourmentel angle distinction.
- Clarified the physical flap-survival measures of maintaining moisture at flap edges and avoiding local hypothermia.
- Removed learner-facing source-attribution wording from the flap-survival section.
- Strengthened explanations so they provide the clinical rationale rather than merely repeating the correct option.
- Corrected the Q&A Companion page mapping to pp. 29–45 and recorded the relevant UEMS curriculum pages. The `sourceCrosswalk.ts` node is now `source-mapped` with verified Janis, Q&A Companion and UEMS source records. No numeric UEMS competency code was invented; `uemsCompetencies` remains empty.
- Updated lesson metadata to version `0.1.1` and `lastReviewed: 2026-12-04`.

## Validation

- 8 teaching sections retained.
- 14 Knowledge Checks present.
- All 14 Knowledge Checks have exactly five options.
- All correct-answer indices are within the option arrays.
- No malformed Mathes–Nahai checkpoint remains.
- No learner-facing source-attribution phrase remains in the lesson content.
- Source review status remains `inspected`.
- Study Room route, Medical Search topic and full-text search index registration verified.
- Source Crosswalk status is `source-mapped`; content is not `reviewed` or `learning-ready`.
- CI run `47423554681` passed `npm install`, `npm run build` and `npm run worker:check`.

## Status and limitations

**Implementation QA: complete.**  
**Independent clinical approval: pending.**  
**Source status: `inspected`, not `reviewed` or `approved`.**

This review does not grant clinical approval, learning-ready status, XP/mastery eligibility, or independent expert sign-off. The lesson must remain ineligible for those states until the established independent clinical review gate is completed.
