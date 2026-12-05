# Pearls of Wisdom Chapter 18 — Breast Augmentation

**Audit date:** 2026-12-06  
**Primary source:** *Plastic & Reconstructive Surgery Board Review: Pearls of Wisdom*, 3rd ed. (2016), Chapter 18, printed pp. 143–147 (references continue pp. 147–150).  
**Cross-check:** Janis, *Essentials of Plastic Surgery*, 3rd ed. (2022), Chapter 51, “Breast Augmentation,” pp. 686–709; Jones and Janis, *Essentials of Plastic Surgery: Q&A Companion*, 2nd ed. (2023), Chapter 51, pp. 462–471; UEMS European Training Requirements for PRAS, Version 2/2024, Aesthetic Surgery and Breast Surgery, printed pp. 19 and 30–31, with procedural competencies on p. 37.

## Audit outcome

- Inspected the Pearls Chapter 18 question set, printed pp. 143–147, and checked the chapter's full topic coverage against the existing PLASTQUEST lesson.
- No pre-existing `pearls:ch18:` flashcards were present. Added **16 original recall cards** to `src/data/pearlsFlashcards.ts`.
- Every card maps to the existing `breast-augmentation` lesson and an existing section ID. No new lesson, route or topic was created.
- The existing Breast Augmentation lesson is already comprehensive: 19 teaching sections and 20 Knowledge Check questions. The lesson covers indications, contraindications, history, examination, measurements, implant types, surface/shape, incision, pocket planes, dual plane, IMF, operative principles, postoperative care, contracture, rupture/imaging, malposition, BIA-ALCL, revision and consent.
- Existing teaching content and Knowledge Check → Reveal Answer behaviour were preserved. No lesson or interaction edits were needed.
- New card IDs use the `pearls:ch18:` prefix and were checked against the existing flashcard file before insertion.
- Learner-facing cards contain no book names, source citations, page references or clinical-validation labels.

## New card coverage (16)

1. Breast base width as the primary guide to implant width.
2. High-five breast analysis variables.
3. Interpretation and limits of the superior-pole pinch test.
4. Subglandular pocket trade-offs.
5. Subpectoral pocket and double-bubble risk in ptotic/atrophic breasts.
6. Anatomical principle and purpose of dual-plane augmentation.
7. Transaxillary sensory nerve risks.
8. Case selection limitations for the transaxillary approach.
9. Periareolar incision considerations in small or poorly defined areolae.
10. Long-term tissue attenuation from oversized implants.
11. Factors associated with visible/palpable rippling.
12. Double-bubble risk in tuberous breast augmentation.
13. Symmastia mechanism and risk factors.
14. Imaging changes after breast fat grafting.
15. Late peri-implant seroma differential and investigation.
16. Why suspicious post-fat-grafting imaging cannot be assumed benign.

## Important source comparisons and safeguards

