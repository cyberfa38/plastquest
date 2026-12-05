# Pierre Robin Sequence — Source and Study Room Audit

**Date:** 2026-12-05  
**Lesson:** `src/LearningEngine/pierreRobinSequenceLesson.ts`  
**Topic key:** `Pierre Robin sequence`  
**Review status:** Source-inspected / source-mapped; independent specialist clinical validation pending.

## Sources inspected

1. **Jeffrey E. Janis, _Essentials of Plastic Surgery_, 3rd ed. (2022), Chapter 30, pp. 376–388.** Inspected for early assessment of airway, feeding and associated anomalies; respiratory severity assessment; positioning, nasopharyngeal airway, intubation, tongue–lip adhesion, mandibular distraction and tracheostomy.
2. **_Essentials of Plastic Surgery: Q&A Companion_ (2023), Chapter 30, p. 278.** Inspected for the classic sequence, cleft-palate association, positional treatment, nasopharyngeal airway/CPAP, tracheostomy and syndromic associations including Stickler syndrome and 22q11 deletion.
3. **_Essentials of Plastic Surgery: Q&A Companion_ (2023), Chapter 28, pp. 260–261.** Inspected for the role of mandibular distraction in Pierre Robin sequence and tongue-base advancement.
4. **_Plastic and Reconstructive Surgery Board Review: Pearls of Wisdom_, Chapter 59, pp. 575–582.** Inspected for syndromic associations, newborn airway instability, airway investigations, treatment options and the importance of excluding subglottic obstruction.
5. **_Plastic and Reconstructive Surgery Board Review: Pearls of Wisdom_, Chapter 64, pp. 619–624.** Inspected for mandibular distraction indications in Pierre Robin sequence, age-related cautions, clinical assessment, osteotomy/pin planning, distraction protocol and complications.
6. **_Plastic Surgery Case Review: Oral Board Study Guide_ (2014), Chapter 13: Cleft Palate, p. 56.** Inspected for PRS-related airway and feeding concerns, continuous monitoring, positioning, nasopharyngeal airway, CPAP, tongue–lip adhesion, mandibular distraction and tracheostomy.
7. **_EBOPRAS Cases 7–62: Last Minute Recall_, Case 18: Pierre Robin Sequence, p. 7.** Inspected as a supplementary case-practice resource for the oral-board presentation, stepwise management and example neonatal distraction protocol.
8. **UEMS 2024 ETR, Cleft Lip/Palate and Craniofacial Surgery, printed pp. 52–67.** Inspected for broader congenital craniofacial, airway/feeding, distraction, multidisciplinary and follow-up competencies. This is a broad curriculum mapping, not a standalone PRS-specific module.

## Source-provenance correction

The pre-audit metadata incorrectly labelled `oral-board-case-review-case18` as “Case 18: Pierre Robin Sequence” in the 2014 _Plastic Surgery Case Review_ and assigned pp. 72–74. The 2014 book instead discusses Pierre Robin sequence within Chapter 13: Cleft Palate (index reference p. 56). The explicit “Case 18 | Pierre Robin Sequence” material is in the separate _EBOPRAS Cases 7–62: Last Minute Recall_ file (p. 7). The lesson metadata and affected MCQ source IDs were corrected to distinguish these resources. No learner-facing text was changed by this provenance correction.

## Existing lesson and integration inventory

- 13 teaching sections in the existing order.
- 15 final MCQs with unique IDs (`prs-q01`–`prs-q15`), five options each and valid correct indices.
- Before this audit, the lesson had no section-level checkpoints.
- Added 13 independent section checkpoints (one per existing section) using the existing `question`, `expectedAnswer`, and `explanation` contract. They are separate from the final scored MCQ bank and do not repeat its prompts.
- Preserved all 15 final MCQ IDs, options, correct indices and clinical answers.
- Corrected internal source metadata and MCQ source IDs to distinguish Janis, Q&A Companion, Pearls of Wisdom, the 2014 Case Review, the supplementary EBOPRAS Case 18 deck and UEMS.
- Confirmed visible Study Room order in `src/App.tsx`: Cleft palate → Pierre Robin sequence → Facial trauma.
- Confirmed `PierreRobinSequencePilot` registration in `pilotLessonCatalog.tsx`, its `LessonRenderer` wrapper and the matching pilot entry in `lessonSearchIndex.ts`.
- Existing `LessonRenderer` checkpoint Reveal Answer support is reused; no renderer change was required.
- No learner-facing source-name or curriculum-level attribution was found in the final MCQ prompts.

## Source-alignment findings

### Broadly aligned

