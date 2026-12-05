# Implant-Based Breast Reconstruction — Content and Source Review

**Review date:** 2026-12-05  
**Lesson:** `src/LearningEngine/implantBasedBreastReconstructionLesson.ts`  
**Status:** Source-inspected and source-mapped; independent specialist clinical validation remains pending.

## Sources inspected

- Jeffrey E. Janis, *Essentials of Plastic Surgery*, 3rd ed. (2022), Chapter 58, pp. 794–804.
- Alex P. Jones and Jeffrey E. Janis, *Essentials of Plastic Surgery: Q&A Companion*, 2nd ed. (2023), Chapter 58, pp. 527–533.
- *Plastic and Reconstructive Surgery Board Review: Pearls of Wisdom* (2016), Chapter 23: Expander–Implant and Nipple–Areolar Reconstruction, pp. 181–194.
- UEMS, *European Training Requirements for PRAS*, Version 2/2024, Breast Reconstruction — Implant Based Techniques, pp. 37–38.
- Supplemental current safety references: FDA BIA-ALCL Q&A; ASPS BIA-SCC statement; ISAPS Patient Safety Statement; pathology best-practice guideline for BIA-ALCL. These supplement, and do not replace, the core Janis/UEMS curriculum.

## Structural and interaction audit

- 17 teaching sections and 17 independent section-level Knowledge Checks.
- 20 final MCQs, each with five options, valid answer index and explanation.
- Correct-answer positions evenly distributed: four questions at each of positions 1–5.
- Reworked section checkpoints that duplicated final MCQ recall; preserved learner-controlled Reveal Answer behaviour.
- Confirmed lesson import and Study Room routing in `src/App.tsx`, visible Breast topic order and Source Crosswalk registration.

## Corrections and improvements

1. **Checkpoint/MCQ duplication:** Reworked overlapping checkpoint recall on implant longevity, flap viability, expander overfill, DTI selection, animation deformity, ADM, prepectoral selection, radiotherapy, seroma, exposure, capsular contracture and late malignancy.
2. **Predictable answer position:** The original bank placed 17/20 correct answers in option 2. Options redistributed evenly without changing tested facts, answer text or explanations.
3. **UEMS technical coverage:** Added operative safety: device confirmation, antibiotic/drain planning, glove changes, safe operating-table use, pressure-area protection and prevention of positioning-related nerve injury.
4. **Late seroma and malignancy work-up:** Expanded BIA-ALCL/BIA-SCC content. Delayed swelling/seroma or capsular mass requires ultrasound-first assessment, ultrasound-guided aspiration and/or biopsy, explicit pathology communication, cytology/cell block and specialist-directed immunohistochemistry. Do not proceed with routine implant surgery before appropriate work-up if malignancy is suspected.
5. **Source metadata:** Added Pearls of Wisdom Chapter 23 to lesson and Source Crosswalk. UEMS mapping now includes basic operative safety and technical skill levels.

## Clinical/source alignment observations

- Implant selection considers breast footprint, base diameter, projection, volume, chest wall and soft-tissue cover rather than volume alone.
- Mastectomy flap assessment includes thickness, dermal exposure, colour, capillary refill and changes after sizer/expander placement; ICG is an adjunct when uncertain.
- Tissue expansion timing and fill volumes remain individualised; patient comfort and skin perfusion guide expansion. Excessive initial fill can compromise flap perfusion.
- DTI requires a robust, well-perfused envelope; two-stage reconstruction allows more control when suitability for immediate permanent implant is uncertain.
- Subpectoral, dual-plane and prepectoral options are distinguished. Prepectoral caution factors include poor flap quality, smoking, prior radiation, severe obesity, poorly controlled diabetes, skin/muscle tumour involvement and immunocompromise.
- ADM supports and defines the pocket but does not replace vascularised cover or eliminate infection/radiation risk. Expander wraps need laxity; permanent implant wraps should fit the device.
- Radiotherapy primarily damages surrounding soft tissue and increases complications; the reviewed Q&A source distinguishes this from implant rupture.
- A late seroma or mass requires investigation for infection, rupture and rare implant-associated malignancies, including BIA-ALCL and BIA-SCC. Detailed pathology work-up is supplemented by current specialty safety guidance because core Janis/UEMS pages do not provide a full diagnostic protocol.
- Infection, exposure, capsular contracture, surveillance and long-term revision counselling remain included.

## Decision

The audit found educational issues (duplicate checkpoint recall, answer-position bias and incomplete UEMS technical safety coverage) and a clinically important opportunity to make the delayed-seroma pathway more explicit. Original teaching content is preserved where sound; targeted additions and question redesigns were made. This review is source-inspected/source-mapped, not independent specialist sign-off.

**Next Study Room topic in visible App order: Secondary Breast Reconstruction.**