- **Implant dimensions:** Pearls identifies breast base width as the key determinant of maximum implant size. Janis expands planning to skin stretch, parenchymal fill, nipple-to-IMF distance and tissue coverage. Cards teach base width as the starting dimension, not as a sole determinant of volume.
- **High-five system:** The relevant variables are base width, skin stretch, parenchymal fill and nipple-to-IMF distance, interpreted together. The card avoids promising a cup-size conversion or guaranteed postoperative result.
- **Pinch test:** Pearls and the Q&A describe approximately 2 cm of superior-pole pinch as a useful guide when considering subglandular placement. This is retained as a planning threshold, not a rigid universal cutoff; patient anatomy and implant dimensions remain decisive.
- **Pocket selection:** Subglandular placement can avoid pectoralis animation and provide direct IMF control, but thin coverage may increase visibility, palpability and rippling. Historical capsular-contracture rates are not reproduced as current universal rates.
- **Subpectoral/dual plane:** A ptotic or atrophic gland may remain below a high implant and create a double-bubble contour. Dual plane combines subpectoral coverage with tailored lower-pole glandular release; it is not a single fixed dissection for all breasts.
- **Incisions:** Transaxillary dissection risks the intercostobrachial and medial brachial cutaneous nerves and offers less direct pocket control. The card avoids presenting a remote scar as automatically superior. Periareolar suitability depends on areolar size, border definition, implant insertion requirements and scar considerations.
- **Oversized implants:** Janis emphasises irreversible parenchymal and skin thinning, increased palpability and traction rippling when implant volume exceeds envelope capacity. This is prioritised over arbitrary volume limits.
- **Rippling:** Thin soft-tissue coverage and a subglandular pocket are key considerations. The older source's association with textured surfaces is not presented as a contemporary recommendation; textured implants have important safety concerns and device-specific regulatory status.
- **Symmastia:** Excessive medial dissection, oversized/wide-base implants, repeated enlargement and chest-wall anatomy can contribute. The prevention principle is to respect the medial pocket boundary and select an implant compatible with the breast footprint.
- **Fat grafting and imaging:** Fat necrosis can cause oil cysts and calcifications, but suspicious findings must undergo standard breast imaging assessment and biopsy when indicated. Do not dismiss a suspicious mass as fat necrosis solely because fat grafting was performed.
- **Late seroma:** The historical “double capsule” description is not used as a final diagnosis. Late peri-implant fluid requires investigation for BIA-ALCL and other causes, with appropriate imaging and aspiration/cytology/immunohistochemistry, including CD30 when BIA-ALCL is suspected.
- **Deliberate exclusions:** Did not carry forward old antibiotic pocket-irrigation recipes, historic incision-specific contracture multipliers, fixed infection/rupture/reoperation rates, or the old FDA MRI schedule as current universal advice. These are dated, device- and jurisdiction-dependent, or require current local guidance.

## UEMS mapping

UEMS ETR PRAS Version 2/2024 requires assessment and accurate recording of aesthetic breast concerns, management planning, counselling and consent, psychological suitability, risk-benefit analysis and management of dissatisfaction. The breast syllabus includes breast augmentation via different routes and planes, with intermediate/advanced competencies including asymmetric augmentation, synchronous augmentation-mastopexy and correction of tuberous breast deformity. The existing lesson and new cards support this knowledge base; UEMS procedural competence requires supervised clinical experience beyond flashcard recall.

## Existing lesson review

- Existing lesson: `src/LearningEngine/breastAugmentationLesson.ts`.
- Existing lesson contains 19 teaching sections and 20 Knowledge Check items.
- All new cards map to existing section IDs: `ba-measurements`, `ba-pocket-planes`, `ba-dual-plane`, `ba-incisions`, `ba-implant-types`, `ba-imf`, `ba-malposition-deformity`, and `ba-cancer-screening-bia-alcl`.
- No edits to the lesson or its Knowledge Check were necessary. Existing reveal-answer interaction remains unchanged.

## Release checks

- [x] Pearls Chapter 18 printed pp. 143–147 inspected.
- [x] Janis Essentials Chapter 51 inspected.
- [x] Q&A Companion Chapter 51 inspected.
- [x] UEMS ETR PRAS 2024 Aesthetic Surgery and Breast Surgery sections inspected.
- [x] Existing Breast Augmentation lesson and section IDs inspected.
- [x] Existing 20-item Knowledge Check preserved.
- [x] 16 original Chapter 18 cards added; no pre-existing Chapter 18 Pearls cards were present.
- [x] Duplicate-ID check passed before insertion.
- [ ] Flashcard, review-document and roadmap CI success after final commits.
- [ ] Final project-wide mobile/desktop visual acceptance remains a separate end-stage task.

## Next step

Continue in canonical Pearls order with **Chapter 19 — Breast Implant Efficacy and Safety (printed p. 151 onward)**. Inspect the existing implant safety lesson, BIA-ALCL/BIA-SCC coverage, current implant surveillance content and existing Knowledge Checks before adding anything. Give priority to current device safety, late seroma/mass work-up, rupture, systemic symptoms and patient counselling; do not reproduce outdated implant safety claims or historical risk figures as current.
