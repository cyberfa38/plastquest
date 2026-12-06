# Pearls Chapter 93 — High-Yield Topics Review

**Date:** 2026-12-06  
**Primary source:** *Plastic and Reconstructive Surgery Board Review: Pearls of Wisdom*, 3rd edition (2016), Chapter 93, beginning p. 871.  
**Implementation:** `src/data/pearlsChapter93.ts`  
**Aggregate registration:** `src/data/pearlsFlashcards.ts`

## Learner-facing catalogue

The chapter currently contains 194 cards in seven topic groups:

| Deck | Cards | Scope |
|---|---:|---|
| Aesthetic High Yield | 35 | Eyelid/brow aesthetics, rhinoplasty, otoplasty, facial rejuvenation and chin/genioplasty |
| Breast High Yield | 48 | Breast anatomy, augmentation, reduction, mastopexy, reconstruction, imaging, congenital deformities, gynecomastia and pathology |
| Skin & Laser High Yield | 12 | Skin resurfacing, topical agents, laser safety and skin lesions |
| Trunk & Lower Extremity High Yield | 9 | Liposuction, abdominoplasty, body contouring and related complications |
| Reconstructive High Yield | 30 | Ear, eyelid, lip, nose, mandible, facial nerve and soft-tissue reconstruction |
| Craniofacial High Yield | 30 | Cleft embryology/repair, craniosynostosis, craniofacial syndromes, distraction and airway |
| Facial Trauma High Yield | 30 | Primary survey, orbital, frontal sinus, NOE, ZMC, mandibular/condylar and panfacial fractures |

Questions are alphabetically sorted within each topic group. The Trunk & Lower Extremity group is intentionally combined but remains incomplete pending the remaining source Body Contouring questions. Breast has 48 cards because the source section spans multiple distinct clinical and anatomical areas; source coverage takes priority over an arbitrary cap.

## Structural QA

- 194 card records; all IDs are unique.
- No duplicate question stems were detected within Chapter 93.
- All seven topic groups are alphabetically sorted by question stem.
- Four existing breast cards were moved from Skin & Laser to Breast; five chin/genioplasty cards were moved to Aesthetic; nine body-contouring cards were moved to Trunk & Lower Extremity.
- Chapter 93 remains imported once and registered once in `pearlsFlashcards.ts`.
- Existing `lessonId` and `sectionId` mappings are retained as Study Room routing metadata; learner-facing catalogue grouping uses world/topic.
- Facial fractures remain included in Facial Trauma High Yield.

## Source-fidelity safeguards

- New Breast cards are based on the source questions and answers on printed pages 871–877. Related facts were combined only where they assess the same topic; unrelated concepts were kept separate.
- Source-specific historical figures and coding details are represented as what the source reports, not as current universal recommendations.
- No independent guideline update or outside clinical detail is presented as if it came from Pearls of Wisdom.
- Cards remain marked `source-extracted`; this review does not claim independent specialist sign-off.
- Learner-facing UI must continue to hide source provenance and editorial review status.

## Content and safety review notes

- The deck covers both clinical decision-making and core anatomy/classification recall; trauma cards retain primary-survey and associated-injury priorities.
- Fracture-management answers are framed around injury pattern, occlusion, ocular function, displacement, age and associated injury rather than presenting one operative sequence as universal.
- Orbital emergency content distinguishes immediate decompression for vision-threatening retrobulbar haemorrhage from routine fracture repair decisions.
- Nasal septal haematoma is treated as an urgent drainage problem because of cartilage-necrosis risk.
- Frontal sinus management is individualised to posterior-table injury, dural/CSF leak status and outflow-tract patency.
- Aesthetic and reconstructive procedure selection is qualified by anatomy, tissue quality, function, defect size and patient-specific factors where relevant.
- Source page references are retained in card metadata. Learner-facing UI must continue to hide source provenance and editorial review status.

## Status and limitations

Cards remain marked `source-extracted`. This catalogue and structural review do not constitute independent specialist sign-off or a claim that every management detail has been independently validated against current guidelines. Any time-sensitive recommendations should be checked against current authoritative guidance before clinical use.

**Chapter 93 catalogue target:** complete — five 30-card decks, no learner-facing micro-decks.  
**Pearls sequence:** Chapters 1–93 complete; this edition has no Chapter 94.
