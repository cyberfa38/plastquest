# Lip Reconstruction — Source and Study Room Audit

**Date:** 2026-12-05  
**Lesson:** `src/LearningEngine/lipReconstructionLesson.ts`  
**Topic key:** `Lip reconstruction`  
**Review status:** Source-inspected / source-mapped; independent specialist clinical validation pending.

## Sources inspected

1. **Jeffrey E. Janis, _Essentials of Plastic Surgery_, 3rd ed. (2022), Chapter 44: Lip Reconstruction, pp. 590–604.** Inspected for lip anatomy, landmarks, vascularity, defect assessment, vermilion repair, primary closure, lip-switch flaps, Karapandzic, Bernard–Burow–Webster, free tissue transfer and complications.
2. **_Essentials of Plastic Surgery: Q&A Companion_ (2023), Chapter 44: Lip Reconstruction, pp. 400–407.** Inspected for defect algorithms, Abbe and Estlander flaps, commissure defects, Karapandzic, large lower-lip defects, oral competence and flap trade-offs.
3. **_Plastic and Reconstructive Surgery Board Review: Pearls of Wisdom_, Chapter 55: Local and Regional Flaps for Head and Neck Reconstruction, pp. 543–545.** Inspected for vermilion replacement, FAMM, mucosal advancement, lip-switch flaps, labial artery anatomy and Abbe/Estlander/Gillies/Karapandzic flap distinctions.
4. **_Plastic and Reconstructive Surgery Board Review: Pearls of Wisdom_, Chapter 82: Lip Reconstruction, pp. 785–792.** Inspected for upper/lower lip closure thresholds, Abbé, Estlander, Gillies, Karapandzic, Bernard–Burow–Webster, FAMM, total lip reconstruction and free-flap limitations.
5. **_Plastic Surgery Case Review: Oral Board Study Guide_ (2014), Chapter 6: Lip Reconstruction, pp. 26–28.** Inspected for upper/lower lip defect algorithms, Abbe, Karapandzic, Schuchardt, Bernard–Burrow–Webster, Estlander, radial forearm free flap with palmaris longus sling and complications.
6. **UEMS 2024 ETR, Head and Neck Surgery — Reconstruction of Specific Head and Neck Sites, printed pp. 106–107; Aesthetic Surgery of Face, Orbit, Forehead, Scalp, Lips & Neck, pp. 19–21.** Inspected for site-specific lip reconstruction planning, local/regional/free flap choice, vascular anatomy, outcome factors, MDT planning, donor-site morbidity and follow-up. The direct acquired lip reconstruction mapping is pp. 106–107; pp. 19–21 are adjacent aesthetic-lip coverage.

## Existing lesson and integration inventory

- 15 teaching sections in the existing order.
- 15 section-level checkpoints, each with question, expected answer and explanation.
- 15 final MCQs with unique IDs (`lip-q01`–`lip-q15`), five options each and valid correct indices.
- Added Pearls of Wisdom Chapters 55 and 82 and Case Review 2014 Chapter 6 to the lesson's internal source metadata.
- Refined the UEMS source mapping to include the direct Head and Neck “Reconstruction of Specific Head and Neck Sites” competency (pp. 106–107), while retaining adjacent aesthetic-lip coverage (pp. 19–21).
- Confirmed direct App rendering through `LessonRenderer` for the visible “Lip reconstruction” topic.
- Confirmed the matching `lessonSearchIndex.ts` entry and the Head & Neck topic entry in `sourceCrosswalk.ts`.
- This is a direct App lesson, not a pilot-catalog lesson. No pilot wrapper was expected or required.
- No learner-facing source-name or curriculum-level attribution was found in the lesson text or MCQ prompts.

## Source-alignment findings

### Broadly aligned

The lesson is broadly aligned with Janis, Q&A Companion, Pearls, Case Review and UEMS on:
- orbicularis oris as the principal circumoral sphincter;
- preservation of white roll, vermilion border, Cupid's bow, philtral columns and commissure;
- sensory and motor innervation and superior/inferior labial arterial supply;
- assessment by defect width, depth, lip subunit, commissure, residual tissue and oral function;
- primary closure as a tension- and distortion-dependent decision;
- Abbe flap for commissure-preserving central/paramedian defects;
- Estlander flap for lateral commissure-involving defects;
- Karapandzic for dynamic, innervated lip reconstruction with microstomia risk;
- Bernard–Burow–Webster for very large lower-lip defects with a relatively static reconstruction;
- the need to restore orbicularis continuity and oral competence;
- oncologic clearance before reconstruction;
- complications including microstomia, oral incompetence, drooling, speech/swallowing difficulty and commissural distortion.

