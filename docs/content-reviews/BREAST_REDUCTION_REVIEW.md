# Breast Reduction — Source and Structure Review

**Review date:** 2026-12-05  
**Study Room position:** Breast domain, after Augmentation-Mastopexy and before Gynecomastia  
**Lesson:** `src/LearningEngine/breastReductionLesson.ts`  
**Review status:** Source-inspected and source-mapped; independent specialist clinical validation remains pending.

## Sources inspected

1. Jeffrey E. Janis, *Essentials of Plastic Surgery*, 3rd ed. (2022), Chapter 54: Breast Reduction, pp. 735–752 — primary teaching source.
2. Alex P. Jones and Jeffrey E. Janis, *Essentials of Plastic Surgery: Q&A Companion*, 2nd ed. (2023), Chapter 54, pp. 493–500 — supporting questions and explanations.
3. *Plastic and Reconstructive Surgery Board Review: Pearls of Wisdom* (2016), Chapter 28: Breast Reduction and Mastopexy, pp. 239–245 — supplementary board-review material.
4. UEMS European Training Requirements for PRAS, Version 2/2024, Breast Surgery, pp. 30–37 — competency mapping.
5. *Plastic Surgery Case Review: Oral Board Study Guide* (2014) was searched for reduction-mammoplasty / breast-reduction cases; no directly relevant case was identified. It is therefore not mapped as a direct source for this lesson.

## Implementation and structural audit

- Confirmed the topic is in the visible App Breast order: Breast anatomy and embryology → Congenital breast deformities → Breast assessment → Breast augmentation → Mastopexy → Augmentation-mastopexy → **Breast reduction** → Gynecomastia.
- Confirmed direct import/rendering in `src/App.tsx` and registration in `src/data/lessonSearchIndex.ts`.
- Confirmed the Breast Reduction curriculum node exists in `src/data/sourceCrosswalk.ts`.
- Confirmed **19 teaching sections and 19 independent section-level Knowledge Check checkpoints**. Every checkpoint has a question and expected answer; prompts are unique.
- Confirmed **20 final MCQs** (`br-q1`–`br-q20`), unique IDs, five options per question, valid correct-answer indices and non-empty answers/explanations.
- The section-level checkpoints and final MCQs are technically separate, but several test closely overlapping concepts (e.g. Pitanguy’s point, Wise pattern, NAC perfusion compromise, differential resection, pedicle safety and secondary reduction). This is logged for a future editorial pass; no checkpoint or final MCQ was removed or rewritten in this source audit.
- Added the missing Pearls Chapter 28 source metadata to the lesson and source crosswalk. No Case Review source mapping was added because no relevant case was found.
- **No teaching prose, checkpoint wording/answers, final MCQs, options, correct indices or explanations were changed.**

## Source-alignment findings

### Strong alignment

- Symptom burden and functional impact are prioritised over specimen weight alone, consistent with Janis and Q&A.
- The lesson distinguishes skin-pattern choice from pedicle choice and appropriately avoids a universal best pedicle.
- Inferior, superomedial, superior, medial, lateral and central-mound options are represented. The Würinger septum / lateral-pedicle relationship is covered.
- Liposuction-only reduction is restricted to selected fatty breasts with limited ptosis; the lesson does not overstate shape correction.
- Free nipple grafting is framed as an individualised safety decision rather than an automatic gram-weight threshold.
- NAC compromise management includes systemic assessment, pedicle inspection, release of constriction and correction of haematoma/compression before considering graft conversion.
- Secondary reduction includes review of the original operative report and pedicle, with assessment for new pathology.
- UEMS mapping is accurate: pages 30–31 include knowledge and clinical competencies; pages 36–37 explicitly include Wise-pattern and vertical-pattern bilateral reduction, plus advanced asymmetric reduction. UEMS does not prescribe one universal pedicle or resection algorithm.

### Nuances to preserve / consider in a future authorised refinement

1. **Free nipple graft indications:** Janis describes very long nipple-to-IMF distance (≥18 cm) when a small postoperative breast is desired, systemic disease affecting perfusion, previous surgery or chest-wall irradiation, and situations requiring shorter anaesthesia. Pearls additionally lists long NAC transposition, smoking and diabetes as relative considerations. These are not absolute thresholds or automatic indications. Current lesson appropriately avoids a rigid weight cut-off, but its explanation could be more explicit about the clinical risk factors and the need for intraoperative judgement.
2. **Pedicle-specific function:** Janis/Q&A describe the superior pedicle as having poorer lactation potential and greater sensory trade-offs in the cited technique, while inferior and central-mound designs may better preserve these functions. This should remain technique-specific and not be generalised to every modification.
3. **Würinger’s septum:** Pearls/Q&A note that the lateral pedicle may preserve the septum, but the central mound can also preserve it with careful dissection. The lesson says “may preserve,” which is appropriately cautious.
4. **Skin-pattern details:** The Wise pattern is useful for substantial skin excess and relies more on skin-envelope support; vertical approaches depend more on parenchymal shaping and skin recoil. Avoid treating the gram limits or limb lengths in older texts as universal thresholds.
5. **Adolescent timing:** Janis and Pearls discuss stabilisation of breast growth and severe symptom exceptions. Avoid importing fixed age rules or assuming that surgery eliminates future regrowth.
6. **NAC salvage:** Pearls describes release of constricting sutures, operative inspection for kinking/haematoma, consideration of topical nitroglycerin, and graft conversion if salvage fails; Janis/Q&A emphasise systemic status and correction of reversible causes. The lesson captures the core safety sequence. Adjuncts should be presented as case-dependent, not guaranteed rescue measures.
7. **Post-reduction imaging:** Pearls mentions a six-month baseline mammogram. This is a historical board-review recommendation and should not be stated as a universal current rule; follow local screening guidance and the patient’s age, risk and clinical findings. The lesson appropriately says to continue age- and risk-appropriate screening.
8. **Histopathology:** The lesson recommends sending excised tissue according to local policy. This is a sensible practice statement; local specimen handling and pathology protocols govern.
9. **Drain use and evidence:** Q&A/Janis note that routine drains have not been shown to reduce haematoma rates. The final MCQ tests this accurately; it should not imply drains are never indicated.
10. **Liposuction-assisted / ultrasound-assisted techniques:** The lesson correctly distinguishes volume reduction from reliable skin/NAC correction and avoids presenting older energy-device claims as settled contemporary evidence.

## Recommended future editorial items (not applied)

- Consider a concise comparison of the main pedicles with vascular basis, sensory/lactational trade-offs and suitable resection/transposition contexts.
- Consider adding a short investigation pathway for symptomatic or high-risk patients (including age-/risk-appropriate imaging and assessment of suspicious masses), while avoiding indiscriminate routine imaging.
- Consider making the relative factors that may lead to free nipple grafting more explicit, without turning any single measurement, resection weight or comorbidity into an absolute indication.
- Reduce concept duplication between section checkpoints and final MCQs in a separate authorised checkpoint-editing pass.

## Final audit conclusion

The existing lesson is broadly aligned with the inspected Janis chapter, its Q&A Companion and the UEMS 2024 breast-surgery competencies. The major safety principles are present. The review identified areas for optional clarification and checkpoint/MCQ overlap, but **no clinically justified reason to alter the approved teaching prose or answer keys was established during this source audit**. All teaching and assessment content remains unchanged. Independent specialist clinical sign-off is still outstanding.
