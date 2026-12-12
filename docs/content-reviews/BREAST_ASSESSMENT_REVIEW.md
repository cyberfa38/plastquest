# Breast Assessment — Source and Study Room Audit

**Date:** 2026-12-05  
**Lesson:** `src/LearningEngine/breastAssessmentLesson.ts`  
**Topic key:** `Breast assessment`  
**Review status:** Source-inspected; metadata/source attribution correction required; independent specialist clinical validation pending.

## Sources inspected

1. **Jeffrey E. Janis, _Essentials of Plastic Surgery_, 3rd ed. (2022), Chapter 56: Breast Cancer, pp. 763–765.** The directly relevant section "Detection and Patient Evaluation" covers symptomatic presentation, triple assessment, focused clinical history, upright and supine examination, axillary examination, mammography, ultrasound, MRI indications and tissue diagnosis. Chapter 49 (pp. 667–677) is Breast Anatomy and Embryology and is relevant only as an anatomy prerequisite, not as the primary source for clinical breast assessment.
2. **Alex P. Jones and Jeffrey E. Janis, _Essentials of Plastic Surgery: Q&A Companion_, 2nd ed. (2023), Chapter 56: Breast Cancer, pp. 508–511.** Directly inspected the risk-factor question and triple-assessment question. The explanation explicitly defines triple assessment as physical examination, breast imaging (mammography and ultrasound), and pathological evaluation; history is part of the consultation but not one of the three components, and MDT discussion is not itself a component.
3. **UEMS European Training Requirements for PRAS, Version 2/2024, Breast Surgery — Basic Sciences and Breast Assessment, pp. 30–31.** Directly inspected. It specifies focused breast history, breast and axillary examination, components and limitations of triple assessment, accurate recording, interpretation of mammogram/ultrasound and cytology/histology, MDT discussion, diagnostic synthesis and biopsy competencies.
4. **Pearls of Wisdom / 2014 Case Review:** no dedicated chapter or case has yet been verified as a primary source for this general breast-assessment lesson. Do not claim these sources were reviewed or mapped until a directly relevant chapter is located.

## Existing lesson and integration inventory

- 16 teaching sections in the existing order.
- 16 independent section-level Knowledge Check checkpoints, one per teaching section.
- 20 final MCQs retained (`ba-q1`–`ba-q20`), each with five options and a valid correct index.
- All 16 checkpoint prompts, expected answers and explanations are populated.
- No exact duplicate checkpoint prompts and no duplicate question IDs detected.
- Direct App import and visible Breast curriculum order confirmed; lesson is registered in `lessonSearchIndex.ts` and `sourceCrosswalk.ts`.
- App order places Breast Assessment after Congenital Breast Deformities and before Breast Augmentation.

## Source-alignment findings

### Broadly aligned

The existing lesson is broadly aligned with the directly inspected sources on:
- focused history including symptoms, personal/family history, menstrual/reproductive history, hormones and prior breast procedures;
- upright and supine clinical examination, dynamic inspection and axillary examination;
- triple assessment as clinical examination, imaging and pathological evaluation;
- age-/symptom-/risk-dependent diagnostic imaging and selective MRI;
- tissue diagnosis and clinical-imaging-pathology concordance;
- the UEMS competency to record findings and discuss relevant results at the breast MDT;
- breast measurements, aesthetic analysis, asymmetry, chest-wall examination and preoperative documentation;
- red flags and the principle that concerning clinical findings are not dismissed by a normal screening report.

### Important source and content issues

