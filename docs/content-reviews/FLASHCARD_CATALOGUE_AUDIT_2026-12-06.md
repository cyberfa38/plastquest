# PLASTQUEST Flashcard Catalogue Audit — 2026-12-06

**Scope:** All previously authored flashcards in `src/data/pearlsFlashcards.ts`, including Pearls of Wisdom cards and supplementary Janis/Essentials reinforcement cards.  
**Purpose:** Remove fragmented micro-decks, balance topic taxonomy, and run a structural/content-integrity gate before continuing with Pearls Chapter 26.  
**Status:** Catalogue and taxonomy pass completed; final CI verification and remaining card-level clinical review are still required.

## Catalogue snapshot

- Total curated cards: **723**
- Learner-facing topic decks: **28**
- Duplicate card IDs: **0**
- Cards missing a question, answer, explanation, topic, world, lesson mapping, section mapping or source provenance field: **0**
- Existing lesson/section references validated against their current lesson schemas: **656 cards checked, 0 invalid section IDs**.
- Cards in the standalone History and Lasers custom destinations: **67**; these topics do not currently have a dedicated interactive lesson, so their custom identifiers are retained rather than falsely mapped to unrelated lesson sections.
- Legacy lesson/section mapping corrections made during this pass: **398 cards**.
- Exact duplicate question stems: **0**
- All cards retain stable IDs and internal provenance. The `pearls:` ID prefix is a legacy stable identifier and is not a guarantee that the source metadata is Pearls; supplementary Janis/Essentials cards retain their actual source title/chapter metadata.

## Final topic distribution

| Learner-facing topic deck | Cards |
|---|---:|
| Hand infections | 20 |
| Lasers | 33 |
| Soft-tissue fillers | 31 |
| Hair transplantation | 25 |
| Benign and malignant masses of the hand | 20 |
| Hand Arthritis | 20 |
| Dupuytren disease | 20 |
| Nerve compression syndromes | 22 |
| History of Plastic Surgery | 29 |
| Periorbital and Eyelid Surgery | 35 |
| Neurotoxins | 26 |
| Brow Lift | 29 |
| Face Lift | 35 |
| Otoplasty | 31 |
| Rhinoplasty | 36 |
| Skin Resurfacing | 35 |
| Chemical Peels | 32 |
| Alloplastic Facial Augmentation | 29 |
| Body contouring | 27 |
| Suction lipectomy | 23 |
| Breast anatomy and embryology | 20 |
| Breast augmentation | 20 |
| Breast implant safety | 20 |
| Breast cancer | 25 |
| Skin-sparing mastectomy | 20 |
| Nipple-Sparing Mastectomy | 20 |
| Implant-based and nipple–areolar reconstruction | 20 |
| Autologous Breast Reconstruction | 20 |

Rhinoplasty remains at 36 because the additional card is clinically distinct and moving it would create an artificial micro-deck or misclassify its learning objective. No high-value card was deleted to force an exact numerical ceiling.

## Catalogue and taxonomy corrections

1. **Periorbital and Eyelid Surgery:** consolidated the former Blepharoplasty (15), Blepharoptosis (6), Periorbital anatomy (10) and Eyelid reconstruction (1) labels into one 35-card deck. The original lesson IDs and section IDs remain distinct.
2. **Hand Arthritis:** consolidated the 17 rheumatoid-hand and 3 osteoarthritis-hand cards into one 20-card deck. The underlying disease-specific lesson mappings remain unchanged.
3. **Hand masses:** expanded from 19 to 20 with a Hildreth-sign card for glomus tumour assessment.
4. **Dupuytren disease:** expanded from 19 to 20 with a clinical decision card on the limits and risks of correcting longstanding PIP contracture.
5. **Lasers:** moved four hair-removal/laser cards out of the separate Foundations world and into the Aesthetic Surgery world so the learner sees one coherent 33-card Lasers deck.
6. **Skin Resurfacing / Chemical Peels:** moved the chemical-peel depth-classification and antiviral-prophylaxis cards into Chemical Peels. This balances the decks at 35 and 32 without changing their lesson mappings.
7. **Breast:** retained the previously audited balanced distribution of 20–25 cards across eight coherent decks.

## Content quality observations

- Existing Chapter 2–24 review records were checked as the editorial audit trail. They document chapter scope, source comparisons, clinically important corrections, deliberate exclusions and the distinction between editorial cross-checking and independent clinical validation.
- Hand infection, hand masses, Dupuytren disease, compression neuropathies, rheumatoid arthritis and hand osteoarthritis source/lesson reviews were also checked. The current recall cards were inspected for clinical relevance, concise answers and meaningful explanations.
- The new Hildreth-sign card presents the test as a supportive clinical adjunct, not a stand-alone diagnostic test.
- The new Dupuytren PIP card emphasises secondary joint/volar soft-tissue contracture and the risks of forceful correction.
- No Study Room lesson, route, teaching section, Knowledge Check, Reveal Answer interaction or learner progress mechanism was created or removed.
- Source metadata remains internal; no learner-facing bibliography, source labels or editorial status badges were introduced.
- The 2016 Pearls source is not treated as a current protocol. Time-sensitive treatment claims and historical numerical thresholds remain subject to current-source verification.

