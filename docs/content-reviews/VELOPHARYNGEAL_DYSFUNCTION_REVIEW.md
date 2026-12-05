# Velopharyngeal Dysfunction — Source and Study Room Audit

**Date:** 2026-12-05  
**Lesson:** `src/LearningEngine/velopharyngealDysfunctionLesson.ts`  
**Topic key:** `Velopharyngeal dysfunction`  
**Review status:** Source-inspected / source-mapped; independent specialist clinical validation pending.

## Sources inspected and mapped

1. **Jeffrey E. Janis, _Essentials of Plastic Surgery_, 3rd ed. (2022), Chapter 31: Velopharyngeal Dysfunction, pp. 389–399.** Inspected for terminology, dynamic anatomy, closure patterns, speech physiology, perceptual and instrumental assessment, nonoperative management, pharyngeal flap, sphincter pharyngoplasty and palate re-repair.
2. **_Essentials of Plastic Surgery: Q&A Companion_, 2nd ed. (2023), Chapter 31: Velopharyngeal Dysfunction, pp. 281–288.** Inspected for terminology, speech errors, nasendoscopy/videofluoroscopy, procedure selection, pharyngoplasty techniques, postoperative airway care and complications.
3. **_Plastic and Reconstructive Surgery Board Review: Pearls of Wisdom_, Chapter 62: Velopharyngeal Inadequacy, pp. 603–612.** Inspected for speech evaluation, terminology, causes, prosthetic and surgical options, sphincter pharyngoplasty, posterior pharyngeal flap, carotid medialisation and airway risks.
4. **_Plastic and Reconstructive Surgery Board Review: Pearls of Wisdom_, Chapter 63: Pharyngoplasty/Pharyngeal Flaps/Speech Therapy, pp. 613–618.** Inspected for closure patterns, nasometry, posterior pharyngeal flap anatomy, pharyngeal flap complications, sleep-apnoea risk factors, sphincter pharyngoplasty anatomy and procedure-selection nuances.
5. **UEMS European Training Requirements for PRAS, Version 2/2024, Secondary Speech Surgery, printed pp. 56–57.** Inspected for speech-disorder assessment, speech therapist consultation, nasendoscopy interpretation, cooperation assessment, audiometry/tympanometry, brainstem evoked response audiometry, palate re-dissection and pharyngoplasty competencies.

No separate 2014 Oral Board Study Guide case mapping was added; the inspected search did not identify a dedicated VPD case/chapter that would support a reliable mapping.

## Existing lesson and integration inventory

- 13 teaching sections in the existing order and with existing IDs.
- Before this audit, **0/13** sections had an independent Knowledge Checkpoint.
- Added **13/13** section checkpoints, each with a distinct question, expected answer and explanation, using the existing shared Reveal Answer interaction.
- 15 final MCQs (`vpd-q01`–`vpd-q15`) remain present, each with five options and a valid correct-answer index.
- The section checkpoints are separate from the final scored MCQ bank; no identical checkpoint/final-MCQ prompt pairs were found.
- Learner-facing source/curriculum attribution was present in section 7, section 12, and final questions q10 and q15. These references were replaced with neutral clinical wording. The options, correct indices and clinical answers for q10 and q15 were preserved.
- Added Pearls of Wisdom Chapters 62 and 63 to internal source metadata. Existing Janis, Q&A Companion and UEMS source mappings were retained.
- Confirmed `VelopharyngealDysfunctionPilot` wraps the lesson in the shared `LessonRenderer`, the topic is registered in `pilotLessonCatalog.tsx`, and the pilot lesson is indexed in `lessonSearchIndex.ts`.
- Confirmed the topic appears in the visible Head & Neck `App.tsx` list and `sourceCrosswalk.ts`.
- No renderer change was required.

## Source-alignment findings

### Broadly aligned

The lesson is broadly aligned with Janis, Q&A Companion, Pearls and UEMS on:
- VPD as inappropriate nasal airflow during speech and the dynamic anatomy of the velopharyngeal port;
- distinction between structural insufficiency, neuromotor incompetence and learned misarticulation;
- levator veli palatini function and coronal, sagittal, circular and Passavant-associated closure patterns;
- hypernasality, nasal emission, nasal turbulence, nasal substitution and compensatory articulation;
- cleft-related and non-cleft causes, including adenoidectomy and syndromic assessment;
- perceptual speech assessment, flexible nasendoscopy, videofluoroscopy, nasometry and hearing assessment;
- speech therapy for learned errors and prosthetic management for selected patients;
- palate re-repair/lengthening, pharyngeal flap and sphincter pharyngoplasty;
- airway risk, postoperative sleep apnoea, haemorrhage and long-term speech follow-up.