The lesson is broadly consistent with the inspected sources on:
- the causal relationship between mandibular hypoplasia, glossoptosis and upper-airway obstruction;
- the fact that cleft palate is common but not obligatory;
- airway-first assessment and monitored stabilisation;
- positional treatment, nasopharyngeal airway and selected CPAP support;
- polysomnography and airway endoscopy/bronchoscopy to quantify and localise obstruction;
- feeding, aspiration, weight and growth assessment;
- associated syndromes including Stickler syndrome and 22q11.2 deletion;
- stepwise selection among conservative support, tongue–lip adhesion, mandibular distraction and tracheostomy;
- MDO planning around vector, tooth buds, inferior alveolar nerve and facial nerve;
- persistent or multilevel obstruction as a reason to reassess after treatment;
- long-term airway, mandibular, occlusal, dental, speech, hearing and developmental follow-up.

### Coverage gaps or areas needing reconciliation

1. **Subglottic obstruction as a contraindication to tongue-base procedures:** Pearls explicitly warns that subglottic obstruction is a contraindication to TLA or MDO. The lesson explains multilevel obstruction and says mandibular advancement will not correct a separate lower-airway lesion, but it does not state the contraindication explicitly.
2. **Age-related MDO nuance:** Pearls cautions that distraction in very young children requires care because of bone and dental considerations, while also supporting neonatal mandibular distraction for tongue-based airway compromise. The lesson appropriately avoids a universal latency/rate/consolidation prescription, but does not explain this specific age-related selection nuance. Do not convert the older age caution into a blanket neonatal contraindication.
3. **MDO indication detail:** The lesson requires persistent significant obstruction despite conservative treatment and confirmation of tongue-base disease. Pearls additionally lists selected syndromic patients with poor mandibular growth and infants who remain obstructed or are tracheostomy candidates. These details could be made more explicit in a future approved content expansion.
4. **TLA complication provenance:** The lesson lists wound dehiscence, tongue/lip injury, scarring, salivary issues, feeding difficulty and possible revision. These details were not all found in the five core source families inspected. Retain as general clinical knowledge only with an explicit independent clinical source/validation; do not attribute the entire list to the mapped books.
5. **Gastrostomy and feeding-support claims:** The lesson mentions gastrostomy for prolonged enteral support. The selected core sources support feeding assessment and nasogastric support, but did not provide a specific gastrostomy threshold or protocol. This should remain individualised and independently validated.
6. **MDO complication nuance:** Pearls supports tooth-bud injury, inferior alveolar nerve injury, facial nerve paresis, pin-tract infection/loosening, relapse and TMJ ankylosis. The lesson also mentions open-bite/malocclusion; this is clinically relevant, but its direct support in the five core sources was not established in this pass.
7. **Severity percentages and fixed neonatal protocols:** The supplementary EBOPRAS case deck gives example figures and a neonatal latency/rate/consolidation protocol. These are not universal prescriptions and were not copied into the lesson. The current lesson's statement that protocol varies with age, bone biology, device and institutional practice is safer than hard-coding one protocol.
8. **UEMS scope:** The UEMS mapping supports broader craniofacial, airway, distraction and MDT competencies. It does not provide a standalone PRS chapter, so it should not be represented as a direct PRS-specific source.

These are source-comparison observations, not automatic requests to rewrite clinical teaching prose. Any expansion should remain source-grounded and undergo specialist clinical review.

## Knowledge Check quality findings

- **Before:** 0/13 section checkpoints.
- **After:** 13/13 section checkpoints.
- Each checkpoint has a section-specific question, expected answer and explanation and uses the existing Reveal Answer interaction.
- Final MCQ inventory: 15/15 preserved, with five options and valid answer indices.
- Two pairs in the existing final MCQ bank are conceptually repetitive:
  - `prs-q02` and `prs-q04`: immediate airway priority in the acutely symptomatic newborn.
  - `prs-q05` and `prs-q13`: identifying additional/lower-airway obstruction when planning MDO or when desaturation persists after MDO.
- These final MCQs were not rewritten during this audit; the overlaps are recorded for a separate approved question-quality pass.

## What was not changed

- No existing clinical teaching prose was rewritten.
- No final MCQ ID, option, correct index or clinical answer was changed.
- No topic key, route, Study Room order, section ID or renderer behaviour was changed.
- No independent specialist clinical approval is claimed.

## Audit outcome

- Source inspection: complete for the relevant available material.
- Lesson source metadata: eight chapter/case-level entries across the five core source families and the supplementary EBOPRAS case deck.
- Section checkpoint coverage: 13/13.
- Final MCQ inventory: 15/15 preserved.
- Source provenance: corrected for the separate Case 18 deck versus the 2014 Case Review Chapter 13.
- App, pilot catalog, LessonRenderer wrapper and search-index registration: verified.
- Independent specialist clinical validation: pending.
- Build: GitHub Actions run triggered by the lesson update; final status to be appended after completion.


## Build verification

- GitHub Actions **Build check #2314** completed successfully after the lesson update.
