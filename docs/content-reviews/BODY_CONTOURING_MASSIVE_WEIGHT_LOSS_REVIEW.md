# Body Contouring After Massive Weight Loss — Internal Content Review

**Status:** Source review and technical CI completed; eligible for Interactive release  
**Lesson:** `src/LearningEngine/massiveWeightLossBodyContouringLesson.ts`  
**Source mapping:** Janis, *Essentials of Plastic Surgery*, 3rd ed., Chapter 122, pp. 1717–1733; Q&A Companion, 2nd ed., Chapter 122, pp. 1090–1100; UEMS ETR PRAS Version 2/2024, Body Contouring, Liposuction and Fat Grafting, pp. 25–27.

## Source-supported content reviewed

- Bariatric procedure background and the differing restrictive and malabsorptive nutritional consequences.
- Timing: defer extensive contouring until weight has been stable for at least six months; the commonly described 12–18-month interval after gastric bypass is contextual, not a substitute for documenting stability and recovery.
- Candidate selection: maximum and current BMI, weight trajectory, comorbidities, smoking, thrombotic history, functional impairment, psychological readiness and realistic expectations. BMI is not used as a stand-alone decision rule.
- Nutritional assessment: dietary and protein intake, supplement adherence, iron/ferritin, vitamin B12, calcium, zinc, fat-soluble vitamins, total protein/albumin and relevant haematological, renal, liver and metabolic tests. Deficiencies are corrected before extensive elective surgery.
- Staging: individual priorities; commonly address trunk/lower-body functional deformity before breast/arms, medial thighs and selected face/neck procedures. Staging reduces anaesthesia time and blood loss and limits competing tension vectors.
- Abdominal patterns: panniculectomy versus broader abdominoplasty, fleur-de-lis selection for combined vertical and transverse excess, and assessment of scars, hernia and mons position.
- Circumferential belt lipectomy/lower body lift: trunk, buttock and lateral thigh as a connected unit; lateral thigh liposuction to release adherence zones; balanced anterior/posterior resection; posterior tissue-plane preservation to reduce dead space and seroma; umbilical stalk/position considerations.
- Back: lower back rolls may improve with lower body lift; upper back rolls are generally addressed separately to avoid extensive undermining and seroma.
- Waist/lateral thigh: truncal laxity must be addressed as part of the support envelope for durable lateral thigh elevation.
- Medial thigh, breast, arm and face/neck changes after massive weight loss and the limits of each regional procedure.
- Perioperative safety: positioning and padding, active warming, fluid balance and urine output, antibiotic timing, mechanical VTE prophylaxis before induction, early mobilisation and individualised chemoprophylaxis.
- Complications: seroma, lymphocele, wound dehiscence, infection, skin necrosis, haematoma, DVT and pulmonary embolism; escalation and follow-up.

## Knowledge Check audit

- 27 unique teaching sections.
- 21 unique single-best-answer questions, each designed with five options and a valid answer index.
- Expanded the nutritional explanation to connect common post-bariatric deficiencies with healing risk.
- Expanded the inguinal lymphocele explanation with source-supported escalation: serial aspiration or percutaneous drainage with closed-suction drainage, sclerotherapy in selected persistent cases, and operative exploration/ligation when non-operative management fails.
- Clarified that mechanical compression begins before induction and that early assisted mobilisation and pharmacological prophylaxis are selected according to individual risk.
- Added a distinct preoperative laboratory-assessment scenario (question 21), including the need to interpret albumin in clinical context rather than as a stand-alone nutrition marker.

## UEMS curriculum mapping

The UEMS body-contouring module covers bariatric principles and metabolic consequences, acquired skin excess, skin-tailoring complications, incision planning, thromboembolic disease, psychological suitability, risk-benefit analysis, consent and discussion of secondary effects. Its technical list includes belt/body lift, buttock lift and thigh lift in the advanced group; abdominoplasty patterns and correction of lax abdominal musculature are listed at intermediate level, with modified abdominoplasty in unfavourable scarring at advanced level. The lesson retains this mapping internally and does not turn source labels into learner-facing questions.

## Editorial and release gate

- No source-attribution wording should appear in learner-facing prose or question stems. Book/chapter/page mapping remains internal.
- Existing Study Room import, route and direct availability entry were confirmed in `src/App.tsx`; no duplicate lesson or route was added.
- `sourceReviewStatus` is set to reviewed.
- Confirm the five-option structure, unique IDs, valid answer indices and latest CI before marking Interactive.
- GitHub Actions run `47335433606` passed `npm install`, `npm run build` and `npm run worker:check`.
- Mobile/desktop visual acceptance remains a project-wide end-stage task.
