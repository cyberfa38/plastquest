# Augmentation-Mastopexy — Source and Quality Review

**Date:** 2026-12-05  
**Lesson:** `src/LearningEngine/augmentationMastopexyLesson.ts`  
**Status:** Source-inspected and source-mapped. Independent specialist clinical validation remains pending.

## Sources inspected

1. **Janis, Essentials of Plastic Surgery, 3rd ed. (2022), Chapter 53: Augmentation-Mastopexy, pp. 728–734.** Primary source inspected for indications and alternatives, ptosis/pseudoptosis, single-stage versus staged selection, tissue-based triad, incision selection, implant/pocket planning, intraoperative sequence, postoperative care, outcomes and complications.
2. **Jones & Janis, Essentials of Plastic Surgery: Q&A Companion, 2nd ed. (2023), Chapter 53, pp. 487–492.** Case-based source inspected for Regnault grading, procedure selection, tissue-based measurements, single-stage candidacy, skin-pattern selection, implant-first sequencing, staged sequencing and revision counselling.
3. **Plastic and Reconstructive Surgery Board Review: Pearls of Wisdom (2016), Chapter 18: Breast Augmentation, pp. 143–150.** Supplementary board-review material inspected for the association of ptosis/simultaneous mastopexy with reoperation, tuberous-breast double-bubble risk and the effect of larger prostheses on vascularity and soft-tissue attenuation. Historical/device-specific numeric claims are not adopted as universal contemporary rules.
4. **Plastic Surgery Case Review: Oral Board Study Guide (2014), Chapter 28: Mastopexy/Augmentation, pp. 119–122.** Directly inspected for indications, single/staged options, assessment and measurements, implant-first skin tailoring, conservative superficial undermining, maintaining an NAC pedicle, complications and critical errors. Historical screening and FDA age thresholds are not treated as current universal rules.
5. **UEMS European Training Requirements for PRAS, Version 2/2024, Breast Surgery, pp. 30–31 and 36–37.** Maps breast aesthetic assessment, diagnostic synthesis, surgical planning, consent and the advanced technical competency to perform synchronous mastopexy and breast augmentation in several patterns. UEMS does not prescribe a specific one-stage/two-stage algorithm.

## Existing lesson structure and integrity

- 15 teaching sections.
- 15 independent section-level Knowledge Check checkpoints, one per teaching section.
- 20 final single-best-answer MCQs (am-q1–am-q20), each with five options and a valid correct-answer index.
- No duplicate final question IDs or exact duplicate checkpoint prompts found.
- Confirmed direct App import/rendering, Breast topic order and lessonSearchIndex registration.
- Section checkpoints remain separate from the final MCQ bank.
- No teaching prose, checkpoint prompts/answers, final MCQs, options, correct indices or explanations were changed in this audit. Only source metadata and sourceCrosswalk mapping were updated.

## Content alignment confirmed

- Clear distinction between augmentation alone, mastopexy alone and combined surgery.
- Regnault classification and pseudoptosis/glandular descent.
- Patient goals, focused breast history, upright examination, asymmetry, skin quality and prior operations.
- Tissue-based triad: anterior skin stretch, nipple-to-IMF stretch and vertical excess; breast base diameter and soft-tissue thickness also considered.
- Individualised single-stage versus staged selection, including the possibility of mastopexy-first or augmentation-first staging according to the primary goal.
- Periareolar, vertical and Wise-pattern selection based on the distribution of skin excess.
- Implant dimensions, pocket planning, closure tension and NAC perfusion.
- Implant-first reassessment and tailor-tacking before final skin excision in the described single-stage sequence.
- Consent, revision possibility, wound problems, T-junction breakdown, haematoma, infection, NAC compromise, recurrent ptosis, bottoming out, implant malposition and asymmetry.
- Tuberous breast is distinguished from simple ptosis and volume deficiency.

## Findings and recommendations — no teaching changes made

1. **Thresholds must remain planning guides, not rigid rules.** The lesson appropriately labels skin stretch around 4 cm, stretched N-IMF around 10 cm and vertical excess around 6 cm as approximate guides. Keep these tied to the Lee et al tissue-based triad and clinical context; do not present them as universal validated cut-offs.
2. **Staging order is correctly conditional.** Janis/Q&A describe mastopexy-first when ptosis/shape is the main priority and augmentation-first when projection/upper-pole fullness is the priority. Case Review 2014 more generally states mastopexy is usually first in staged cases. Preserve this as a decision based on the dominant goal, not a single mandatory sequence.
3. **Single-stage selection and risk counselling:** the lesson appropriately avoids claiming one-stage surgery is always safer or more cost-effective. Reported revision rates vary across series and selection algorithms; the current lesson correctly avoids giving one number as an individual prediction.
4. **NAC perfusion protection:** the lesson includes pedicle preservation, haemostasis, limited closure tension and urgent assessment of a dusky NAC. Case Review 2014 explicitly advises maintaining a pedicle and conservative superficial undermining. Consider adding an explicit preoperative review of previous scars/operations and the planned pedicle if a later clinical-content refinement is authorised.
5. **Tuberous breast:** the lesson correctly distinguishes constriction/lower-pole skin deficiency from routine ptosis. Pearls supports the association with double-bubble risk; avoid copying its older technique/device recommendations as universal current practice.
6. **Implant size and tissue stress:** Pearls flags larger prostheses as a potential vascular/soft-tissue stressor, but its specific volume threshold is older and should not be used as a universal cut-off. The current lesson appropriately uses tissue-based sizing and closure/perfusion considerations.
7. **Historical rules:** the 2014 Case Review includes older age-based mammography and FDA implant-age thresholds. The current lesson correctly uses age-/risk-appropriate local screening guidance rather than repeating these as universal rules.
8. **UEMS mapping:** pages 30–31 cover assessment, analysis, planning and consent; page 37 explicitly includes advanced competency for synchronous mastopexy and augmentation in several patterns. The mapping was expanded to include both.

## Metadata and registration updates

- Added Pearls of Wisdom Chapter 18 (pp. 143–150) as supplementary source mapping.
- Added Oral Board Study Guide 2014 Chapter 28 (pp. 119–122) as case-based source mapping.
- Expanded UEMS mapping from pp. 30–31 to pp. 30–31 and 36–37.
- Updated lesson review date to 2026-12-05.
- Expanded the allowed source identifier union in sourceCrosswalk.ts to include the two already-used source categories pearls-2016 and case-review-2014, resolving the TypeScript build failure discovered during the preceding Mastopexy audit.

## Verification limits

This review establishes source inspection, source attribution and structural integrity; it does not constitute independent specialist sign-off of every clinical statement. GitHub Actions build success verifies software/build integrity only, not clinical correctness.
