# Nasal Reconstruction — Source and Study Room Audit

**Date:** 2026-12-05  
**Lesson:** `src/LearningEngine/nasalReconstructionLesson.ts`  
**Topic key:** `Nasal reconstruction`  
**Review status:** Source-inspected / source-mapped; independent specialist clinical validation pending.

## Sources inspected

1. **Jeffrey E. Janis, _Essentials of Plastic Surgery_, 3rd ed. (2022), Chapter 41, pp. 549–565.** Primary source inspected for the three-layer principle, defect analysis, aesthetic subunits, lining options, septal flaps, cartilage framework, local flaps, alar/soft-triangle/columellar reconstruction, paramedian forehead flap and total nasal reconstruction.
2. **_Essentials of Plastic Surgery: Q&A Companion_ (2023), Chapter 41, pp. 375–381 and related case questions.** Inspected for flap selection, soft-triangle classification and reconstruction, bilobed flap design, paramedian forehead flap elevation planes and nasal defect scenarios.
3. **_Plastic and Reconstructive Surgery Board Review: Pearls of Wisdom_, Chapter 55: Local and Regional Flaps for Head and Neck Reconstruction, pp. 533–541.** Inspected for local nasal flaps, skin grafts, bilobed flap design, nasolabial flap, dorsal nasal/Rieger flap, forehead flap vascular anatomy and composite graft limitations.
4. **_Plastic and Reconstructive Surgery Board Review: Pearls of Wisdom_, Chapter 79: Nasal Reconstruction, pp. 761–764.** Inspected for forehead flap staging, lining options, septal mucoperichondrial flap blood supply, cartilage support, donor-site management and free tissue transfer.
5. **_Plastic Surgery Case Review: Oral Board Study Guide_ (2014), Chapter 7: Nose (Cancer and Reconstruction), pp. 45–47.** Inspected for nasal cancer work-up, margin confirmation, aesthetic subunits, the 50% subunit principle and debate, skin grafts, composite grafts, local flaps and forehead flap options.
6. **UEMS European Training Requirements for PRAS, Version 2/2024, Head and Neck Surgery — Reconstruction of specific head and neck sites, pp. 106–107.** Inspected for defect assessment, reconstructive choice, anatomy/vascularity, outcomes, multidisciplinary planning, complications, donor morbidity and postoperative monitoring.

## Existing lesson and integration inventory

- 15 teaching sections in the existing order.
- 15 section-level checkpoints, each with question, expected answer and explanation.
- 20 final MCQs with unique IDs (`nr-q01`–`nr-q20`), five options each and valid correct indices.
- Added Pearls of Wisdom Chapters 55 and 79 and Case Review 2014 Chapter 7 to the lesson's internal source metadata. Existing Janis, Q&A Companion and UEMS mappings were retained.
- Confirmed direct App rendering through `LessonRenderer` for the visible “Nasal reconstruction” topic.
- Confirmed the matching `lessonSearchIndex.ts` entry and the Head & Neck topic entry in `sourceCrosswalk.ts`.
- This is a direct App lesson, not a pilot-catalog lesson. No pilot wrapper was expected or required.
- No learner-facing source-name or curriculum-level attribution was found in the lesson text or MCQ prompts.

## Source-alignment findings

### Broadly aligned

The lesson is broadly aligned with the inspected sources on:
- the three-layer approach: lining, structural support and external cover;
- defect assessment by subunit, dimensions, depth, missing layers, margin status and patient factors;
- the nine aesthetic subunits and the debated 50% subunit rule;
- the distinction between local, regional and free tissue options;
- nasal lining reconstruction with vestibular/septal mucosa, folded flaps and selected grafts;
- the Burget–Menick bipedicled mucosal advancement flap and septal pivot flap;
- cartilage framework using septum, conchal bowl or rib;
- the supratrochlear axial supply of the paramedian forehead flap;
- staged forehead flap transfer, thinning and pedicle division;
- local flap selection for dorsal, tip, alar and soft-triangle defects;
- composite conchal graft use for selected small type I soft-triangle defects;
- full-thickness alar reconstruction with lining, support and cover;
- selected free tissue transfer for extensive or total nasal reconstruction;
- complications, airway patency, donor-site morbidity and long-term functional/aesthetic follow-up.

### Coverage gaps or source nuances

