# Pearls Chapter 93 — High-Yield Topics Review

**Date:** 2026-12-06  
**Primary source:** *Plastic and Reconstructive Surgery Board Review: Pearls of Wisdom*, 3rd edition (2016), Chapter 93, beginning p. 871.  
**Implementation:** `src/data/pearlsChapter93.ts`  
**Aggregate registration:** `src/data/pearlsFlashcards.ts`

## Learner-facing catalogue

The chapter is presented as five coherent topic decks, each containing 30 cards:

| Deck | Cards | Scope |
|---|---:|---|
| Aesthetic High Yield | 30 | Eyelid/brow aesthetics, rhinoplasty, otoplasty and facial rejuvenation |
| Skin & Laser High Yield | 30 | Skin resurfacing and topical agents, laser safety, liposuction, body contouring, breast/aesthetic adjuncts and chin augmentation |
| Reconstructive High Yield | 30 | Ear, eyelid, lip, nose, mandible, facial nerve and soft-tissue reconstruction |
| Craniofacial High Yield | 30 | Cleft embryology/repair, craniosynostosis, craniofacial syndromes, distraction and airway |
| Facial Trauma High Yield | 30 | Primary survey, orbital, frontal sinus, NOE, ZMC, mandibular/condylar and panfacial fractures |

Questions are alphabetically sorted within each learner-facing topic deck. No one-card or other micro-decks are exposed in the Flashcards catalogue.

## Structural QA

- 150 card records; 150 unique card IDs.
- Exactly 30 records in each of the five learner-facing topic groups.
- All five groups alphabetically sorted by question stem.
- One Chapter 93 import and one aggregate registration in `pearlsFlashcards.ts`.
- Existing `lessonId` and `sectionId` mappings are retained for Study Room routing. They are metadata destinations, not separate learner-facing decks.
- The catalogue groups by learner-facing world/topic. Small counts in internal lesson sections therefore do not create visible micro-decks.
- Facial fractures are intentionally included in Facial Trauma High Yield; this chapter does not exclude facial fracture material.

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
