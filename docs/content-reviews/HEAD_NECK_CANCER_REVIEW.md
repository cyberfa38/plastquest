# Principles of Head and Neck Cancer: Staging and Management — Source and Study Room Audit

**Date:** 2026-12-05  
**Lesson:** `src/LearningEngine/headNeckCancerLesson.ts`  
**Topic key:** `Principles of head and neck cancer: staging and management`  
**Review status:** Source-inspected / source-mapped; independent specialist clinical validation pending.

## Sources inspected

1. **Jeffrey E. Janis, _Essentials of Plastic Surgery_, 3rd ed. (2022), Chapter 38: Head and Neck Cancer, pp. 505–516.** Inspected for risk factors, clinical presentation, examination, biopsy and imaging, nodal assessment, neck dissection, adjuvant therapy, salivary gland tumours and reconstruction planning.
2. **_Essentials of Plastic Surgery: Q&A Companion_ (2023), Chapter 38: Head and Neck Cancer, pp. 344–353.** Inspected for diagnostic work-up, neck levels, neck dissection types, clinically N0 neck management, salivary gland tumours and MDT decision-making.
3. **_Plastic and Reconstructive Surgery Board Review: Pearls of Wisdom_, Chapter 50: Head and Neck Cancer, pp. 483–490.** Inspected for tumour risk factors, staging, clinical evaluation, imaging, neck dissection and adjuvant treatment.
4. **_Plastic and Reconstructive Surgery Board Review: Pearls of Wisdom_, Chapter 51: Salivary Gland Tumors, pp. 491–508.** Inspected for parotid/submandibular tumour work-up, malignant features, biopsy, facial nerve considerations and management.
5. **UEMS 2024 ETR, Non-skin-related Neoplasia of the Head and Neck, printed pp. 102–103.** Inspected for oncologic assessment, staging, treatment planning, multidisciplinary coordination and reconstruction.
6. **AJCC Version 9 Current Staging System, 2026 update (American College of Surgeons/AJCC) and CAP 2025–2026 statements.** Inspected to check whether the lesson's blanket AJCC 8th-edition statement remains current for every head and neck subsite.
7. **_Plastic Surgery Case Review: Oral Board Study Guide_ (2014).** Searches did not identify a directly relevant general head and neck cancer staging/management case. No Case Review mapping was added.

## Existing lesson and integration inventory

- 14 teaching sections in the existing order.
- **14 section-level Knowledge Check checkpoints added**, one per section, each with question, expected answer and explanation. The questions were designed to complement rather than repeat the final MCQ bank.
- 20 final MCQs retained with unique IDs (`hnc-q01`–`hnc-q20`), five options each and valid correct indices.
- Added Pearls of Wisdom Chapters 50 and 51 to internal source metadata.
- Added the official AJCC Version 9 current-staging reference to internal source metadata for currentness verification.
- Confirmed direct App rendering through `LessonRenderer` for the visible “Principles of head and neck cancer: staging and management” topic.
- Confirmed the matching `lessonSearchIndex.ts` entry and the Head & Neck topic entry in `sourceCrosswalk.ts`.
- This is a direct App lesson, not a pilot-catalog lesson. No pilot wrapper was expected or required.
- No learner-facing source-name or curriculum-level attribution was added to the teaching text or MCQ prompts.

## Critical current-staging finding

The lesson's existing blanket statement that head and neck cancer staging uses **AJCC 8th edition (2017)** is no longer correct for every subsite as of December 2026.

- **Nasopharynx:** AJCC Version 9 is current from 2025.
- **HPV-associated (p16-positive) oropharynx:** AJCC Version 9 is effective from January 1, 2026.
- **Major salivary glands:** AJCC Version 9 is effective from January 1, 2026.
- Other head and neck subsites remain on AJCC 8 until their site-specific Version 9 protocol replaces it.

The American College of Surgeons/AJCC current-staging table lists the relevant sites and years. The CAP/AJCC joint statement confirms the January 1, 2026 implementation for salivary gland and HPV-associated oropharyngeal carcinomas. <https://www.facs.org/quality-programs/cancer-programs/american-joint-committee-on-cancer/version-9/> <https://www.cap.org/news/cap-statement-on-salivary-gland-and-hpv-associated-oropharyngeal-carcinomas/>

