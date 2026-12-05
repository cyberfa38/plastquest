# Facial Reanimation — Source and Study Room Audit

**Date:** 2026-12-05  
**Lesson:** `src/LearningEngine/facialReanimationLesson.ts`  
**Topic key:** `Facial reanimation`  
**Review status:** Source-inspected / source-mapped; independent specialist clinical validation pending.

## Sources inspected

1. **Jeffrey E. Janis, _Essentials of Plastic Surgery_, 3rd ed. (2022), Chapter 47: Facial Reanimation, pp. 633–654.** Inspected for facial nerve anatomy, examination/grading, electrophysiology, acute nerve repair, grafting, cross-face nerve graft, cranial nerve transfers, regional muscle transfer, gracilis free functional muscle transfer, static procedures, ocular protection and synkinesis.
2. **_Essentials of Plastic Surgery: Q&A Companion_ (2023), Chapter 47: Facial Reanimation, pp. 428–438.** Inspected for nerve injury management, nerve graft options, timing, cross-face grafting, masseteric/hypoglossal transfers, free gracilis, static procedures and complications.
3. **_Plastic and Reconstructive Surgery Board Review: Pearls of Wisdom_, Chapter 53: Head and Neck Reconstruction, pp. 517–526.** Inspected for facial reanimation procedures, regional and free muscle transfers, nerve donor options, synkinesis and eyelid protection.
4. **_Plastic and Reconstructive Surgery Board Review: Pearls of Wisdom_, Chapter 95: High-Yield Topics, pp. 899–901.** Inspected for facial paralysis assessment, static/dynamic options, nerve transfers and key complications.
5. **_Plastic Surgery Case Review: Oral Board Study Guide_ (2014), Chapter 20: Facial Paralysis, pp. 85–90.** Inspected for history, work-up, acute repair, interposition grafts, cross-face grafting, delayed reconstruction, static slings, regional muscle transfer, free gracilis, eyelid protection and complications.
6. **UEMS 2024 ETR, Facial Reanimation, printed pp. 108–109; Microsurgery, printed pp. 121–124.** Inspected for advanced facial reanimation, nerve/muscle transfer, free functional muscle transfer, microsurgical planning, outcomes and rehabilitation.

## Existing lesson and integration inventory

- 16 teaching sections in the existing order.
- 16 section-level checkpoints, each with question, expected answer and explanation.
- 20 final MCQs with unique IDs (`fr-q01`–`fr-q20`), five options each and valid correct indices.
- Added Pearls of Wisdom Chapters 53 and 95, Case Review 2014 Chapter 20, and the UEMS Microsurgery section to the lesson's internal source metadata.
- Confirmed direct App rendering through `LessonRenderer` for the visible “Facial reanimation” topic.
- Confirmed the matching `lessonSearchIndex.ts` entry and the Head & Neck topic entry in `sourceCrosswalk.ts`.
- This is a direct App lesson, not a pilot-catalog lesson. No pilot wrapper was expected or required.
- No learner-facing source-name or curriculum-level attribution was found in the lesson text or MCQ prompts.

## Source-alignment findings

### Broadly aligned

The lesson is broadly aligned with Janis, Q&A Companion, Pearls, Case Review and UEMS on:
- facial nerve anatomy, branch localisation and supranuclear versus peripheral patterns;
- history, clinical examination and House–Brackmann/Sunnybrook grading;
- selective use of CT, MRI, ENoG and needle EMG;
- tension-free direct repair and interposition nerve grafting;
- cross-face nerve grafting for a spontaneous/emotion-linked smile when native muscles remain viable;
- masseteric and hypoglossal nerve transfers, including donor morbidity and activation patterns;
- temporalis, masseter and digastric regional muscle transfers;
- gracilis free functional muscle transfer and alternative donor nerve sources;
- static slings, brow/eyelid procedures and corneal protection;
- facial neuromuscular retraining, botulinum toxin and synkinesis management;
- standardised outcomes, patient goals and long-term rehabilitation.

### Coverage gaps or source nuances

