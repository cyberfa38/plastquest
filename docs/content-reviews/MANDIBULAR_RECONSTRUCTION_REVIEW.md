# Mandibular Reconstruction — Source and Study Room Audit

**Date:** 2026-12-05  
**Lesson:** `src/LearningEngine/mandibularReconstructionLesson.ts`  
**Topic key:** `Mandibular reconstruction`  
**Review status:** Source-inspected / source-mapped; independent specialist clinical validation pending.

## Sources inspected

1. **Jeffrey E. Janis, _Essentials of Plastic Surgery_, 3rd ed. (2022), Chapter 45: Mandibular Reconstruction, pp. 605–614.** Inspected for reconstruction goals, nonvascularised graft indications/contraindications, vascularised bone flaps, fibula/iliac/scapular donor-site selection, soft-tissue-only options, plates, recipient vessels, CAD/CAM and complications.
2. **_Essentials of Plastic Surgery: Q&A Companion_ (2023), Chapter 45: Mandibular Reconstruction, pp. 408–415.** Inspected for defect-based choice, fibula/iliac/scapula comparison, vascular anatomy, composite defects, recipient vessels, fixation and postoperative complications.
3. **_Plastic and Reconstructive Surgery Board Review: Pearls of Wisdom_, Chapter 80: Mandibular Reconstruction, pp. 765–776.** Inspected for nonvascularised graft thresholds, plate complications, flap pedicles, composite/chimeric reconstruction, condylar reconstruction, dental implant requirements, primary osseointegration, CAD/CAM and fibula harvest.
4. **UEMS 2024 ETR, Craniomaxillofacial and Orthognathic Surgery, Head and Neck Surgery, and Microsurgery, printed pp. 68–74, 96–109 and 121–124.** Inspected for mandibular defect reconstruction, bone and soft-tissue free flaps, microsurgical planning, donor morbidity, multidisciplinary coordination and postoperative outcomes.
5. **_Plastic Surgery Case Review: Oral Board Study Guide_ (2014).** Searches identified mandibular fracture material but no directly relevant mandibular reconstruction chapter/case. No Case Review source mapping was added; fracture content remains outside the present reconstruction audit.

## Existing lesson and integration inventory

- 14 teaching sections in the existing order.
- 14 section-level checkpoints, each with question, expected answer and explanation.
- 15 final MCQs with unique IDs (`mand-q01`–`mand-q15`), five options each and valid correct indices.
- Added Pearls of Wisdom Chapter 80 to the lesson's internal source metadata. Existing Janis, Q&A Companion and UEMS mappings were retained.
- Confirmed direct App rendering through `LessonRenderer` for the visible “Mandibular reconstruction” topic.
- Confirmed the matching `lessonSearchIndex.ts` entry and the Head & Neck topic entry in `sourceCrosswalk.ts`.
- This is a direct App lesson, not a pilot-catalog lesson. No pilot wrapper was expected or required.
- No learner-facing source-name or curriculum-level attribution was found in the lesson text or MCQ prompts.

## Source-alignment findings

### Broadly aligned

The lesson is broadly aligned with Janis, Q&A Companion, Pearls and UEMS on:
- reconstructive goals: facial contour, occlusion, mastication, speech, swallowing and stable soft-tissue closure;
- defect assessment by location, length, anterior versus lateral position, condyle, soft-tissue loss, radiation and dental rehabilitation needs;
- plate-only and soft-tissue-only limitations;
- selected nonvascularised bone graft use in short, well-vascularised, nonirradiated defects;
- vascularised bone indications in irradiated, long-segment and implant-rehabilitation cases;
- fibula as the workhorse flap and its peroneal vascular supply, segmental osteotomies and skin paddle;
- iliac crest bone height/contour and scapular flap versatility;
- composite and chimeric flap planning;
- recipient-vessel selection and microsurgical inset;
- CAD/CAM and virtual surgical planning;
- oncologic margins before reconstruction;
- postoperative monitoring for vascular compromise and donor-site complications.

### Coverage gaps or source nuances