### Important gaps, nuances and source cautions

1. **Procedure-selection algorithm is compressed:** Pearls Chapter 63 gives pattern-based theoretical selection: coronal closure with poor lateral-wall movement may favour sphincter pharyngoplasty; sagittal closure with good lateral movement but poor velar movement may favour a pharyngeal flap; small sphincteric gaps may favour sphincter pharyngoplasty; large sphincteric gaps may favour a pharyngeal flap; no closure may require a large flap or obturator; good velar movement with a small gap and anteriorly directed muscles may favour Furlow. The lesson says to match procedure to pattern and gap but does not present this comparison. It should be added only after clinical specialist review because algorithms are not absolute.
2. **Closure-pattern terminology differs between sources:** Janis uses coronal, sagittal, circular and circular with Passavant's ridge; Pearls also uses sphincteric terminology. The lesson uses circular and circular with Passavant ridge. Explain that nomenclature varies and describe the actual moving structures.
3. **Posterior pharyngeal flap layers:** Pearls specifies mucosa, superior pharyngeal constrictor and buccopharyngeal fascia, elevated superficial to prevertebral fascia. The lesson describes mucosa and constrictor but does not explicitly include the buccopharyngeal fascia.
4. **Carotid medialisation in 22q11/velocardiofacial syndrome:** The lesson advises vascular imaging according to specialist protocol. Pearls specifically discusses medialised internal carotid arteries and preoperative MRA/angiography; the existing caution is appropriate but could be made more explicit.
5. **OSA risk factors after pharyngeal flap:** Pearls lists age under 5 years, microretrognathia, upper respiratory infection, perinatal respiratory dysfunction and enlarged tonsils/adenoids. The lesson recognises airway risk but does not enumerate these risk factors.
6. **Sphincter pharyngoplasty detail:** The lesson identifies opposing palatopharyngeal flaps but does not describe their superiorly based design, the posterior pharyngeal wall inset level, or the Hynes/Orticochea differences. These are possible board-level expansions.
7. **Posterior pharyngeal wall augmentation:** Pearls and Q&A describe limited reliability and risks including migration, extrusion and embolisation for some materials. The lesson does not discuss this option in detail; omission is acceptable if the goal is to avoid overemphasising a less reliable technique.
8. **Instrumental test age/cooperation:** Janis discusses age and cooperation considerations for nasendoscopy and videofluoroscopy. The lesson notes cooperation and radiation exposure but does not state age-specific thresholds. Avoid making these into rigid cut-offs.
9. **UEMS mapping:** The curriculum supports speech assessment, nasendoscopy, audiology and pharyngoplasty competencies. It does not dictate one universal operative algorithm.

These are source-comparison observations, not automatic requests to rewrite clinical teaching prose. No clinical teaching prose was rewritten.

## Knowledge Check findings and actions

- Section checkpoints: **13/13 present** after this audit; previously 0/13.
- Final MCQs: **15/15 present**, five options each and valid correct indices.
- Identical checkpoint/final-MCQ prompt duplicates: **0**.
- Explicit UEMS/curriculum wording was removed from learner-facing text and questions q10/q15; their options, correct indices and clinical answers were preserved.
- Internal source IDs and curriculum metadata remain internal.

## What was not changed

- No existing clinical teaching prose was rewritten.
- No final MCQ ID, option, correct index or clinical answer was changed.
- No topic key, route, section ID/order, pilot wrapper or renderer behaviour was changed.
- No independent specialist clinical approval is claimed.

## Audit outcome

- Source inspection: complete for the mapped sources listed above.
- Verified source metadata: five chapter/curriculum entries across four source families.
- Section checkpoint coverage: 13/13.
- Final MCQ inventory: 15/15 preserved.
- Pilot catalog, LessonRenderer wrapper, lessonSearchIndex, App topic and sourceCrosswalk: verified.
- Independent specialist clinical validation: pending.
- Initial GitHub Actions Build check **#2392** failed because of a string-escaping error in the checkpoint/content update. A follow-up syntax correction was committed and Build check **#2396** is pending final verification.


## Build verification

- GitHub Actions Build check **#2392** failed due to a syntax error introduced during checkpoint insertion.
- The string syntax was corrected without changing the clinical teaching prose, and Build check **#2396** completed successfully.