1. **Incorrect primary source mapping:** lesson metadata currently maps Janis Chapter 49 (Breast Anatomy and Embryology, pp. 667–677) and Q&A Companion Chapter 49 (pp. 447–455) as its principal sources. Those chapters are anatomy/embryology, not the main source for the lesson's clinical assessment and triple-assessment content. The directly relevant source sections are Janis Chapter 56, pp. 763–765, and Q&A Companion Chapter 56, pp. 508–511. Chapter 49 can remain as a prerequisite/anatomical context source but should not be represented as the primary assessment source. The sourceCrosswalk comment also needs correction.
2. **Triple assessment wording:** the lesson says "clinical assessment, imaging and pathological evaluation." The Q&A Companion is more precise: physical examination, imaging (mammography and ultrasound), and pathological evaluation. History is essential to the consultation but is not one of the three named components; MDT is where results are reviewed but is not a component. Keep this distinction explicit in teaching.
3. **Final MCQ scope drift:** MCQs ba-q13 to ba-q16 test breast embryology/development (ectoderm, milk ridge, Tanner stage 2 and prolactin), which belong primarily to the preceding Breast Anatomy and Embryology lesson. They are not invalid questions, but they reduce the proportion of the 20-question assessment devoted to the clinical assessment objectives. Consider replacing or relocating these four questions only after explicit content approval; preserve current IDs/answers until then.
4. **Risk assessment specificity:** family history content is appropriate, but risk categorisation and referral criteria are evolving and jurisdiction-specific. Avoid presenting a simplified relative-risk category as a universal genetic referral rule. The current lesson appropriately recommends applying current referral criteria.
5. **Imaging pathways:** "mammography and targeted ultrasound are selected according to the clinical question" is a useful high-level statement, but age-specific pathways, pregnancy/lactation, male breast symptoms and implant-related assessment should be handled through locally applicable breast-imaging protocols. The current special-context section is brief and does not provide a full imaging algorithm.
6. **MRI:** Janis discusses MRI for selected treatment-planning questions (e.g., multifocality in selected breast-conservation candidates, residual disease after neoadjuvant therapy, occult primary with axillary metastasis). The lesson's selective-MRI phrasing is safe but could be made more concrete without implying routine MRI for all patients.
7. **Biopsy:** UEMS p. 31 explicitly includes free-hand and ultrasound-guided FNA, free-hand core biopsy, skin/nipple punch biopsy, ultrasound-guided core biopsy and vacuum-assisted biopsy at different competency levels. The lesson mentions core biopsy but does not teach biopsy selection or the UEMS procedural competency ladder. Consider a focused addition or explicit boundary to the dedicated Breast Cancer lesson.
8. **Aesthetic measurements:** the measurements section is appropriate for plastic-surgery planning, but the source attribution should distinguish Janis Chapter 49 aesthetic/anatomy material from Chapter 56 symptomatic diagnostic assessment.

These are source-comparison findings and proposed refinements, not independent specialist approval. No existing clinical teaching prose or answer key was changed in this audit.

## Knowledge Check quality findings

- Section checkpoints: 16/16 present and populated.
- Final MCQs: 20/20 present and retained.
- Options: 100/100.
- Correct indices: 20/20 valid.
- Duplicate question IDs: none detected.
- Exact duplicate checkpoint prompts: none detected.
- Four final MCQs (ba-q13–ba-q16) are valid but largely repeat the preceding anatomy/embryology topic rather than testing the main clinical assessment objectives.

## What was not changed

- No existing clinical teaching prose was rewritten.
- No final MCQ, answer key or explanation was changed.
- No topic key, route, Study Room order or renderer behaviour was changed.
- No independent specialist clinical approval is claimed.

## Audit outcome

- Source inspection: complete for the directly relevant Janis, Q&A Companion and UEMS material listed above.
- Source metadata attribution: correction required (Chapter 56 is the direct assessment/triple-assessment source; Chapter 49 is anatomical context).
- Section checkpoint coverage: 16/16.
- Final MCQ inventory: 20/20; all five-option structures and answer indices valid.
- App route and search/crosswalk registration: confirmed.
- Independent specialist clinical validation: pending.
- Recommended refinements: correct internal source mapping; distinguish the three elements of triple assessment from history and MDT; review four anatomy-heavy MCQs for scope fit; consider more explicit biopsy competency and imaging pathways.
- Build verification: pending after audit-record update.

## PR #9 implementation update — 2026-12-12

- Corrected the lesson's primary clinical-assessment mapping to Janis Chapter 56 (pp. 763–765) and Q&A Companion Chapter 56 (pp. 508–511). Chapter 49 remains listed only as anatomical prerequisite/context; the source-crosswalk comment now states this distinction.
- Clarified triple assessment as physical examination, breast imaging (mammography and ultrasound), and pathological evaluation. History remains part of the consultation; the MDT reviews results but is not a component of the triad.
- Replaced the embryology-focused ba-q13–ba-q16 items in place with original clinical questions on diagnostic imaging selection, concordance, ultrasound-guided core biopsy and red-flag follow-up. IDs and five-option format are preserved; the four new keys are distributed across A, C, D and E.
- No topic key, section ID, route or Study Room order changed. Review status remains source-inspected; independent specialist clinical validation is pending.
