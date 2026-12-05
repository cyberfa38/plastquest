# Facial Reanimation — Source and Study Room Audit

**Date:** 2026-12-05  
**Lesson:** `src/LearningEngine/facialReanimationLesson.ts`  
**Topic key:** `Facial reanimation`  
**Review status:** Source-inspected / source-mapped; independent specialist clinical validation pending.

## Sources inspected and mapped

1. **Jeffrey E. Janis, _Essentials of Plastic Surgery_, 3rd ed. (2022), Chapter 47: Facial Reanimation, pp. 633–654.** Inspected for facial nerve anatomy, examination/grading, electrophysiology, acute nerve repair, grafting, cross-face nerve graft, cranial nerve transfers, regional muscle transfer, gracilis free functional muscle transfer, static procedures, ocular protection and synkinesis.
2. **_Essentials of Plastic Surgery: Q&A Companion_, 2nd ed. (2023), Chapter 47: Facial Reanimation, pp. 428–438.** Inspected for nerve injury management, nerve graft options, timing, cross-face grafting, masseteric/hypoglossal transfers, free gracilis, static procedures and complications.
3. **_Plastic and Reconstructive Surgery Board Review: Pearls of Wisdom_, Chapter 47: Facial Nerve Anatomy and Paralysis, pp. 457–464.** Inspected for facial nerve anatomy, facial palsy causes, examination, nerve repair, grafting and cross-face nerve grafting.
4. **_Plastic and Reconstructive Surgery Board Review: Pearls of Wisdom_, Chapter 48: Facial Paralysis — Static and Dynamic Treatment, pp. 465–474.** Inspected for timing of exploration, static and dynamic procedures, masseteric transfer, free functional muscle transfer, regional muscle transfers, synkinesis and lower-lip reanimation.
5. **_Plastic Surgery Case Review: Oral Board Study Guide_ (2014), Chapter 20: Facial Paralysis, pp. 85–90.** Inspected for history, work-up, acute repair, interposition grafts, cross-face grafting, delayed reconstruction, static slings, regional muscle transfer, free gracilis, eyelid protection and complications.
6. **UEMS European Training Requirements for PRAS, Version 2/2024, Facial Reanimation, printed pp. 108–109.** Inspected for diagnosis of facial palsy and static, dynamic and non-surgical treatment competencies.
7. **UEMS European Training Requirements for PRAS, Version 2/2024, Microsurgery, printed pp. 121–124.** Inspected for nerve grafting, neurotisation, vascularised nerve transfer and free muscle transfer for facial reanimation.

## Source-provenance correction

The pre-audit metadata incorrectly mapped Pearls of Wisdom Chapters 53 and 95 to facial reanimation. Chapter 53 is **Surgical Management of Migraine Headaches**, and the claimed Chapter 95 facial reanimation mapping was not verified. Both entries were replaced with the verified facial nerve Chapters 47 and 48 above. No unsupported Pearls mapping remains.

## Existing lesson and integration inventory

- 16 teaching sections in the existing order.
- 16 section-level Knowledge Checkpoints, each with question, expected answer and explanation.
- 20 final MCQs (`fr-q01`–`fr-q20`), each with five options and valid correct indices.
- Confirmed direct App rendering through the shared `LessonRenderer`, matching `lessonSearchIndex.ts` import/list entry and Head & Neck `sourceCrosswalk.ts` entry. This is a direct App lesson, not a pilot lesson.
- Existing section checkpoints use the shared Reveal Answer interaction; no renderer change was required.
- Learner-facing source attribution was detected in the original `fr-q19` prompt/explanation, which explicitly named UEMS. The prompt and explanation were reworded into a clinical question. Its options, correct index and clinical answer were preserved; the internal source metadata remains.
- The `ocular-protection` checkpoint exactly duplicated final MCQ `fr-q16`. The checkpoint was changed to test reduced corneal sensation as a separate ocular-risk assessment point. The final MCQ was not changed.
- After these edits, there are no identical checkpoint/final-MCQ prompt pairs and no explicit source/curriculum attribution in learner-facing prompts or teaching text.

## Source-alignment findings

### Broadly aligned