1. **Nonvascularised graft length threshold varies.** Janis describes selected short defects under 6 cm, with better union below 5 cm; Pearls uses under 5 cm. The lesson's under-6-cm threshold is supported by Janis but should be framed as a selection guide, not a universal cutoff.
2. **Condylar reconstruction is not taught.** Pearls lists options including disease-free native condyle reimplantation, a shaped fibular neo-condyle, medial femoral condyle flap, costochondral graft, prosthetic condyle or no reconstruction. Condylar reconstruction is a meaningful decision point when the TMJ/condyle is resected.
3. **Condylar implant risks are absent.** Pearls notes joint dislocation, erosion toward the middle cranial fossa and potential hearing injury from prosthesis migration.
4. **Dental implant dimensions are not explicit.** Pearls gives a minimum bone width of about 6 mm and vertical height of 7–10 mm, with at least 1 mm of healthy bone around the implant. The lesson discusses dental rehabilitation but not these planning dimensions.
5. **Primary osseointegration criteria are compressed.** Pearls supports primary osseointegration after vascularised bone reconstruction for trauma, benign tumours, osteomyelitis, ORN and selected low-malignancy tumours not requiring postoperative radiation. The lesson does not set out these selection criteria.
6. **Osteoradionecrosis detail is limited.** The lesson lists ORN as an indication but does not define the chronic nonhealing irradiated wound, outline staging or discuss the role/limitations of adjunctive treatments.
7. **Fibula flap planning detail:** the lesson covers lower-limb vascular assessment and imaging when indicated. Pearls adds typical adult bone length (22–26 cm), posterior intermuscular septal perforators, donor sensory nerve options and explicit proximal/distal preservation. These may be useful advanced technical additions.
8. **Composite defect options:** Pearls provides detailed two-skin-paddle fibula and chimeric subscapular-system options for through-and-through cheek defects. The lesson covers the principle but not all named chimeric configurations.
9. **Case Review scope:** the 2014 Case Review contains mandibular fracture material but no directly relevant reconstruction case in the inspected file. It should not be used as a source for free-flap reconstruction in this lesson.

These are source-comparison observations, not automatic requests to rewrite teaching prose. Any expansion should remain source-grounded and undergo specialist clinical review.

## Knowledge Check quality findings

- **Section checkpoints:** 14/14 present.
- **Final MCQs:** 15/15 present, unique IDs, five options each and valid correct indices.
- Several section checkpoints substantially duplicate final MCQs:
  - `defect-assessment` checkpoint / `mand-q01` (defect variables);
  - `defect-collapse` checkpoint / `mand-q02` (lateral collapse);
  - `plates-soft-tissue` checkpoint / `mand-q04` (soft-tissue-only limitation);
  - `nonvascularized-graft` checkpoint / `mand-q05` (nonvascularised graft candidate);
  - `vascularized-bone` checkpoint / `mand-q06` (vascularised bone indications);
  - `fibula-flap` checkpoint / `mand-q07` (fibula blood supply);
  - `iliac-scapula-flaps` checkpoint / `mand-q09` (iliac crest bone height);
  - `composite-reconstruction` checkpoint / `mand-q12` (separate composite components);
  - `cad-cam` checkpoint / `mand-q13` (CAD/CAM benefit);
  - `reconstruction-goals` checkpoint / `mand-q14` (oncologic margins before reconstruction);
  - `complications` checkpoint / `mand-q15` (urgent free-flap vascular compromise).
- These repetitions were recorded, not edited, because the current audit preserves existing checkpoint and MCQ content pending approval.

## What was not changed

- No existing clinical teaching prose was rewritten.
- No existing checkpoint, final MCQ, answer key or explanation was changed.
- No topic key, route, Study Room order or renderer behaviour was changed.
- No independent specialist clinical approval is claimed.

## Audit outcome

- Source inspection: complete for the relevant available material.
- Lesson source metadata: Janis, Q&A Companion, Pearls and UEMS recorded; no direct Case Review mapping identified.
- Section checkpoint coverage: 14/14.
- Final MCQ inventory: 15/15 preserved.
- App direct route, LessonRenderer integration, search-index and source-crosswalk topic entry: verified.
- Independent specialist clinical validation: pending.
- Build: GitHub Actions run triggered by source metadata update; final status to be appended after completion.


## Build verification

- GitHub Actions **Build check #2350** completed successfully after the source-metadata update.
