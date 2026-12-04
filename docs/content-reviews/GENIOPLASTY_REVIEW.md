# Genioplasty — Internal Content Review

**Status:** Source review completed; technical CI pending. Do not mark Interactive until CI passes.

## Source basis
- Jeffrey E. Janis, Essentials of Plastic Surgery, 3rd ed. (2022), Chapter 117, pp. 1650–1662.
- Alex P. Jones and Jeffrey E. Janis, Essentials of Plastic Surgery: Q&A Companion, 2nd ed. (2023), Chapter 117, pp. 1045–1051.
- UEMS European Training Requirements for PRAS, Version 2/2024, Craniomaxillofacial and Orthognathic Surgery, pp. 68–75.

## Content audit
- 23 unique teaching sections.
- 21 unique Knowledge Check questions; each has five options and a valid answer index.
- All 20 existing question explanations expanded with clinical/anatomical rationale; one new safety question added.
- `sourceReviewStatus` set to `reviewed`.
- Existing Study Room route/import exists; direct availability will be added only after CI succeeds.

## Material revisions
1. Expanded mentalis and mental nerve explanations, including the 5–6 mm osteotomy safety margin below the mental foramen.
2. Clarified the distinction between isolated chin projection and malocclusion: chin surgery alone does not correct dental-arch relationships; class II/III patterns need orthodontic/orthognathic assessment.
3. Confirmed 3D CT as the source chapter's gold standard for surgical planning and virtual planning benefits/limitations.
4. Strengthened implant indications and contraindications: mild isolated horizontal deficiency with a shallow labiomental fold; implants do not correct vertical deficiency or asymmetry.
5. Expanded osteotomy rationale: sliding for sagittal deficiency, jumping for horizontal deficiency with minor vertical excess, ostectomy/reduction for excess, interpositional graft for vertical lengthening, centralising for transverse asymmetry.
6. Clarified approach trade-offs: intraoral avoids an external scar; submental gives more precise placement and may reduce malposition/mental nerve risk; infection rates and operative times are similar in the Q&A discussion.
7. Expanded implant position, pocket size, fixation, bone erosion and sensory complication explanations.
8. Clarified the 0.8–0.9:1 soft-tissue-to-bone response ratio for osteotomy/alloplastic augmentation versus 0.25–0.50:1 for ostectomy.
9. Added an independent Knowledge Check on the minimum osteotomy safety margin.
10. Mapped only explicit UEMS competencies: intermediate alloplastic chin augmentation and advanced sliding genioplasty with plate/screw osteosynthesis. Do not overstate UEMS requirements.

## Release checks
- [x] Janis chapter inspected.
- [x] Q&A Companion questions and answer explanations inspected.
- [x] UEMS orthognathic syllabus inspected.
- [x] Unique section/question IDs.
- [x] Five options and valid answer indices for all questions.
- [x] Explanations include specific rationale.
- [ ] npm install / npm run build / npm run worker:check latest CI success.
- [ ] Add direct Study Room availability only after CI success.
- [ ] Final project-wide mobile/desktop visual acceptance remains for after all topics are complete.

## Learner-facing editorial rule
Keep source names, chapter numbers, page references and source-attribution language out of lesson text and question stems. Source mapping belongs only in this internal review document.
