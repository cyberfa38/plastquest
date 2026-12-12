# Cleft Palate — Source and Study Room Audit

**Date:** 2026-12-05  
**Lesson:** `src/LearningEngine/cleftPalateLesson.ts`  
**Topic key:** `Cleft palate`  
**Review status:** Source-inspected / source-mapped; independent specialist clinical validation pending.

## Sources inspected

1. **Jeffrey E. Janis, _Essentials of Plastic Surgery_, 3rd ed. (2022), Chapter 30, pp. 376–388.** Inspected for embryology, primary/secondary palate boundaries, hard- and soft-palate anatomy, muscle orientation, vascular anatomy, cleft classification, airway/feeding assessment, palatoplasty timing and techniques, adjuncts, postoperative care and complications.
2. **_Essentials of Plastic Surgery: Q&A Companion_ (2023), Chapter 30, pp. 271–274.** Inspected for embryology, muscle innervation, submucous cleft, feeding, Pierre Robin sequence, timing, palatoplasty methods, fistula and postoperative care.
3. **_Essentials of Plastic Surgery: Q&A Companion_ (2023), Chapter 31: Velopharyngeal Dysfunction, pp. 275–283.** Inspected as supporting material for speech assessment, instrumental investigations, closure patterns and secondary speech procedures.
4. **_Plastic and Reconstructive Surgery Board Review: Pearls of Wisdom_, Chapters 61–63, pp. 595–618.** Inspected for cleft palate anatomy and repair, fistula/outcome considerations, VPI terminology and assessment, closure patterns, CAPS-A, pharyngeal flap anatomy, carotid relationship, and complications of speech surgery.
5. **UEMS 2024 ETR, Cleft Lip / Palate, printed pp. 55–57.** Inspected for primary palatoplasty competencies, layer-specific technical skills, muscle dissection and vascular pedicle awareness, secondary speech assessment, nasendoscopy, audiogram/tympanometry, ABR and pharyngoplasty.
6. **_Plastic Surgery Case Review: Oral Board Study Guide_ (2014), Chapter 13: Cleft Palate.** Inspected for work-up, syndromic assessment, Pierre Robin sequence, feeding, timing, palatoplasty techniques, postoperative airway management and complications. No separate VPI/speech-surgery chapter was identified in this casebook.

## Existing lesson and integration inventory

- 14 teaching sections in the existing order.
- 15 final MCQs with unique IDs (`cleftpalate-q01`–`cleftpalate-q15`), five options each and valid answer indices.
- Before this audit, the lesson had no section-level checkpoints.
- Added 14 independent section checkpoints (one per existing section) using the existing `question`, `expectedAnswer`, and `explanation` contract. They are separate from the final scored MCQ bank.
- Reworded the learner-facing prompt and explanation for `cleftpalate-q14` to remove explicit curriculum attribution. Its ID, options, correct index and clinical answer remain unchanged. The learner-facing `UEMS` weak-point tag was also replaced with a clinical tag; internal source metadata remains.
- Added the Q&A Companion VPI chapter, Pearls of Wisdom Chapters 61–63 and the 2014 Case Review Chapter 13 to the lesson's internal source metadata.
- Confirmed visible Study Room order in `src/App.tsx`: Cleft lip → Cleft palate → Pierre Robin sequence.
- Confirmed `CleftPalatePilot` registration in `pilotLessonCatalog.tsx`, its `LessonRenderer` wrapper and the matching pilot entry in `lessonSearchIndex.ts`.
- The existing `LessonRenderer` supports section checkpoint Reveal Answer. No renderer change was required.

## Source-alignment findings

### Broadly aligned

The lesson is broadly aligned with Janis and the Q&A Companion on:
- primary versus secondary palate and the incisive foramen boundary;
- secondary-palate shelf development and fusion;
- normal palatal muscle anatomy and the tensor veli palatini V3 exception;
- abnormal levator orientation in cleft palate;
- submucous cleft signs and classification systems;
- syndromic assessment and Pierre Robin sequence;
- airway, feeding, hydration, growth and hearing assessment;
- timing of primary palatoplasty and the speech-versus-growth trade-off;
- intravelar veloplasty, Furlow, von Langenbeck, Bardach and V-Y pushback techniques;
- wide-cleft adjuncts, postoperative airway care and fistula surveillance;
- perceptual speech assessment, nasendoscopy, videofluoroscopy and nasometry;
- secondary speech surgery options and airway considerations.

### Coverage gaps or areas needing deeper treatment

