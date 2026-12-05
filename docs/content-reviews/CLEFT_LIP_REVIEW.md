# Cleft Lip — Source and Study Room Audit

**Date:** 2026-12-05  
**Lesson:** `src/LearningEngine/cleftLipLesson.ts`  
**Topic key:** `Cleft lip`  
**Review status:** Source-inspected / source-mapped; independent specialist clinical validation pending.

## Sources inspected

1. **Jeffrey E. Janis, _Essentials of Plastic Surgery_, 3rd ed. (2022), Chapter 29, pp. 363–375.** Primary teaching source. Inspected for epidemiology, embryology, normal upper-lip anatomy, cleft lip and nasal pathoanatomy, presurgical preparation, lip adhesion, gingivoperiosteoplasty, unilateral repair methods, markings, Millard/Fisher techniques, bilateral repair and primary nasal correction.
2. **_Essentials of Plastic Surgery: Q&A Companion_ (2023), Chapter 29, pp. 262–267.** Inspected for demographic facts, upper-lip anatomy, Simonart band, cleft nasal deformity, feeding, presurgical orthopedics, timing, repair methods, flap components and whistle deformity.
3. **_Plastic and Reconstructive Surgery Board Review: Pearls of Wisdom_, Chapter 61, pp. 595–602.** Inspected for cleft anatomy, unilateral/bilateral deformity, Millard flap components, Mohler modification, forked flap, lip adhesion, nasal timing, feeding and cleft-team knowledge.
4. **UEMS 2024 ETR, Cleft Lip / Palate, printed pp. 52–54.** Inspected for primary and secondary cleft lip/nose competencies, anatomy and embryology, family counselling, MDT planning, operative sequence, outcomes and outcome measurement, secondary deformity assessment, rhinoplasty, cephalometric planning, tissue flaps and composite grafts.
5. **_Plastic Surgery Case Review: Oral Board Study Guide_ (2014), Chapters 11–12 (Cleft Lip / Bilateral Cleft Lip).** Inspected for feeding, work-up, molding, timing, Millard repair, surgical markings, primary nasal correction, critical errors and bilateral cleft repair.

## Existing lesson and integration inventory

- 12 teaching sections in the existing order.
- 15 final MCQs with unique IDs (`cleftlip-q01`–`cleftlip-q15`), five options each and valid answer indices.
- Before this audit, the lesson had no section-level checkpoints.
- Added 12 independent section checkpoints (one per existing section) using the existing `question`, `expectedAnswer`, and `explanation` contract. They are separate from the final scored MCQ bank and designed to avoid duplicating the final MCQs.
- Reworded the learner-facing prompts/explanations for `cleftlip-q13` and `cleftlip-q14` to remove explicit UEMS/curriculum references. Their IDs, options, correct indices and clinical answers remain unchanged. Internal source IDs remain in metadata only.
- Added Pearls of Wisdom and the 2014 Case Review to the lesson's internal source metadata. The existing Janis, Q&A Companion and UEMS mappings were retained.
- Confirmed visible Study Room order in `src/App.tsx`: Distraction osteogenesis → Cleft lip → Cleft palate.
- Confirmed `CleftLipPilot` registration in `pilotLessonCatalog.tsx`, its `LessonRenderer` wrapper, and the matching pilot entry in `lessonSearchIndex.ts`.
- The `LessonRenderer` already supports the section checkpoint Reveal Answer interaction. No renderer change was required.

## Source-alignment findings

### Broadly aligned

The current lesson is broadly aligned with the five inspected sources on:
- complete/incomplete and unilateral/bilateral classification;
- normal upper-lip landmarks and orbicularis oris anatomy;
- medial nasal/maxillary prominence embryology;
- unilateral cleft lip and cleft nasal pathoanatomy, including caudal septal deviation;
- the feeding distinction between isolated cleft lip and associated cleft palate;
- NAM, Latham appliances and lip adhesion as presurgical options;
- timing of primary lip repair and the longitudinal staged cleft pathway;
- Millard rotation-advancement and Fisher anatomic subunit principles;
- selected primary nasal correction and bilateral cleft lip considerations;
- postoperative complications and secondary cleft lip/nose assessment.

