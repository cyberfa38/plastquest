# Brachioplasty — Internal Content Review

**Status:** Source review completed; technical CI pending.

## Source basis
- Jeffrey E. Janis, Essentials of Plastic Surgery, 3rd ed. (2022), Chapter 119, pp. 1677–1689.
- Alex P. Jones and Jeffrey E. Janis, Essentials of Plastic Surgery: Q&A Companion, 2nd ed. (2023), Chapter 119, pp. 1062–1069.
- UEMS European Training Requirements for PRAS, Version 2/2024, Body Contouring, Liposuction and Fat Grafting module, pp. 25–27.

## Content audit
- 20 unique teaching sections.
- 21 unique Knowledge Check questions, each with five options and valid answer index.
- 13 existing explanations expanded with specific anatomy, technique or clinical decision rationale; one new MABC nerve injury question added.
- Existing Study Room route/import/direct availability confirmed; no duplicate route/topic created.
- `sourceReviewStatus` set to `reviewed`.

## Material revisions
- Removed explicit UEMS/source-attribution wording from the learner-facing lesson and question stem. Replaced the curriculum-level question with a clinically relevant psychological-suitability and realistic-expectations scenario; retain source mapping only in this internal review.
1. Expanded the posterior/inferior distribution of upper-arm fat and the rationale for preserving approximately 0.5 cm of subcutaneous fat.
2. Clarified the deep investing fascia as the protective plane and the MABC nerve as a superficial nerve at risk; specified its course with the basilic vein and its average fascial piercing point 14 cm proximal to the medial epicondyle.
3. Strengthened deformity classification and opposite-vector excision logic, including Type IIC lateral chest-wall extension.
4. Expanded contraindication and scar counselling rationale, including secondary arm lymphedema after axillary node dissection.
5. Clarified mini-brachioplasty selection and the need for good skin quality; standard brachioplasty for moderate/severe skin excess.
6. Added MABC nerve-end management after transection to reduce painful neuroma risk.
7. Distinguished seroma (repeated aspiration) from lymphocele (may require marsupialisation and secondary-intention healing).
8. Preserved the UEMS distinction: brachioplasty is explicitly listed as an ADVANCED technical procedure; the module does not assign a brachioplasty-specific knowledge tier.

## Release checks
- [x] Janis Chapter 119 inspected.
- [x] Q&A Companion Chapter 119 inspected.
- [x] UEMS body-contouring module pp. 25–27 inspected.
- [x] Unique section and question IDs.
- [x] Five options and valid answer indices for all questions.
- [x] Clinical explanations expanded.
- [ ] Latest `npm install`, `npm run build`, `npm run worker:check` CI success.
- [ ] Final project-wide mobile/desktop visual acceptance after curriculum completion.

## Learner-facing editorial rule
Keep book names, chapter numbers, page references and source-attribution language out of lesson content and question stems. Source mapping belongs only in this internal review document.
