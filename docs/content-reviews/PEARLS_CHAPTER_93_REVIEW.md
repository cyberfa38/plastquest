# Pearls Chapter 93 — High-Yield Topics Review

**Date:** 2026-12-06  
**Primary source:** *Plastic and Reconstructive Surgery Board Review: Pearls of Wisdom*, 3rd edition (2016), Chapter 93, printed pp. 871–986.  
**Implementation:** `src/data/pearlsChapter93.ts`  
**Aggregate registration:** `src/data/pearlsFlashcards.ts`

## Learner-facing catalogue

The Chapter 93 question section has been curated into **514 cards across 17 topic groups**:

| Deck | Cards | Scope |
|---|---:|---|
| Aesthetic High Yield | 35 | Eyelid/brow aesthetics, rhinoplasty, otoplasty, facial rejuvenation and chin/genioplasty |
| Breast Aesthetic & Reduction High Yield | 27 | Augmentation, reduction, mastopexy, implant issues, ptosis, gynecomastia and congenital breast shape |
| Breast Reconstruction & Pathology High Yield | 21 | Breast reconstruction, oncology/pathology, imaging, breast anatomy and flap-related issues |
| Skin & Laser High Yield | 32 | Skin resurfacing, topical agents, laser safety, tattoo treatment, injectables and pigmentary risk |
| Skin Oncology & Vascular Anomalies High Yield | 35 | Cutaneous lesions and malignancies, syndromes, vascular anomalies and source-described management |
| Skin Grafting & Tissue Substitutes High Yield | 20 | Graft types, graft infection, skin substitutes, Integra, tissue expansion and wound contraction |
| Trunk & Lower Extremity High Yield | 32 | Liposuction, abdominoplasty, body contouring, brachioplasty, thigh lift and related complications |
| Hand Anatomy, Nerve & Tendon High Yield | 35 | Nerve anatomy/compression, tendon function, wrist anatomy and hand biomechanics |
| Hand Congenital & Deformity High Yield | 26 | Congenital hand anomalies, radial club hand, syndactyly and selected contractures |
| Hand Trauma & Reconstruction High Yield | 35 | Open fractures, dislocations, amputations, hand flaps, replantation and extremity reconstruction |
| Hand & Wrist Clinical Problems High Yield | 26 | Hand tumours, osteomyelitis, opponensplasty, carpal anatomy and wrist conditions |
| Reconstructive High Yield | 30 | Ear, eyelid, lip, nose, mandible, facial nerve and soft-tissue reconstruction |
| Microsurgery & Flap High Yield | 35 | Free-flap monitoring, flap anatomy, pedicles, donor morbidity and microsurgical principles |
| Craniofacial High Yield | 30 | Cleft embryology/repair, craniosynostosis, craniofacial syndromes, distraction and airway |
| Facial Trauma High Yield | 30 | Primary survey, orbital, frontal sinus, NOE, ZMC, mandibular/condylar and panfacial fractures |
| Burns & Wound Healing High Yield | 30 | Burn physiology, resuscitation, chemical/frostbite injury, wound infection, pressure injury and contracture |
| Comprehensive & Perioperative High Yield | 35 | Office-based anaesthesia, perioperative risks, hair restoration, lymphedema, coding and selected comprehensive topics |

Questions are alphabetically sorted within each topic group. Trunk & Lower Extremity remains one combined group. Breast and hand content are divided into clinically coherent decks to keep learner-facing groups manageable.

## Source coverage

- Aesthetic and breast high-yield topics: printed pp. 871–890
- Body contouring and skin/laser: pp. 891–896
- Craniofacial and facial trauma topics: pp. 897–926
- Hand and extremity surgery: pp. 927–955
- Comprehensive and perioperative topics: pp. 956–960
- Microsurgery, burns, wound healing, vascular anomalies, skin oncology and graft substitutes: pp. 959–986

The question section ends on printed p. 986; the reference list follows. Page provenance is retained in card metadata. The selected cards cover the source's high-yield material; the count should not be interpreted as a verbatim transcription of every source question.

## Structural QA

- 514 card records.
- All card IDs and question stems are unique within Chapter 93.
- All 17 topic groups contain 20–35 cards and are alphabetically sorted.
- No blank question, answer, page-reference or lesson-routing fields were found.
- Chapter 93 remains imported once and registered once in `pearlsFlashcards.ts`.
- Facial fractures remain included in Facial Trauma High Yield.
- Source provenance and editorial review status must remain hidden from learner-facing UI.

## Content and safety review notes

- Cards are source-extracted and rewritten as concise recall prompts; they are not copied question/answer pairs.
- Source-specific figures and terminology are retained as such. Older source recommendations and classifications are not represented as current universal clinical guidance.
- Clinical validation status remains `source-extracted`. This review does not claim independent specialist sign-off or current-guideline validation.
- No facts should be added to fill a deck or meet a target card count. If a source answer is unclear or absent, retain that uncertainty rather than inventing an answer.

**Chapter 93 status:** source question-page coverage through p. 986 is curated. Structural QA is complete, and final CI runs #3496, #3497 and #3498 passed `npm install`, `npm run build` and `npm run worker:check`. Chapter 93 is technically closed; clinical validation remains source-extracted and is not represented as independent specialist sign-off or current-guideline validation.  
**Pearls sequence:** Chapters 1–93 are covered; this edition has no Chapter 94.
