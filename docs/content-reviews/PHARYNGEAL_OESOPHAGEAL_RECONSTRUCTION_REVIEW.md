# Pharyngeal and Oesophageal Reconstruction — Source and Study Room Audit

**Date:** 2026-12-05  
**Lesson:** `src/LearningEngine/pharyngealOesophagealReconstructionLesson.ts`  
**Topic key:** `Pharyngeal and oesophageal reconstruction`  
**Review status:** Source-inspected / source-mapped; independent specialist clinical validation pending.

## Sources inspected

1. **Jeffrey E. Janis, _Essentials of Plastic Surgery_, 3rd ed. (2022), Chapter 46: Pharyngeal and Esophageal Reconstruction, pp. 615–630.** Inspected for anatomy, Disa defect classification, primary closure, partial/circumferential reconstruction, radial forearm/ALT/jejunal flaps, distal conduit selection, recipient vessels, frozen neck, rehabilitation and complications.
2. **_Essentials of Plastic Surgery: Q&A Companion_ (2023), Chapter 46: Pharyngeal and Esophageal Reconstruction, pp. 416–426.** Inspected for Disa classification, flap selection, salivary bypass tube, circumferential reconstruction, voice rehabilitation and clinical scenarios.
3. **_Plastic and Reconstructive Surgery Board Review: Pearls of Wisdom_, Chapter 52: Head and Neck Reconstruction, pp. 509–516.** Inspected for pharyngoesophageal flap options, free jejunum ischemia tolerance, fistula/stricture complications, speech rehabilitation, recipient vessels and reconstruction in the previously operated/radiated “frozen neck.”
4. **UEMS 2024 ETR, Head and Neck Surgery — reconstruction of specific head and neck sites and Microsurgery, printed pp. 96–109 and 121–124.** Inspected for pharyngeal/oesophageal reconstruction, flap choice, recipient-vessel planning, microsurgery, postoperative care, function and multidisciplinary coordination.
5. **_Plastic Surgery Case Review: Oral Board Study Guide_ (2014).** Searches did not identify a directly relevant pharyngoesophageal reconstruction case/chapter. No Case Review source mapping was added.

## Existing lesson and integration inventory

- 14 teaching sections in the existing order.
- 14 section-level checkpoints, each with question, expected answer and explanation.
- 15 final MCQs with unique IDs (`phoes-q01`–`phoes-q15`), five options each and valid correct indices.
- Added Pearls of Wisdom Chapter 52 to the lesson's internal source metadata. Existing Janis, Q&A Companion and UEMS mappings were retained.
- Confirmed direct App rendering through `LessonRenderer` for the visible “Pharyngeal and oesophageal reconstruction” topic.
- Confirmed the matching `lessonSearchIndex.ts` entry and the Head & Neck topic entry in `sourceCrosswalk.ts`.
- This is a direct App lesson, not a pilot-catalog lesson. No pilot wrapper was expected or required.
- No learner-facing source-name or curriculum-level attribution was found in the lesson text or MCQ prompts.

## Source-alignment findings

### Broadly aligned

The lesson is broadly aligned with Janis, Q&A Companion, Pearls and UEMS on:
- pharyngeal and cervical oesophageal anatomy, vascular supply and functional role;
- defect assessment by level, circumference, length, mucosal availability, radiation, skin loss and anastomotic level;
- Disa classification: Type I less than 50% circumference, Type II circumferential or more than 50%, Type III extensive noncircumferential multi-level deficiency;
- tension-free primary closure when lumen calibre is preserved, with 28–32 French as a guide;
- patch reconstruction for partial defects and thin pliable radial forearm/ALT options;
- tubed radial forearm, ALT and free jejunal options for circumferential cervical defects;
- gastric pull-up or colon transposition when the distal anastomosis is below the clavicle;
- salivary bypass tube use in selected reconstructions;
- recipient-vessel planning after neck dissection and radiotherapy;
- pharyngocutaneous fistula, stricture, aspiration, flap failure and carotid-vessel safety;
- nutrition, swallowing, speech and voice rehabilitation.

### Coverage gaps or source nuances

1. **Free jejunum is particularly ischaemia-sensitive.** Pearls states that microvascular anastomosis should precede insetting because jejunum tolerates ischaemia poorly. The lesson describes team coordination and mesenteric pedicle planning but does not explicitly state this operative sequence.
2. **Frozen-neck recipient-vessel options are incomplete.** Pearls lists transverse cervical, thoracoacromial and internal mammary vessels, contralateral vein grafts and selected arteriovenous loops. The lesson includes facial, superior thyroid and transverse cervical systems and jugular outflow but does not enumerate all salvage options.
3. **Carotid risk during frozen-neck dissection:** Pearls explicitly identifies carotid rupture as a major hazard in a previously operated/radiated neck and advises avoiding dissection around the great vessels when possible. The lesson discusses carotid danger in an established fistula but does not explicitly teach the intraoperative frozen-neck hazard.
4. **Pectoralis major indications:** Pearls identifies partial defects, high-risk patients and failed free flaps as common indications. The lesson describes its reliability and bulk but could make these selection indications more explicit.
5. **Anastomotic stricture prevention:** Pearls notes that a staggered anastomosis can reduce stricture after circumferential reconstruction. This technical measure is not explicit in the lesson.
6. **Free jejunum sequence and abdominal morbidity:** the lesson notes bowel-specific risks and two-team planning but does not list the major abdominal complications or explicitly prioritise early revascularisation.
7. **Case Review scope:** no directly relevant pharyngoesophageal reconstruction case was found in the 2014 Case Review. The direct technical mapping is to Janis, Q&A Companion, Pearls and UEMS.

These are source-comparison observations, not automatic requests to rewrite teaching prose. Any expansion should remain source-grounded and undergo specialist clinical review.

## Knowledge Check quality findings

- **Section checkpoints:** 14/14 present.
- **Final MCQs:** 15/15 present, unique IDs, five options each and valid correct indices.
- Several section checkpoints substantially duplicate final MCQs:
  - `regional-anatomy` checkpoint / `phoes-q01` (ascending pharyngeal artery);
  - `defect-classification` checkpoint / `phoes-q04` (circumferential Disa type);
  - `primary-and-patch-repair` checkpoint / `phoes-q05` (tension and lumen narrowing);
  - `partial-defect-flaps` checkpoint / `phoes-q07` (radial forearm patch);
  - `circumferential-reconstruction` checkpoint / `phoes-q08` (tubed RFFF/ALT);
  - `free-jejunum` checkpoint / `phoes-q09` (natural tubular conduit);
  - `below-clavicle-conduits` checkpoint / `phoes-q10` (gastric pull-up/colon);
  - `complications` checkpoint / `phoes-q14` (fistula near carotid);
  - `rehabilitation-and-follow-up` checkpoint / `phoes-q15` (swallowing factors).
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

- GitHub Actions **Build check #2356** completed successfully after the source-metadata update.