### Coverage gaps or areas needing deeper treatment

1. **Surgical markings and operative detail:** Janis and the Case Review provide specific landmarks (Cupid's bow peaks/nadir, white roll, vermilion, columellar base and alar base), flap design and closure principles. The current lesson asks learners to explain markings but does not teach a complete marking map or detailed operative sequence. The Case Review identifies the ability to draw the repair and explain point-to-closure as a critical oral-board skill.
2. **UEMS advanced primary repair sequence:** The curriculum lists nasal dissection, mucosal and muscle repair, alar base repair, nasal suspension sutures, lip closure, lengthening flaps, vermilion flap and mucosal balancing. The lesson describes the principles but does not teach the complete sequence as a dedicated stepwise section.
3. **Bilateral cleft detail:** The lesson describes the short central prolabium and deficient muscle/philtral anatomy, but does not explain the forked flap and the detailed tissue-preservation options in the same depth as the supporting sources.
4. **Presurgical technique details:** The lesson summarises NAM, Latham and lip adhesion. It does not fully describe the weekly/biweekly adjustment burden of NAM, operative placement/removal and pin fixation of Latham, or the principle of placing lip-adhesion incisions in tissue later discarded at definitive repair.
5. **Gingivoperiosteoplasty:** Janis describes potential reduction in later alveolar bone grafting alongside concern for maxillary growth restriction/malocclusion. This option is not discussed in the current lesson. It is a debated technique and should not be presented as routine without careful clinical framing.
6. **Cleft team composition and safeguarding:** The lesson refers to the MDT but does not enumerate the core disciplines. UEMS and Case Review also emphasise recognition of syndromic clefting, referral to genetics, non-accidental injury/child protection pathways and family communication.
7. **Paediatric airway and perioperative readiness:** UEMS includes paediatric life-support capability, criteria for ICU admission and nasopharyngeal airway management. The lesson mentions airway assessment and postoperative observation but does not teach these capabilities in detail.
8. **Outcome measurement:** The lesson appropriately states that outcomes extend beyond appearance, but UEMS expects knowledge of cleft lip/nose outcomes and how they are measured. No explicit outcome-measure framework is currently provided.
9. **Secondary repair depth:** The lesson covers patient concerns, function, morphology, MDT planning and broad options. UEMS additionally expects cephalometric planning, detailed muscle dissection/transposition, soft-tissue flap and composite-graft options, scar/contour modification and full cleft rhinoplasty knowledge.
10. **Timing nuance:** The lesson's 3–6 month primary lip repair range aligns with the Janis table. The Case Review uses approximately 3 months and the traditional Rule of 10s; this should be treated as historical/educational framing rather than a universal mandatory rule.

These are source-comparison observations, not automatic requests to change clinical teaching prose. Any expansion should remain source-grounded and undergo specialist clinical review.

## Knowledge Check findings and actions

- **Before:** 0/12 section checkpoints.
- **After:** 12/12 section checkpoints.
- Each checkpoint has a section-specific question, expected answer and explanation and uses the existing Reveal Answer interaction.
- The checkpoint prompts focus on concepts distinct from the final MCQs (e.g., section-level assessment, functional anatomy, repair goals, care pathway and outcomes), rather than repeating the final MCQ wording.
- Final MCQ count, IDs, options and answer keys remain unchanged.
- The two source-referencing question prompts were neutralised. No learner-facing “according to UEMS”, “UEMS level”, chapter/page or source-name wording remains in those questions.

## What was not changed

- No existing clinical teaching prose was rewritten.
- No existing final MCQ ID, option, correct index or clinical answer was changed.
- No topic key, route, Study Room order, section ID or renderer behaviour was changed.
- No independent specialist clinical approval is claimed.

## Audit outcome

- Source inspection: complete for the relevant available material.
- Lesson source metadata: five sources recorded.
- Section checkpoint coverage: 12/12.
- Final MCQ inventory: 15/15 preserved.
- App, pilot catalog, LessonRenderer wrapper and search-index registration: verified.
- Independent specialist clinical validation: pending.
- Build: GitHub Actions run triggered by the lesson commit; final status to be appended after completion.


## Build verification

- GitHub Actions **Build check #2307** completed successfully after the lesson update.