### Coverage gaps or source nuances

1. **FAMM flap is not explicit in the lesson.** Pearls describes the facial artery myomucosal flap as mucosa, submucosa, buccinator, deep orbicularis and facial artery/venous plexus, particularly useful for wet-vermilion reconstruction. It is not a substitute for a large full-thickness lower-lip reconstruction.
2. **Gillies fan flap is not taught.** Pearls describes it for large lower-lip defects (often greater than 50%) but notes risks of microstomia, modiolus displacement, distortion and poor oral competence when neural supply is not preserved.
3. **Schuchardt flap is not taught.** Case Review describes it for selected lower-lip defects around one-third to two-thirds, often combined with a lip-switch flap to reduce microstomia.
4. **Dry versus wet vermilion:** Pearls warns that intraoral mucosa used to reconstruct dry vermilion may cause chronic dryness. The lesson lists buccal mucosal advancement but does not explicitly teach this distinction.
5. **Upper versus lower lip function:** Pearls notes that the upper lip contributes less to oral competence than the lower lip. The lesson appropriately prioritises the oral sphincter overall but could state this functional distinction more explicitly.
6. **Free-flap choice:** Pearls and Case Review describe the radial forearm free flap with palmaris longus tendon as a common lower-lip option when a static sling is required. The lesson mentions radial forearm/ALT and tendon slings but does not name this classic combination.
7. **Primary closure thresholds vary by source.** Pearls gives up to about 40% for selected lower-lip defects and about 25% for upper-lip defects; Case Review uses approximately one-third for lower lip and one-quarter for upper lip. The lesson's one-third rule as a starting point, not an absolute, is a safe synthesis, but exact thresholds should be presented as guides rather than a universal rule.
8. **Large upper-lip defects:** Pearls describes bilateral Karapandzic flaps combined with an Abbé flap for selected central upper-lip defects. This specific combination is not explicit in the lesson.
9. **Microstomia prevention/rehabilitation:** Case Review describes postoperative splinting as a way to reduce microstomia risk. The lesson discusses oral aperture and rehabilitation but does not explicitly name splinting.
10. **Abbe flap design:** Pearls describes the flap as approximately half the defect width and gives smaller philtral dimensions in selected cases. The lesson includes the half-width principle but not the more specific philtral measurement.

These are source-comparison observations, not automatic requests to rewrite teaching prose. Any expansion should remain source-grounded and undergo specialist clinical review.

## Knowledge Check quality findings

- **Section checkpoints:** 15/15 present.
- **Final MCQs:** 15/15 present, unique IDs, five options each and valid correct indices.
- Several section checkpoints substantially duplicate final MCQs:
  - `lip-anatomy` checkpoint / `lip-q01` (orbicularis oris);
  - `defect-assessment` checkpoint / `lip-q04` (defect width/depth/commissure);
  - `vermilion-only` checkpoint / `lip-q05` (myovermilion flap plane);
  - `primary-closure` checkpoint / `lip-q07` (primary closure decision);
  - `abbe-flap` checkpoint / `lip-q08` (Abbe indication);
  - `estlander-flap` checkpoint / `lip-q10` (commissure defect);
  - `karapandzic-flap` checkpoint / `lip-q11` and `lip-q12` (dynamic sphincter and microstomia);
  - `bernard-webster` checkpoint / `lip-q13` (static reconstruction);
  - `large-total-defects` checkpoint / `lip-q14` (free flap alone does not restore sphincter);
  - `oncologic-reconstruction` checkpoint / `lip-q15` (oncologic clearance first).
- These repetitions were recorded, not edited, because the current audit preserves existing checkpoint and MCQ content pending approval.

## What was not changed

- No existing clinical teaching prose was rewritten.
- No existing checkpoint, final MCQ, answer key or explanation was changed.
- No topic key, route, Study Room order or renderer behaviour was changed.
- No independent specialist clinical approval is claimed.

## Audit outcome

- Source inspection: complete for the relevant available material.
- Lesson source metadata: Janis, Q&A Companion, Pearls, Case Review and UEMS recorded.
- Section checkpoint coverage: 15/15.
- Final MCQ inventory: 15/15 preserved.
- App direct route, LessonRenderer integration, search-index and source-crosswalk topic entry: verified.
- Independent specialist clinical validation: pending.
- Build: GitHub Actions run triggered by source metadata update; final status to be appended after completion.


## Build verification

- GitHub Actions **Build check #2344** completed successfully after the source-metadata update.
