# Breast Cancer — Content and Source Review

**Review date:** 2026-12-05  
**Lesson:** `src/LearningEngine/breastCancerLesson.ts`  
**Status:** Source-inspected and source-mapped; independent specialist clinical validation remains pending.

## Sources inspected

- Jeffrey E. Janis, *Essentials of Plastic Surgery*, 3rd ed. (2022), Chapter 56: Breast Cancer, pp. 763–776. Primary teaching source. Inspected triple assessment, clinical assessment, imaging/biopsy, histology, biomarkers, staging, breast conservation, oncoplastic surgery, mastectomy, axillary management, systemic therapy and key points.
- Alex P. Jones and Jeffrey E. Janis, *Essentials of Plastic Surgery: Q&A Companion*, 2nd ed. (2023), Chapter 56, pp. 508–516. Inspected questions and explanations on risk, triple assessment, imaging, histology, biomarkers, staging, breast conservation, mastectomy, axilla, systemic treatment and reconstruction.
- *Plastic and Reconstructive Surgery Board Review: Pearls of Wisdom* (2016), Chapter 20: Breast Cancer, pp. 157–174; Chapter 21: Skin-Sparing Mastectomy, pp. 175–178; Chapter 22: Nipple-Sparing Mastectomy, pp. 179–180. Inspected diagnostic work-up, invasive/DCIS pathways, breast conservation, mastectomy and NSM selection, axillary surgery, systemic/radiation therapy and reconstructive implications. Older numeric thresholds and categorical contraindications are treated as historical source material, not universal current rules.
- Albert S. Woo et al., *Plastic Surgery Case Review: Oral Board Study Guide* (2014), Chapter 25: Breast Cancer Reconstruction, pp. 109–112. Inspected oral-case framing: oncologic history/stage/procedure, prior and planned chemotherapy/radiotherapy, reconstruction timing/type, donor-site assessment, complications and critical errors.
- UEMS, *European Training Requirements for the Specialty of Plastic, Reconstructive, and Aesthetic Surgery*, Version 2/2024, Breast Cancer syllabus, pp. 31–34 (PDF page labels around pp. 31–34). Inspected required knowledge, clinical skills and technical competencies including screening, histology/DCIS, UICC-TNM, prognostic factors, genetics, primary/neoadjuvant/adjuvant therapy, breast conservation/mastectomy, axillary surgery, MDT, triple assessment, therapeutic mammoplasty and volume displacement/replacement.

## Structural and routing audit

- 18 teaching sections with 18 independent section-level Knowledge Checks.
- 20 final MCQs retained; every MCQ has five options and a valid correct-answer index.
- No duplicate section IDs, final MCQ IDs or exact duplicate checkpoint prompts.
- Confirmed lesson import/render route in `src/App.tsx`, registration in `src/data/lessonSearchIndex.ts`, visible Breast order and sourceCrosswalk entry.
- The section-level Reveal Answer checkpoints and final MCQ bank remain separate; neither was removed or merged.

## Findings and changes

1. **Corrected a definite wording defect** in the staging section: the sentence fragment “reproduces an older staging table” now explicitly identifies the textbook as the subject (“The textbook reproduces…”). The clinical instruction to use the current UICC/AJCC edition and local protocol was retained.
2. **Completed missing source attribution** in the lesson metadata and sourceCrosswalk for Pearls of Wisdom Chapters 20–22 and the 2014 Oral Board Study Guide Chapter 25. The latter is a directly relevant reconstruction case and was therefore added rather than marked absent.
3. Updated the lesson review date to 2026-12-05.

## Clinical/source alignment observations

- Triple assessment is correctly defined as clinical examination, imaging and pathological evaluation; history is essential but not a separate fourth component, and MDT is not one of the three.
- Core biopsy, radiology–pathology–clinical concordance, receptor testing, distinction between DCIS and invasive disease, and anatomic versus prognostic staging are appropriately represented.
- The axillary section correctly avoids the outdated blanket rule that every positive sentinel node requires completion ALND. The answer remains criteria- and MDT-dependent.
- Breast-conserving surgery is correctly paired with radiotherapy in most pathways; the lesson avoids presenting reconstruction or radiotherapy sequencing as a universal one-size-fits-all rule.
- NSM/SSM selection and reconstruction complications are represented at principle level. Pearls contains older absolute/relative contraindication lists and numeric complication estimates; these should not be copied as current universal thresholds.
- The UEMS syllabus explicitly includes screening programme delivery/limitations, male breast cancer, genetics and risk models, pregnancy-associated disease, primary medical therapy, palliative options and surgical complications. The current lesson touches several of these but does not teach every sub-competency in depth. These are recorded as possible future expansion points, not mislabelled as source errors.
- The 2014 Case Review chapter is primarily a reconstruction case, not a comprehensive modern breast oncology guideline; it is used for oral case structure and reconstruction planning only.

## Decision

No definite clinical error requiring a change to the teaching algorithm, checkpoints or answer keys was established during this source comparison. The confirmed wording defect was corrected, and source mapping was completed. Do not interpret this review as independent specialist sign-off or as a substitute for current local breast MDT guidelines.

**Next topic in visible Study Room order: Oncoplastic Techniques.**
