# Oncoplastic Techniques — Content and Source Review

**Review date:** 2026-12-05  
**Lesson:** `src/LearningEngine/oncoplasticBreastSurgeryLesson.ts`  
**Status:** Source-inspected and source-mapped; independent specialist clinical validation remains pending.

## Sources inspected

- Jeffrey E. Janis, *Essentials of Plastic Surgery*, 3rd ed. (2022), Chapter 56: Breast Cancer, pp. 768–770. Directly inspected for breast-conserving surgery, oncologic margin priority, oncoplastic principles, volume displacement, mastopexy/mini-flaps, therapeutic mammoplasty and contralateral symmetry.
- Alex P. Jones and Jeffrey E. Janis, *Essentials of Plastic Surgery: Q&A Companion*, 2nd ed. (2023), Chapter 56: Breast Cancer, pp. 513–516. Directly inspected for tumour-to-breast ratio, therapeutic mammoplasty, breast-conservation selection and contraindications, margin clearance and relevant axillary principles.
- Alex P. Jones and Jeffrey E. Janis, *Essentials of Plastic Surgery: Q&A Companion*, 2nd ed. (2023), Chapter 5: Perforator Flaps, pp. 46–51. Supplementary reference inspected for perforator anatomy variability, mapping and technical safety principles.
- *Plastic and Reconstructive Surgery Board Review: Pearls of Wisdom* (2016), Chapter 74: Perforator Flaps, pp. 713–726. Supplementary reference inspected for breast reconstruction perforator options and thoracodorsal artery perforator flap use in selected partial breast defects.
- UEMS, *European Training Requirements for the Specialty of Plastic, Reconstructive, and Aesthetic Surgery*, Version 2/2024, Breast Surgery — Breast Cancer, pp. 31–33. Directly inspected for therapeutic mammoplasty and advanced oncoplastic volume displacement/replacement competencies.

The 2014 *Plastic Surgery Case Review: Oral Board Study Guide* Chapter 25 is a postmastectomy breast reconstruction case, not a dedicated partial-breast oncoplastic case; it was therefore not misrepresented as a primary source for this lesson.

## Structural and routing audit

- 15 teaching sections and 15 independent section-level Knowledge Checks.
- 20 final MCQs, each with five options and a valid correct-answer index.
- No duplicate section IDs, MCQ IDs, MCQ prompts or exact duplicate section checkpoint prompts.
- Confirmed import/rendering in `src/App.tsx`, visible Breast order, `lessonSearchIndex` registration and `sourceCrosswalk` mapping.
- Section-level Reveal Answer checkpoints and final MCQs remain separate.

## Confirmed correction

1. **Tumour-bed clip timing:** MCQ `obs-q9` incorrectly asked why clips should be placed *after* oncoplastic tissue rearrangement. That timing is wrong. The question and answer now specify placement **after tumour excision and before major tissue rearrangement**, so the original tumour bed remains identifiable for radiotherapy planning.
2. **Removed duplicated recall:** The former radiotherapy checkpoint duplicated the tumour-bed clip question and overlapped MCQ `obs-q14`. The checkpoint now tests late radiotherapy-related breast changes. MCQ `obs-q14` now independently tests fibrosis, skin retraction and volume loss.
3. Added direct source mapping for Janis/Q&A perforator flap principles and Pearls Chapter 74; updated the review date and sourceCrosswalk.

## Clinical/source alignment observations

- Oncologic clearance and specimen orientation correctly take priority over aesthetic design.
- Selection appropriately considers tumour-to-breast ratio, breast volume, tumour location, ptosis, multifocality, radiotherapy and patient preference; no universal size ratio or single mammoplasty pattern is imposed.
- Volume displacement and replacement are distinguished correctly. Therapeutic mammoplasty is appropriately described as reduction/mastopexy-based reshaping after tumour excision.
- The lesson's named intercostal perforator options (LICAP, LTAP, AICAP, MICAP) are useful advanced clinical knowledge, but the inspected core Janis/UEMS pages do not enumerate all of these individual named flaps. Pearls supports TAP/TDAP and general breast perforator options, not every named intercostal variant. The lesson therefore retains them as advanced options, with this source-depth limitation explicitly recorded rather than claiming that every name is directly specified by the core curriculum.
- Perforator mapping and avoiding pedicle twisting, kinking or compression are consistent with the inspected perforator references.
- Positive margins appropriately trigger MDT-led consideration of targeted re-excision or completion mastectomy; reconstruction must not prevent oncologic clearance.
- Radiotherapy-related fibrosis, retraction, volume loss and asymmetry are appropriately included. Secondary refinement is not presented as an immediate routine step.
- Previous breast irradiation is treated as a factor that may make repeat whole-breast radiotherapy unsuitable, not as a universal decision without MDT context.

## Decision

The definite tumour-bed clip timing error and redundant recall prompts were corrected in the repository. The remaining teaching structure and answer keys were preserved. This review is source-inspected/source-mapped, not independent specialist sign-off.

**Next topic in visible Study Room order: Autologous Reconstruction.**