1. **Motor endplate viability timing differs across sources.** Case Review states that native motor end units are generally no longer functional after approximately 12–24 months of denervation and that delayed cases need free muscle transfer. The lesson describes a three-year period as a broad guide, with EMG and clinical findings modifying the decision. The lesson correctly avoids a rigid cutoff, but the three-year figure is more permissive than the Case Review range and should never be used alone.
2. **Electrophysiology timing is not quantified.** The lesson explains the different roles of ENoG and EMG but does not give the typical timing windows or limitations for incomplete palsy. These details vary by injury and protocol and should be added only with a validated source.
3. **Cross-face graft monitoring:** Case Review describes using the Tinel sign to assess axonal progression before the second-stage free muscle transfer. The lesson explains staged axonal growth but does not mention this practical readiness check.
4. **Sural nerve graft preparation:** Case Review recommends reversing the sural graft to reduce the effect of branching. The lesson lists sural nerve as a donor but does not include this technical point.
5. **Synkinesis surgery:** The lesson covers retraining and targeted botulinum toxin but not selective neurectomy, myectomy or selected lower-lip depressor procedures described in Case Review/Pearls for refractory cases.
6. **Acute nerve repair timing:** The lesson correctly says to repair a clean transection in the acute period when possible. The sources emphasise early recognition and repair, but do not support one universal time cutoff for every injury; avoid adding an absolute “72-hour” rule without a specific validated source.
7. **Free gracilis technical details:** The lesson gives the main indications and nerve choices. More detailed vascular pedicle, muscle orientation, tension/vector and inset planning are available in the sources and may be useful as advanced teaching.
8. **Expectations:** Case Review emphasises that complete normal function is rarely restored and that asymmetry, synkinesis and revision may remain. The lesson already addresses realistic expectations and patient-reported outcomes; preserve this counselling point.

These are source-comparison observations, not automatic requests to rewrite teaching prose. Any expansion should remain source-grounded and undergo specialist clinical review.

## Knowledge Check quality findings

- **Section checkpoints:** 16/16 present.
- **Final MCQs:** 20/20 present, unique IDs, five options each and valid correct indices.
- Several section checkpoints substantially duplicate final MCQs:
  - `clinical-examination-grading` checkpoint / `fr-q04` (Sunnybrook grading);
  - `investigations-prognosis` checkpoint / `fr-q05` (needle EMG);
  - `prognosis-treatment-timing` checkpoint / `fr-q20` (nonviable native muscle and free muscle transfer);
  - `primary-nerve-repair-grafting` checkpoint / `fr-q06` (tension-free direct repair);
  - `cross-face-nerve-graft` checkpoint / `fr-q08` (cross-face graft indication);
  - `cranial-nerve-transfers` checkpoint / `fr-q11` (masseteric bite-linked smile);
  - `regional-muscle-transfers` checkpoint / `fr-q12` (digastric transfer);
  - `free-functional-muscle-transfer` checkpoint / `fr-q13` (gracilis);
  - `static-reanimation-and-slings` checkpoint / `fr-q15` (static sling);
  - `ocular-protection` checkpoint / `fr-q16` (corneal protection);
  - `synkinesis-and-nonsurgical` checkpoint / `fr-q18` (retraining and botulinum toxin);
  - `facial-reanimation-algorithm` checkpoint / `fr-q20` (long-standing palsy algorithm).
- These repetitions were recorded, not edited, because the current audit preserves existing checkpoint and MCQ content pending approval.

## What was not changed

- No existing clinical teaching prose was rewritten.
- No existing checkpoint, final MCQ, answer key or explanation was changed.
- No topic key, route, Study Room order or renderer behaviour was changed.
- No independent specialist clinical approval is claimed.

## Audit outcome

- Source inspection: complete for the relevant available material.
- Lesson source metadata: Janis, Q&A Companion, Pearls, Case Review and UEMS recorded.
- Section checkpoint coverage: 16/16.
- Final MCQ inventory: 20/20 preserved.
- App direct route, LessonRenderer integration, search-index and source-crosswalk topic entry: verified.
- Independent specialist clinical validation: pending.
- Build: GitHub Actions run triggered by source metadata update; final status to be appended after completion.