**No existing teaching text or MCQ staging key was changed.** The AJCC 8 wording and site-specific tables need an approved content update before the lesson can be considered current for 2027 exam preparation.

## Source-alignment findings

### Broadly aligned

The lesson is broadly aligned with Janis, Q&A Companion, Pearls and UEMS on:
- risk factors and the synergistic effect of tobacco and alcohol;
- site-specific symptoms, referred otalgia and red-flag neck masses;
- complete mucosal examination, cranial nerve assessment and neck examination;
- FNA as the initial tissue investigation for a suspicious cervical node;
- CT/MRI/PET-CT selection according to the clinical question;
- occult primary work-up and panendoscopy;
- cervical nodal levels and the structures at risk during neck dissection;
- radical, modified radical and selective neck dissection principles;
- clinically N0 neck decision-making;
- pathological risk features that guide adjuvant radiotherapy/chemoradiotherapy;
- salivary gland tumour assessment and malignant features;
- reconstruction planning and MDT coordination;
- chyle leak recognition and functional rehabilitation.

### Coverage gaps or source nuances

1. **AJCC Version 9 update:** the blanket AJCC 8 statement is outdated for nasopharynx, HPV-associated oropharynx and major salivary glands. The lesson needs site- and diagnosis-year-specific staging references.
2. **Vermilion versus cutaneous lip:** the new checkpoint explicitly distinguishes vermilion lip (oral cavity mucosal primary) from cutaneous lip skin (cutaneous head and neck carcinoma staging). Do not describe the vermilion as skin.
3. **Parapharyngeal space mass:** the lesson could state more clearly that imaging should precede biopsy when a vascular lesion is possible, to avoid blind biopsy and haemorrhage.
4. **Unknown primary:** panendoscopy and directed mucosal sampling should be integrated with imaging and nodal histology; avoid random biopsies without a protocol.
5. **Neck levels VI and VII:** the new checkpoint tests central-compartment versus upper-mediastinal level definitions, which are not otherwise strongly represented in the final MCQs.
6. **Functional planning:** early swallow, speech and nutrition assessment should remain part of the cancer pathway, not only postoperative care.
7. **Case Review scope:** no directly relevant general staging/management case was identified in the 2014 Case Review; the direct sources are Janis, Q&A Companion, Pearls and UEMS.

These are source-comparison observations, not automatic requests to rewrite teaching prose. Any clinical expansion should remain source-grounded and undergo specialist clinical review.

## Knowledge Check quality findings

- **Section checkpoints:** 14/14 present after this audit.
- **Final MCQs:** 20/20 preserved, unique IDs, five options each and valid correct indices.
- New checkpoints test distinct concepts not directly asked by the final MCQ bank: overall treatment goals, p16 staging significance, referred otalgia, baseline neck-mass documentation, panendoscopy, vermilion-versus-cutaneous lip staging, levels VI/VII, elective cN0 risk factors, extended radical neck dissection, site-specific treatment choice, parapharyngeal mass imaging before biopsy, pre-resection reconstruction planning, early swallow/nutrition assessment and MDT case preparation.
- No final MCQ, answer key or explanation was changed.

## What was not changed

- No existing clinical teaching prose was rewritten.
- No existing final MCQ, answer key or explanation was changed.
- No topic key, route, Study Room order or renderer behaviour was changed.
- The only learner-facing addition was the requested independent section-level checkpoint set.
- No independent specialist clinical approval is claimed.

## Audit outcome

- Source inspection: complete for the relevant available material.
- Lesson source metadata: Janis, Q&A Companion, Pearls, UEMS and AJCC Version 9 currentness reference recorded; no direct Case Review mapping identified.
- Section checkpoint coverage: 14/14.
- Final MCQ inventory: 20/20 preserved.
- App direct route, LessonRenderer integration, search-index and source-crosswalk topic entry: verified.
- AJCC staging update: critical content issue reported; teaching text not changed pending approval.
- Independent specialist clinical validation: pending.
- Build: GitHub Actions run triggered by source metadata/checkpoint update; final status to be appended after completion.


## Build verification

- GitHub Actions **Build check #2377** completed successfully after the source-metadata/checkpoint update.