1. **Paramedian forehead flap elevation planes:** Q&A Companion describes a multi-plane elevation strategy, with distal and proximal portions dissected in different planes to protect the pedicle and achieve reach. The lesson covers the supratrochlear pedicle and staged transfer but not the detailed plane transitions.
2. **Forehead flap staging detail:** Pearls describes a three-stage approach with minimal initial thinning, later thinning/framework work and subsequent pedicle division, commonly separated by 3–4 week intervals. The lesson correctly states that stage number and timing vary but does not teach this example protocol explicitly.
3. **Composite graft size/vascularity limit:** Pearls describes the limited reliable size of auricular composite grafts (approximately 1.5 cm) and the importance of keeping the graft close to a vascularised wound edge. The lesson says size and vascularity limit use but gives no quantitative boundary.
4. **Skin graft location:** Pearls and Case Review favour skin grafts for selected small superficial defects, particularly in the upper two-thirds of the nose. The lesson says “small superficial defect with a healthy bed” without explicitly stating the lower-third distortion concern.
5. **Bilobed flap geometry:** Pearls and Q&A give the Zitelli design details (90–100° total rotation, first lobe approximately defect size, second lobe smaller, and submuscular undermining). The lesson identifies bilobed flaps as an option but does not teach these design details.
6. **Nasolabial flap limitations:** The lesson notes blunting of the nasolabial crease and limited tissue dimensions. Pearls additionally notes colour/texture mismatch and loss of the concave cheek–ala border.
7. **Cartilage graft handling:** Pearls discusses perichondrium removal and symmetric graft design to reduce warping/curling. This technical point is not explicit in the lesson.
8. **Forehead donor-site management:** Pearls Chapter 55 allows secondary healing or selected skin grafting, while Chapter 79 advises against skin grafting an adequately sized forehead donor defect and favours secondary intention. This is a source nuance; the lesson appropriately avoids a universal donor-site rule.
9. **Lining options:** The lesson includes major lining strategies. Pearls also explicitly lists FAMM and free flaps (e.g., radial forearm) for larger defects; ensure these remain available in advanced teaching where appropriate.
10. **Case Review scope:** Chapter 7 is focused on nasal cancer and reconstruction, so it supports defect assessment, margin confirmation and common reconstructive options. It is not a complete source for total nasal reconstruction or all complex multilayer defects.

These are source-comparison observations, not automatic requests to rewrite teaching prose. Any expansion should remain source-grounded and undergo specialist clinical review.

## Knowledge Check quality findings

- **Section checkpoints:** 15/15 present.
- **Final MCQs:** 20/20 present, unique IDs, five options each and valid correct indices.
- Several section checkpoints substantially duplicate final MCQs:
  - `three-layer-principle` checkpoint / `nr-q01` (three reconstructive layers);
  - `aesthetic-subunits` checkpoint / `nr-q03` (the 50% rule);
  - `nasal-anatomy-and-vascularity` checkpoint / `nr-q04` (supratrochlear blood supply);
  - `paramedian-forehead-flap` checkpoint / `nr-q05` (delayed thinning);
  - `lining-reconstruction` checkpoint / `nr-q06` (Burget–Menick mucosal advancement flap);
  - `framework-support` checkpoint / `nr-q09` (cartilage support for the ala);
  - `soft-triangle` checkpoint / `nr-q10` (type I soft-triangle defect);
  - `local-cover-options` checkpoint / `nr-q13` (glabellar flap for proximal dorsum);
  - `alar-reconstruction` checkpoint / `nr-q15` (full-thickness alar reconstruction);
  - `columella-and-total-nose` checkpoint / `nr-q17` (free tissue transfer);
  - `outcomes-and-follow-up` checkpoint / `nr-q20` (functional and aesthetic outcomes).
- These repetitions were recorded, not edited, because the current audit preserves existing checkpoint and MCQ content pending approval.

## What was not changed

- No existing clinical teaching prose was rewritten.
- No existing checkpoint, final MCQ, answer key or explanation was changed.
- No topic key, route, Study Room order or renderer behaviour was changed.
- No independent specialist clinical approval is claimed.

## Audit outcome

- Source inspection: complete for the relevant available material.
- Lesson source metadata: six chapter-level entries across the five source families.
- Section checkpoint coverage: 15/15.
- Final MCQ inventory: 20/20 preserved.
- App direct route, LessonRenderer integration, search-index and source-crosswalk topic entry: verified.
- Independent specialist clinical validation: pending.
- Build: GitHub Actions run triggered by the source-metadata update; final status to be appended after completion.


## Build verification

- GitHub Actions **Build check #2326** completed successfully after the source-metadata update.
