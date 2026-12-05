# Eyelid Reconstruction — Source and Study Room Audit

**Date:** 2026-12-05  
**Lesson:** `src/LearningEngine/eyelidReconstructionLesson.ts`  
**Topic key:** `Eyelid reconstruction`  
**Review status:** Source-inspected / source-mapped; independent specialist clinical validation pending.

## Sources inspected

1. **Jeffrey E. Janis, _Essentials of Plastic Surgery_, 3rd ed. (2022), Chapter 40: Eyelid Reconstruction, pp. 529–547.** Primary source inspected for eyelid anatomy and lamellae, defect assessment, primary closure thresholds, skin and conjunctival grafts, Tenzel, Cutler-Beard, Hughes, Tripier, Mustardé, canthal fixation and complications.
2. **_Essentials of Plastic Surgery: Q&A Companion_ (2023), Chapter 40: Eyelid Reconstruction, pp. 364–371.** Inspected for partial-thickness reconstruction, conjunctival advancement, skin graft selection, Tenzel, Fricke, Tripier, Cutler-Beard, Hughes, Mustardé and clinical defect scenarios.
3. **_Plastic and Reconstructive Surgery Board Review: Pearls of Wisdom_, Chapter 78: Aesthetic and Reconstructive Eyelid Surgery, pp. 751–760.** Inspected for three-layer reconstruction, size-based algorithms, shallow/wide versus deep/narrow defects, Tenzel, Tripier, Hewes, Hughes, Cutler-Beard and Mustardé flaps.
4. **UEMS 2024 ETR, Craniomaxillofacial and Orthognathic Surgery — Orbital Surgery, printed pp. 68–69; Aesthetic Surgery of Face, Orbit, Forehead, Scalp, Lips & Neck, printed pp. 19–21.** Inspected as adjacent curriculum coverage for orbital anatomy, eye examination, eyelid anatomy/malposition and aesthetic periocular assessment. The 2024 ETR does not contain a dedicated eyelid-defect reconstruction module.
5. **_Plastic Surgery Case Review: Oral Board Study Guide_ (2014).** Searches of the available Case Review did not identify a directly relevant eyelid reconstruction case/chapter. No Case Review mapping was added; the absence is recorded rather than inventing a source mapping.

## Existing lesson and integration inventory

- 15 teaching sections in the existing order.
- 15 section-level checkpoints, each with question, expected answer and explanation.
- 15 final MCQs with unique IDs (`er-q01`–`er-q15`), five options each and valid correct indices.
- Added Pearls of Wisdom Chapter 78 to the lesson's internal source metadata.
- Corrected the UEMS mapping: the previous pp. 19–21 record was described as direct eyelid reconstruction coverage. It is now explicitly labelled adjacent periocular/aesthetic coverage, and the orbital surgery eyelid anatomy/malposition section (pp. 68–69) is separately recorded. The internal UEMS competency summary now states that no dedicated eyelid-defect reconstruction module was identified.
- Confirmed `src/App.tsx` imports and renders `eyelidReconstructionLesson` through `LessonRenderer` for the visible “Eyelid reconstruction” topic.
- Confirmed the matching `lessonSearchIndex.ts` entry and the Head & Neck topic entry in `sourceCrosswalk.ts`.
- This is a direct App lesson, not a pilot-catalog lesson. No pilot wrapper was expected or required.

## Source-alignment findings

### Broadly aligned

The lesson is broadly aligned with Janis, Q&A Companion and Pearls on:
- anterior, middle and posterior eyelid layers and the need to restore the missing structures;
- globe protection, blink, closure, tear-film and ocular-surface priorities;
- defect assessment by location, width, depth, margin, lamellae, canthal support, laxity and patient factors;
- primary closure for selected small defects and the role of lateral canthotomy/cantholysis;
- full-thickness skin grafts for anterior lamella and adjacent conjunctival advancement for small isolated conjunctival defects;
- Tenzel, Cutler-Beard, Hughes, Tripier, Mustardé and Fricke options;
- preservation of at least 4 mm of upper tarsus when raising a Hughes flap;
- the need for added structural support with a classic Cutler-Beard flap;
- canthal fixation, lacrimal system assessment and postoperative ocular-surface protection;
- ectropion, entropion, notching, lagophthalmos, exposure and donor-lid complications.

