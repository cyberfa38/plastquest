# Pearls Chapter 93 — High-Yield Topics Review

**Date:** 2026-12-06  
**Primary source:** *Plastic and Reconstructive Surgery Board Review: Pearls of Wisdom*, 3rd edition (2016), Chapter 93, beginning p. 871.  
**Implementation:** `src/data/pearlsChapter93.ts`  
**Aggregate registration:** `src/data/pearlsFlashcards.ts`

## Learner-facing catalogue

The chapter currently contains 235 cards in eight topic groups:

| Deck | Cards | Scope |
|---|---:|---|
| Aesthetic High Yield | 35 | Eyelid/brow aesthetics, rhinoplasty, otoplasty, facial rejuvenation and chin/genioplasty |
| Breast Aesthetic & Reduction High Yield | 27 | Augmentation, reduction, mastopexy, implant issues, ptosis, gynecomastia and congenital breast shape |
| Breast Reconstruction & Pathology High Yield | 21 | Breast reconstruction, oncology/pathology, imaging, breast anatomy and flap-related issues |
| Skin & Laser High Yield | 30 | Skin resurfacing, topical agents, laser safety, tattoo treatment, skin oncology, injectables and scars |
| Trunk & Lower Extremity High Yield | 32 | Liposuction, abdominoplasty, body contouring, brachioplasty, thigh lift and related complications |
| Reconstructive High Yield | 30 | Ear, eyelid, lip, nose, mandible, facial nerve and soft-tissue reconstruction |
| Craniofacial High Yield | 30 | Cleft embryology/repair, craniosynostosis, craniofacial syndromes, distraction and airway |
| Facial Trauma High Yield | 30 | Primary survey, orbital, frontal sinus, NOE, ZMC, mandibular/condylar and panfacial fractures |

Questions are alphabetically sorted within each topic group. Trunk & Lower Extremity remains one combined group. Topic sizes follow the catalogue policy without padding with facts absent from the source.

## Structural QA

- 235 card records; all IDs and question stems are unique.
- All eight topic groups contain 20–35 cards and are alphabetically sorted.
- Chapter 93 remains imported once and registered once in `pearlsFlashcards.ts`.
- Existing `lessonId` and `sectionId` mappings are retained as Study Room routing metadata; learner-facing catalogue grouping uses world/topic.
- Facial fractures remain included in Facial Trauma High Yield.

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