The lesson is broadly aligned with Janis, Q&A Companion, Pearls, Case Review and UEMS on:
- facial nerve anatomy, branch localisation and supranuclear versus peripheral patterns;
- history, clinical examination and House–Brackmann/Sunnybrook grading;
- CT/MRI and appropriately timed ENoG/needle EMG;
- early tension-free nerve repair and interposition grafting when required;
- cross-face nerve grafting and cranial nerve donor options;
- regional temporalis, masseter and digastric transfers;
- free functional gracilis transfer, one- and two-stage approaches and nerve donor selection;
- static slings, ocular protection, synkinesis management and rehabilitation;
- realistic expectations, donor morbidity and long-term outcome assessment.

### Important gaps, nuances and source cautions

1. **Timing of native muscle viability:** Janis uses approximately three years as a broad period after which denervated mimetic muscles may no longer be useful, while Pearls Chapter 48 describes dynamic reconstruction for chronic paralysis beyond 18 months. The lesson appropriately calls three years a broad guide and includes EMG evidence of muscle viability. Do not use either time point as an absolute cut-off.
2. **Cross-face nerve graft as a primary procedure:** Janis describes indications when the ipsilateral proximal stump is unavailable but a distal recipient and viable native muscles remain. Pearls Chapter 47 states that primary cross-face nerve grafting has largely fallen out of favour and is generally reserved to power a free muscle graft. The lesson presents it as a selected option; the distinction between reinnervating native muscle and powering a free muscle deserves explicit context in a future approved clarification.
3. **Sharp extratemporal laceration timing:** Pearls Chapter 48 recommends exploration within 72 hours when appropriate, while the lesson says to explore and repair early when feasible without naming this window. The time window is a useful board-level detail but should be framed as source-specific guidance rather than a universal rule.
4. **Facial grading:** House–Brackmann and Sunnybrook are covered. More recent regional/video-based systems such as eFACE are not explicitly named; this is an optional expansion rather than a core omission.
5. **Blink restoration and corneal neurotisation:** The lesson covers upper-lid weights, lower-lid tightening, tarsorrhaphy and selected corneal neurotisation. Ensure any specialist corneal neurotisation detail is reviewed with ophthalmology; the core eye-protection pathway is aligned.
6. **UEMS mapping:** The Facial Reanimation pages directly support diagnosis and static/dynamic/non-surgical management. The Microsurgery pages support nerve grafting, neurotisation and free muscle transfer. These are appropriate curriculum mappings, not a substitute for operative source detail.

These are source-comparison observations, not automatic requests to rewrite teaching prose. No clinical teaching prose was changed.

## Knowledge Check findings and actions

- Section checkpoints: **16/16 present**.
- Final MCQs: **20/20 present**, five options each and valid correct indices.
- Exact checkpoint/final-MCQ prompt duplicates: **0 after correction**.
- One exact duplicate was resolved by changing the section checkpoint only; the scored MCQ and answer key were preserved.
- The learner-facing UEMS attribution in `fr-q19` was removed; options, correct index and clinical answer were preserved.
- Related concepts remain reinforced across the assessment layers, which is acceptable when the prompts test different aspects of the same topic.

## What was not changed

- No existing clinical teaching prose was rewritten.
- No final MCQ ID, option, correct index or clinical answer was changed.
- No topic key, route, Study Room order, section ID/order or renderer behaviour was changed.
- No independent specialist clinical approval is claimed.

## Audit outcome

- Source inspection: complete for the mapped sources listed above.
- Verified source metadata: seven chapter/curriculum entries across five source families.
- Section checkpoint coverage: 16/16.
- Final MCQ inventory: 20/20 preserved.
- Direct App route, LessonRenderer, search-index and source-crosswalk registration: verified.
- Independent specialist clinical validation: pending.
- GitHub Actions Build check **#2370** passed after the source-provenance correction; Build check **#2374** was triggered by the learner-facing question/checkpoint refinement and is pending final verification.


## Build verification

- GitHub Actions **Build check #2364** completed successfully after the source-metadata update.


## Build verification

- GitHub Actions **Build check #2370** passed after the source-provenance correction.
- GitHub Actions **Build check #2374** passed after the learner-facing question and checkpoint refinements.