## Supplementary-source and learner-facing content recheck
- Reviewed the 27 supplementary cards whose provenance is Janis/Essentials/Q&A Companion rather than the Pearls primary source. They cover laser parameters and HSV prophylaxis, filler material selection and vascular complications, hair transplantation, brow-lift fixation/planes, otoplasty anatomy/timing, chemical-peel safety and chin implant selection.
- Removed explicit learner-facing book/source attribution. Rewrote the HA filler vascular-occlusion card to remove a fixed historical dose and teach prompt treatment, perfusion reassessment and current local protocols.
- Rechecked the related current literature: a 2025 rapid-access review (PMID 41026735; DOI 10.1097/PSN.0000000000000634) and a 2026 expert-informed algorithm (DOI 10.1093/asjof/ojag188) support prompt, repeated high-dose/pulsed treatment while reflecting protocol variation; the deck does not prescribe one universal dose.

## Lesson mapping validation
- Compared the flashcard destinations against the current section IDs in the corresponding Study Room lesson modules.
- Corrected 398 legacy lesson/section mappings, including Otoplasty, hand infections, hand masses, filler complications, hair transplantation, periorbital/eyelid surgery, neurotoxins, brow lift, facelift, rhinoplasty, craniofacial implants and body-contouring topics.
- Validated all 656 cards assigned to an existing lesson module: no invalid section IDs remain. The 67 cards in History of Plastic Surgery and Lasers retain intentional custom destinations because there is no dedicated interactive lesson module for those topics.
- Existing lesson content and Knowledge Check interactions were not modified.

## Remaining release gate

- Run and verify the repository build and Worker checks after the final catalogue edits.
- Continue targeted card-level clinical review of supplementary source cards and any flagged wording; do not treat this catalogue pass as independent specialist sign-off.
- Do not continue to Pearls Chapter 25 until the full pre-existing catalogue quality gate and CI checks are complete.

## Canonical continuation

After the audit and release gate are closed, continue with **Pearls of Wisdom Chapter 25 — Breast Reconstruction: Microsurgery and Autologous Reconstruction (printed p. 211 onward)**. The canonical Pearls sequence is unchanged. This historical pre-Chapter 25 audit record is retained for traceability.

## Post-Chapter 25 catalogue update — 2026-12-06
- Added 28 Chapter 25 cards in a new **Microsurgical Breast Reconstruction** deck, mapped to existing autologous reconstruction lesson sections.
- Current catalogue after Chapter 25: **751 cards across 29 learner-facing topic decks**. The pre-Chapter 25 structural audit snapshot remains 723 cards across 28 decks.
- The new microsurgical deck has 28 cards; the existing Autologous Breast Reconstruction deck remains 20 cards. The two decks are distinct to avoid inflating one broad deck beyond the 20–35 target.
- Internal Chapter 25 review: `docs/content-reviews/PEARLS_CHAPTER_25_REVIEW.md`.


## Chapter 26 correction — 2026-12-06
- The attempted Chapter 26 batch was not derived and structured from the actual Pearls chapter and therefore did not meet the agreed workflow. Its 26 cards were removed from the catalogue.
- The catalogue remains at **751 cards across 29 decks**, pending a proper Pearls-first Chapter 26 review.
- The Chapter 26 review file is retained only as a withdrawn-draft notice. The canonical next chapter is Chapter 26, not Chapter 27.


## Chapter 26 catalogue update — 2026-12-06
- Added 80 original Chapter 26 cards in three new Pearls-derived topic decks: Radiation Biology and Treatment Principles (22), Radiation Injury and Head-and-Neck Reconstruction (29), and Breast Reconstruction and Radiotherapy (29).
- Current catalogue: **831 cards across 32 learner-facing topic decks**. This supersedes the 751-card/29-deck snapshot recorded after Chapter 25 and the temporary 751-card count during Chapter 26 rollback.
- Chapter 26 cards were derived directly from Pearls pp. 217–226. Study Room was not used to create, order or organise them.
- Internal Chapter 26 review: `docs/content-reviews/PEARLS_CHAPTER_26_REVIEW.md`.
- The source-map and roadmap continuation pointers now advance to Chapter 27. Build and Worker checks remain to be verified.


