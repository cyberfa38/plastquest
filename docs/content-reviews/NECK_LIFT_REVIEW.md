# Neck Lift — Internal Content Review

**Status:** Source review completed; technical CI pending. Not yet marked Interactive.

## Source basis
- Jeffrey E. Janis, Essentials of Plastic Surgery, 3rd ed. (2022), Chapter 113, pp. 1580–1601.
- Alex P. Jones and Jeffrey E. Janis, Essentials of Plastic Surgery: Q&A Companion, 2nd ed. (2023), Chapter 113; answer section pp. 1003–1007.
- UEMS European Training Requirements for PRAS, Version 2/2024, Aesthetic Surgery of Face, Orbit, Forehead, Scalp, Lips & Neck, pp. 19–20; used only for broad curriculum alignment.

## Content audit
- 22 unique teaching sections.
- 22 unique Knowledge Check questions; five options each and valid answer indices.
- Existing route/import in src/App.tsx confirmed; no new topic entry or duplicate route required.
- sourceReviewStatus set to reviewed.

## Material revisions
1. Clarified cervical tissue planes and distinguished supraplatysmal, interplatysmal and subplatysmal fat.
2. Added the source-supported point that supraplatysmal fat is the principal target for routine neck liposuction.
3. Added preservation of approximately 3–5 mm of subcutaneous fat on the skin flap to reduce contour irregularity.
4. Added platysmal myotomy for persistent bands, with the described anterior level at the cricoid cartilage; cautioned against a higher myotomy and an unnatural submental transition.
5. Corrected the nerve-localisation question: cervical branch supplies platysma; marginal mandibular branch supplies lower-lip depressors. The examination should assess these functions separately.
6. Expanded explanations to state the anatomical mechanism or clinical consequence rather than repeat the correct option.

## Release checks
- [x] Source chapter and Q&A answer material inspected.
- [x] Unique section and question IDs.
- [x] Five options and valid answer indices for each question.
- [x] Study Room route/import confirmed.
- [ ] npm install / npm run build / npm run worker:check latest CI success.
- [ ] Mark Interactive only after CI passes.
- [ ] Final project-wide mobile and desktop visual acceptance remains with the user after all topics are complete.

## Learner-facing editorial rule
Do not expose source names, chapter numbers, page references, or phrases such as “according to the book” in lesson text or question stems. Keep source mapping in this internal review record only.
