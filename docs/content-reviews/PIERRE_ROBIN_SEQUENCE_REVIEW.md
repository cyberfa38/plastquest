# Pierre Robin Sequence — Source and Study Room Audit

**Date:** 2026-12-05  
**Lesson:** `src/LearningEngine/pierreRobinSequenceLesson.ts`  
**Topic key:** `Pierre Robin sequence`  
**Review status:** Source-inspected / source-mapped; independent specialist clinical validation pending.

## Sources inspected and mapped

1. **Jeffrey E. Janis, _Essentials of Plastic Surgery_, 3rd ed. (2022), Chapter 30: Cleft Palate, pp. 376–388.** Inspected for Pierre Robin sequence within the cleft-palate chapter, airway and feeding context.
2. **_Essentials of Plastic Surgery: Q&A Companion_, 2nd ed. (2023), Chapter 30, p. 278.** Inspected for the Pierre Robin sequence question and explanation.
3. **_Essentials of Plastic Surgery: Q&A Companion_, 2nd ed. (2023), Chapter 28: Distraction Osteogenesis, pp. 260–261.** Inspected for mandibular distraction context.
4. **_Plastic & Reconstructive Surgery Board Review: Pearls of Wisdom_, Chapter 59: Craniofacial Syndromes, pp. 577–580.** Inspected for PRS definition, wide U-shaped cleft association, Stickler syndrome, airway instability, available treatment modalities, airway investigations and lower-airway contraindication considerations.
5. **_Plastic & Reconstructive Surgery Board Review: Pearls of Wisdom_, Chapter 64: Distraction Osteogenesis, pp. 619–624.** Inspected for distraction principles and mandibular distraction complications, including inferior alveolar nerve injury, pin/device complications, relapse, tooth-bud injury and facial nerve paresis.
6. **EBOPRAS Cases 7–62: Last Minute Recall, Case 18: Pierre Robin Sequence, p. 7.** Inspected for the newborn case, airway-first approach, feeding support, conservative options, TLA/MDO and the example neonatal distraction protocol.
7. **UEMS European Training Requirements for PRAS, Version 2/2024, Cleft Lip/Palate and Craniofacial Surgery competencies, pp. 52–67.** Inspected as broad curriculum context for congenital craniofacial assessment, airway/feeding care, distraction and multidisciplinary follow-up. This is not a PRS-specific protocol.

## Source-provenance correction

An earlier internal metadata entry attributed PRS assessment to Chapter 13, p. 56 of _Plastic Surgery Case Review: Oral Board Study Guide_ (2014). That exact PRS mapping could not be verified from the available source material and has been removed. The verified Case 18 source is _EBOPRAS Cases 7–62: Last Minute Recall_, p. 7. The lesson metadata now contains seven chapter/case-level source entries; no unsupported 2014 Case Review mapping remains.

## Existing lesson and integration inventory

- 13 existing teaching sections, preserved in their original order and with their existing IDs.
- Before this audit, the lesson had no section-level Knowledge Checkpoints.
- Added 13 independent section checkpoints (one per existing section), each with a question, expected answer and explanation, using the existing Reveal Answer interaction.
- 15 final scored MCQs remain present, with five options each and valid correct-answer indices. No final MCQ ID, option, answer key or clinical answer was changed.
- The section checkpoints are separate from the final scored MCQ bank and focus on section-level reasoning.
- Learner-facing lesson text and question prompts contain no explicit source/curriculum attribution. Source references remain in internal metadata.
- Confirmed `PierreRobinSequencePilot` is registered under the visible `Pierre Robin sequence` topic in `pilotLessonCatalog.tsx`, wraps the lesson in the shared `LessonRenderer`, and is indexed in `lessonSearchIndex.ts`.
- Confirmed the topic exists in the Head & Neck `sourceCrosswalk.ts` and visible `App.tsx` topic list.
- No renderer change was required; the existing Reveal Answer interaction is used.

## Source-alignment findings

### Broadly aligned