1. **Soft-palate vascular supply is incomplete.** The lesson says lesser palatine vessels supply the soft palate. Janis identifies the ascending pharyngeal and ascending palatine arteries as the principal velar blood supply, with the lesser palatine artery also passing through the lesser palatine foramen. This distinction matters for surgical anatomy and flap planning.
2. **VPI terminology and closure patterns are compressed.** Pearls distinguishes velopharyngeal incompetence (impaired movement) from insufficiency (structural tissue deficiency) and describes coronal, sagittal, circular/sphincteric and Passavant-associated closure patterns. The current lesson uses VPI as a broad term and refers to closure pattern without teaching this taxonomy. Detailed expansion may be coordinated with the separate Velopharyngeal Dysfunction lesson to avoid unnecessary duplication.
3. **Pharyngeal flap vascular safety is a high-priority omission.** Pearls notes that the internal carotid artery may be medially displaced in velocardiofacial/22q11-related patients and that preoperative MR angiography may be obtained. The current lesson mentions 22q11 association and airway risk but not carotid medialisation or vascular imaging before pharyngeal flap surgery.
4. **Pharyngeal flap complications are incomplete.** The lesson discusses obstructive sleep-disordered breathing, but does not explicitly list haemorrhage as a major complication. Pearls identifies haemorrhage and sleep apnoea as serious complications and describes risk factors for postoperative sleep apnoea.
5. **Speech outcome measurement is not explicit.** The lesson includes perceptual speech assessment and nasometry, but does not name a structured audit/measurement approach such as CAPS-A or identify speech intelligibility as a key outcome measure. The current nasometry limitation is correctly stated: it quantifies nasalance but does not independently define anatomy.
6. **UEMS technical skills need more stepwise detail.** The curriculum expects marking the palate, layer-specific oral/nasal dissection and closure, muscle dissection and repeated demonstration of vascular pedicles. The lesson explains the major techniques and pedicle protection but does not provide a complete stepwise operative sequence or marking map.
7. **Palatal fistula description could be more precise.** The lesson lists fistula as a complication and notes that small fistulas may appear after palatal expansion, but does not define the anatomical location used in the source or give context for the wide range of reported fistula rates.
8. **Pierre Robin airway management:** the lesson covers positioning, nasopharyngeal airway, tongue–lip adhesion, mandibular distraction and tracheostomy. The source material also describes selected use of CPAP and endotracheal intubation; these are not explicit in the current lesson.
9. **Timing is aligned.** The lesson's 9–12 month range matches the Janis discussion that most teams favour early closure around 9–12 months while acknowledging debate. Janis's broader timeline table gives 9–18 months, and the Case Review uses approximately one year; these are compatible protocol ranges rather than a clear contradiction.
10. **V-Y pushback risk wording:** the lesson's statement about fistula and growth disturbance is supported by the Q&A Companion, which notes increased fistula formation and growth disturbance and that the technique has fallen out of favour in many centres.

These are source-comparison observations, not automatic requests to rewrite teaching prose. Any expansion should remain source-grounded and undergo specialist clinical review.

## Knowledge Check findings and actions

- **Before:** 0/14 section checkpoints.
- **After:** 14/14 section checkpoints.
- Each checkpoint has a section-specific question, expected answer and explanation and uses the existing Reveal Answer interaction.
- Checkpoints are distinct from the final scored questions; the speech-assessment checkpoint tests nasometry's measurement and limitation, while the final MCQ tests nasendoscopy.
- Final MCQ count, IDs, options and answer keys remain unchanged.
- The q14 prompt/explanation and learner-facing weak-point tag no longer mention the curriculum or its level. Internal source IDs remain in metadata only.

## What was not changed

- No existing clinical teaching prose was rewritten.
- No existing final MCQ ID, option, correct index or clinical answer was changed.
- No topic key, route, Study Room order, section ID or renderer behaviour was changed.
- No independent specialist clinical approval is claimed.

## Audit outcome

- Source inspection: complete for the relevant available material.
- Lesson source metadata: six chapter-level entries across the five source families.
- Section checkpoint coverage: 14/14.
- Final MCQ inventory: 15/15 preserved.
- App, pilot catalog, LessonRenderer wrapper and search-index registration: verified.
- Independent specialist clinical validation: pending.
- Build: GitHub Actions run triggered by the lesson update; final status to be appended after completion.


## Build verification

- GitHub Actions **Build check #2311** completed successfully after the lesson update.

## PR #9 implementation update — 2026-12-12

- Completed soft-palate vascular teaching: the ascending pharyngeal and ascending palatine arteries are identified as the principal velar supply, with the lesser palatine artery also contributing.
- Added the pharyngeal-flap safety warning that the internal carotid artery may be medially displaced in 22q11/velocardiofacial syndrome; preoperative MR angiography should be considered in the appropriate specialist pathway.
- Added haemorrhage alongside obstructive sleep-disordered breathing as a major pharyngeal-flap complication.
- Existing section IDs, question IDs, options and answer keys are unchanged. Review status remains source-inspected/source-mapped; independent specialist clinical validation is pending.