## Chapter 27 catalogue update — 2026-12-06
- Added 68 original Chapter 27 cards in three Pearls-derived decks: Gynecomastia: Clinical Foundations and Aetiology (22); Gynecomastia: Diagnostic Work-up and Non-operative Management (23); Gynecomastia: Surgical Planning and Techniques (23).
- Current catalogue: **899 cards across 35 learner-facing topic decks** (831 cards/32 decks after Chapter 26, plus 68 cards/3 decks).
- Chapter 27 cards were derived directly from Pearls pp. 231–238. Study Room was not used to create, order or organise them.
- Internal review: `docs/content-reviews/PEARLS_CHAPTER_27_REVIEW.md`.
- Build and Worker checks for the Chapter 27 commit are pending verification.


## Chapter 28 catalogue update — 2026-12-06
- Added 70 original Chapter 28 cards in three Pearls-derived decks: Reduction Mammoplasty: Patient Assessment and Operative Principles (24); NAC Perfusion, Complications and Revision (20); Mastopexy, Tuberous Breast and Augmentation-Mastopexy (26).
- Current catalogue: **969 cards across 38 learner-facing topic decks** (899 cards/35 decks after Chapter 27, plus 70 cards/3 decks).
- Chapter 28 cards were derived directly from Pearls pp.239–245. Study Room was not used to create, order or organise them.
- Internal review: `docs/content-reviews/PEARLS_CHAPTER_28_REVIEW.md`.
- Chapter 26 duplicate export was corrected; the Chapter 26, 27 and 28 arrays are each spread into the exported catalogue once.
- Build and Worker checks for the Chapter 28 commits are pending final verification.


## Final global catalogue consolidation — 2026-12-06

The complete sequential Pearls pass through Chapter 93 and supplementary cards are now included in the global learner-facing audit.

- **Final catalogue:** 2,976 curated cards across **105 visible topic decks**.
- **Integrity:** 2,976 unique IDs; 2,976 unique normalised question stems; all required card fields present.
- **Alphabetical order:** cards are ordered by question text within every learner-facing deck and within active topic sessions.
- **Deck-size policy:** no learner-facing deck below 20 cards. All decks contain 20–35 cards except one documented exception: **Rhinoplasty (36)**. Its 36 cards cover distinct clinical objectives; moving one card would create an artificial fragment or misclassify its learning objective.
- **Micro-deck consolidation:** the previous 44 sub-20-card lists were consolidated into coherent learner-facing groups. The original `lessonId` and `sectionId` values remain unchanged, so Study Room routing and source-to-lesson traceability are preserved. Only the learner-facing `world`/`topic` grouping is normalised.
- **Balanced splits:** Microsurgery (20/21), Perforator Flaps (23/24), and Lower Extremity Reconstruction (26 soft-tissue/flap concepts; 24 orthopaedic concepts) were divided by their clinical learning objectives rather than truncated.
- **Other coherent consolidations:** congenital/benign breast conditions (35); auricular reconstruction (34); congenital ear conditions/otoplasty (26); cleft lip/palate (31); eyelid surgery/reconstruction (23); head-and-neck reconstruction (23); scalp/calvarial reconstruction (21); hand arthritis (32); flap principles/perforator planning (27); soft-tissue reconstruction adjuncts (22); wound healing/scars/pressure injuries (33); and two melanocytic/melanoma decks (25 and 26).
- **Duplicate-stem corrections:** four repeated question stems were differentiated into complementary prompts: pseudogynecomastia after massive weight loss; Mayfield stage III perilunate instability; associated assessment in Pfeiffer syndrome; and the laboratory pattern of Kasabach–Merritt phenomenon.
- **Clinical traceability:** card IDs, answers, explanations, source metadata, lesson mappings and section mappings were retained. No Study Room lesson content or Knowledge Check was modified by the catalogue normalisation.
- **Automated release gate:** `scripts/check-flashcard-catalogue.mjs` now loads the actual TypeScript catalogue and verifies required metadata, unique IDs, unique question stems, alphabetical learner-facing order, and the minimum deck size. It permits only the documented 36-card Rhinoplasty exception; any new micro-deck or unapproved oversized deck fails the build.

The global catalogue audit is structurally complete. This is not independent specialist sign-off for every individual card; source-derived clinical content remains subject to the source-review status recorded on each card.


## Learner-facing navigation order update — 2026-12-06

- Merged the standalone **Trunk** heading into **Trunk & Lower Extremity**, so trunk, lower-extremity reconstruction and lymphedema content appear under one main heading. Internal lesson/section routing and source provenance are unchanged.
- Main headings now follow the first represented **Pearls of Wisdom chapter** in each book section, rather than alphabetical world-name order.
- Within each main heading, a **High Yield** topic deck appears first. All remaining topic decks follow alphabetical order.
- Flashcards inside each topic remain alphabetically ordered by question.
- The catalogue QA gate now verifies book-order main headings, the consolidated trunk heading, and High Yield-first/alphabetical topic ordering.