### Coverage gaps or source nuances

1. **Hewes flap is not taught.** Pearls describes the Hewes flap as a lid-sharing upper-lid tarsoconjunctival flap that preserves an attachment to the lateral canthal tendon, useful when the lateral lower lid is involved. The lesson describes Hughes but not the Hewes distinction.
2. **UEMS mapping is adjacent, not direct.** UEMS 2024 addresses orbital anatomy, eye examination, eyelid anatomy and malposition, and aesthetic periocular assessment. It does not prescribe the eyelid-defect reconstruction algorithms or named flap techniques in this lesson. The metadata now makes that limitation explicit.
3. **Case Review source coverage:** no direct eyelid reconstruction case was identified in the 2014 Case Review. Janis, Q&A Companion and Pearls remain the direct technical sources.
4. **Hughes division timing varies by source.** Janis describes division at approximately 3–6 weeks; Q&A Companion gives a shorter typical interval in its case discussion; Pearls describes 4–6 weeks. The lesson's “commonly around 3–6 weeks depending on reconstruction and clinical assessment” is a reasonable synthesis and should not be converted into a rigid date.
5. **Three-lamella terminology:** Janis and Pearls describe anterior (skin/orbicularis), middle (septum/fat) and posterior (tarsus/canthal support/retractors/conjunctiva) layers. The lesson appropriately notes variation in how the middle plane is classified; maintain the distinction between the actual missing tissues and the separate need for canthal fixation.
6. **Defect thresholds are guides.** Janis allows primary closure up to about 25%, with greater closure possible in selected elderly patients with laxity; Tenzel can address selected defects up to about 60%; very large defects may require lid-sharing or regional tissue. The lesson correctly states that geometry, tension and patient laxity modify percentage rules.

These are source-comparison observations, not automatic requests to rewrite teaching prose. Any expansion should remain source-grounded and undergo specialist clinical review.

## Knowledge Check quality findings

- **Section checkpoints:** 15/15 present.
- **Final MCQs:** 15/15 present, unique IDs, five options each and valid correct indices.
- Several section checkpoints substantially duplicate final MCQs:
  - `lamellar-anatomy` checkpoint / `er-q01` (anterior lamella);
  - `planning-principles` checkpoint / `er-q03` (full-thickness skin graft preference);
  - `partial-thickness` checkpoint / `er-q04` (adjacent conjunctival advancement);
  - `upper-lid` checkpoint / `er-q06` and `er-q07` (Cutler-Beard flap and missing tarsus);
  - `lower-lid` checkpoint / `er-q08` (Hughes flap);
  - `local-flap-comparison` checkpoint / `er-q08` (Hughes flap);
  - `complications` checkpoint / `er-q14` (corneal protection after pain/photophobia/incomplete closure);
  - `clinical-planning` checkpoint / `er-q15` (complete reconstruction plan);
  - `key-recall` checkpoint / `er-q15` (integrated reconstruction principle).
- These repetitions were recorded, not edited, because the current audit preserves existing checkpoint and MCQ content pending approval.

## What was not changed

- No existing clinical teaching prose was rewritten.
- No existing checkpoint, final MCQ, answer key or explanation was changed.
- No topic key, route, Study Room order or renderer behaviour was changed.
- No independent specialist clinical approval is claimed.

## Audit outcome

- Source inspection: complete for the relevant available material.
- Lesson source metadata: Janis, Q&A Companion, Pearls and two adjacent UEMS curriculum mappings; no direct Case Review mapping identified.
- Section checkpoint coverage: 15/15.
- Final MCQ inventory: 15/15 preserved.
- App direct route, LessonRenderer integration, search-index and source-crosswalk topic entry: verified.
- Independent specialist clinical validation: pending.
- Build: GitHub Actions run triggered by source metadata update; final status to be appended after completion.


## Build verification

- GitHub Actions **Build check #2329** completed successfully after the source-metadata update.