The existing lesson is broadly aligned with the inspected sources on:
- the sequence relationship between mandibular hypoplasia, glossoptosis and airway obstruction;
- the importance of cleft palate assessment without making cleft palate mandatory for diagnosis;
- the wide U-shaped cleft association;
- syndromic assessment, particularly Stickler syndrome and 22q11.2-related conditions;
- airway-first stabilisation, positional measures and nasopharyngeal airway options;
- sleep assessment and airway endoscopy to identify the level and number of obstructive sites;
- feeding, aspiration, growth and multidisciplinary support;
- stepwise options including TLA, MDO and tracheostomy;
- individualised distraction planning and complications involving tooth buds, inferior alveolar nerve, facial nerve, device problems, occlusion and relapse.

### Important gaps, nuances and source cautions

1. **Explicit contraindication when obstruction is subglottic:** Pearls of Wisdom Chapter 59 identifies subglottic obstruction as a contraindication to TLA or MDO as treatment for Robin sequence. The lesson correctly emphasises multilevel airway assessment and says mandibular procedures do not correct separate lower-airway lesions, but it does not explicitly label subglottic obstruction as a contraindication. Consider a future approved content clarification.
2. **The 70% mild/non-operative figure:** The EBOPRAS Case 18 document gives this estimate. It is not corroborated by the other inspected PRS source excerpts, so it should not be promoted as a universal epidemiological figure without a stronger primary source.
3. **Avoid categorical MDO superiority claims:** The EBOPRAS case notes express a preference for MDO and say it prevents tracheostomy. The lesson appropriately avoids presenting MDO as universally superior or guaranteeing avoidance of tracheostomy; treatment should follow the demonstrated airway mechanism and patient factors.
4. **Neonatal distraction protocol is case-specific:** The case PDF gives a 1-day latency, 2 mm/day activation and 4–8 weeks of consolidation. The lesson correctly does not present these values as universal prescriptions and states that protocol depends on age, bone biology, device and institutional practice.
5. **Historical debate about mandibular catch-up growth:** Pearls Chapter 59 records the rationale that spontaneous catch-up growth may occur and cites this as an argument against distraction in some cases. The current lesson does not present that historical position as settled fact. If included later, it needs balanced contemporary evidence and specialist review.
6. **TLA-specific complication evidence:** The lesson lists dehiscence, oral injury, scarring, salivary issues, feeding difficulty and possible revision. These details are clinically relevant but the directly inspected Pearls Chapter 59 excerpt primarily lists treatment modalities rather than a detailed TLA complication inventory; retain as source-supported only if confirmed in the full Janis chapter or another authoritative source.
7. **Imaging radiation and modality selection:** The lesson appropriately limits CT/3D reconstruction to selected operative planning and does not use it instead of dynamic airway assessment. It could further emphasise minimising radiation exposure and selecting imaging only when it changes planning.
8. **UEMS mapping is broad:** The mapped UEMS pages cover craniofacial/cleft competencies broadly. They should not be described as a dedicated PRS protocol or as specifying the exact neonatal MDO regimen.

These are source-comparison observations, not automatic requests to rewrite teaching prose. No clinical teaching prose was changed.

## Knowledge Check findings and actions

- **Before:** 0/13 section checkpoints.
- **After:** 13/13 section checkpoints.
- Each checkpoint has a distinct section-specific question, expected answer and explanation and uses the shared Reveal Answer behaviour.
- Final scored MCQ inventory remains 15/15.
- All 15 final MCQs have five options and a valid correct index.
- No explicit source/curriculum attribution was found in the learner-facing question/lesson text during the attribution scan.
- No existing final question or answer key was modified.

## What was not changed

- No existing clinical teaching prose was rewritten.
- No final MCQ ID, option, correct index or clinical answer was changed.
- No topic key, route, section ID/order, pilot wrapper or renderer behaviour was changed.
- The unverified 2014 Case Review source mapping was removed from internal metadata.
- No independent specialist clinical approval is claimed.

## Audit outcome

- Source inspection: complete for the mapped sources listed above.
- Verified source metadata: seven chapter/case-level entries across five source families.
- Section checkpoint coverage: 13/13.
- Final MCQ inventory: 15/15 preserved.
- Pilot catalog, LessonRenderer wrapper, search index, App topic and source crosswalk: verified.
- Independent specialist clinical validation: pending.
- GitHub Actions Build check **#2332** completed successfully after the lesson source-metadata cleanup. Build check **#2314** had also passed after the checkpoint update.
