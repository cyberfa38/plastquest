# Basic Oral Surgery — Source and Study Room Audit

**Date:** 2026-12-05  
**Lesson:** `src/LearningEngine/basicOralSurgeryLesson.ts`  
**Topic key:** `Basic oral surgery`  
**Review status:** Source-inspected / source-mapped; independent specialist clinical validation pending.

## Sources inspected

1. **Jeffrey E. Janis, _Essentials of Plastic Surgery_, 3rd ed. (2022), Chapter 37: Basic Oral Surgery, pp. 486–504.** Inspected for oral anatomy, cranial nerve foramina, dentition, occlusion, cephalometry, orthognathic surgery, nerve blocks, odontogenic infection, cysts, TMJ, osteonecrosis and maxillomandibular fixation.
2. **_Essentials of Plastic Surgery: Q&A Companion_ (2023), Chapter 37: Basic Oral Surgery, pp. 332–343.** Inspected for dental and oral anatomy, clinical assessment, infection management, odontogenic lesions, TMJ and perioperative oral surgery principles.
3. **UEMS 2024 ETR, Cleft Lip and Palate — dentoalveolar/dental-health competencies, printed p. 58 (adjacent); Head and Neck Surgery — oral cavity assessment and non-skin-related neoplasia, printed pp. 102–103 (adjacent).** Inspected for overlap only. No dedicated Basic Oral Surgery module was identified.
4. **_Plastic and Reconstructive Surgery Board Review: Pearls of Wisdom_ and _Plastic Surgery Case Review: Oral Board Study Guide_ (2014).** Searches did not identify a directly relevant basic oral surgery chapter/case. No direct source mapping was added.

## Existing lesson and integration inventory

- 14 teaching sections in the existing order.
- **14 independent section-level Knowledge Check checkpoints added**, one per section, each with question, expected answer and explanation.
- 15 final MCQs retained with unique IDs (`bos-q01`–`bos-q15`), five options each and valid correct indices.
- Refined UEMS source metadata to distinguish adjacent dentoalveolar/oral cavity competencies from a dedicated Basic Oral Surgery curriculum.
- Confirmed direct App rendering through `LessonRenderer` for the visible “Basic oral surgery” topic.
- Confirmed the matching `lessonSearchIndex.ts` entry and Head & Neck topic entry in `sourceCrosswalk.ts`.
- This is a direct App lesson, not a pilot-catalog lesson. No pilot wrapper was expected or required.
- No learner-facing source-name or curriculum-level attribution was found in the final MCQ prompts.

## Source-alignment findings

### Broadly aligned

The lesson is broadly aligned with Janis, Q&A Companion and adjacent UEMS competencies on:
- oral cavity, viscerocranium, masticatory muscles and floor-of-mouth anatomy;
- V1/V2/V3 foramina, facial nerve exit, lingual nerve and chorda tympani;
- dentition, tooth anatomy, Universal and FDI numbering;
- Angle occlusion, overjet/overbite and dental terminology;
- cephalometric landmarks and integrated dentofacial assessment;
- Le Fort I, bilateral sagittal split osteotomy and genioplasty principles;
- infraorbital, inferior alveolar, lingual, long buccal and palatal nerve blocks;
- odontogenic infection spread through sublingual/submandibular spaces and airway red flags;
- source control and drainage of odontogenic abscesses;
- radicular/dentigerous cysts, odontogenic keratocysts and ameloblastoma;
- TMJ anatomy, clinical assessment, MRI and conservative treatment;
- osteoradionecrosis, MRONJ and dental prevention;
- maxillomandibular fixation, emergency release and discharge counselling.

### Coverage gaps or source nuances

1. **European tooth notation:** the lesson explains Universal numbering and includes FDI notation in teaching text. The new checkpoint explicitly tests FDI's two-digit quadrant/tooth structure, which is especially relevant in European practice.
2. **Class II Division I MCQ wording:** `bos-q06` describes increased overjet with a Class II molar relationship but says upper incisors are normally angulated. Division I is classically associated with proclined upper incisors, whereas Division II is associated with retroclined upper incisors and increased overbite. The current answer key is retained, but the “normally angulated” wording is ambiguous and should be reviewed before clinical approval.
3. **Cephalometric angles:** the lesson lists important landmarks but does not teach the SNA, SNB, ANB and Wits measurements or their interpretation. This is a useful dentofacial assessment gap.
4. **Deep-space infection terminology:** the lesson describes floor-of-mouth elevation, drooling, secretion intolerance and airway risk but does not explicitly name Ludwig's angina. The clinical pattern is present; naming the syndrome may improve recall.
5. **Odontogenic infection admission criteria:** the lesson gives airway and severity red flags. It could make admission criteria for immunosuppression, diabetes, deep-space spread, rapid progression and failed outpatient therapy more explicit.
6. **MRONJ staging:** the lesson defines MRONJ and ORN but does not include a staging system such as Notani or a detailed stage-based treatment pathway.
7. **ORN/MRONJ prevention:** dental assessment before radiotherapy or high-risk antiresorptive therapy is included. The sources support preserving this as a key prevention point and distinguishing recurrence from osteonecrosis.
8. **Cephalometric planning:** measurements should never replace clinical examination, occlusion, dental models/scans and patient goals; the lesson correctly states this principle.

These are source-comparison observations, not automatic requests to rewrite teaching prose. Any expansion or MCQ correction should remain source-grounded and undergo specialist clinical review.

## Knowledge Check quality findings

- **Section checkpoints:** 14/14 present after this audit.
- **Final MCQs:** 15/15 preserved, unique IDs, five options each and valid correct indices.
- New checkpoints test complementary concepts: retromolar/floor-of-mouth examination, lingual nerve and chorda tympani, facial-ophthalmic venous connections, FDI notation, Class II Division II, integrated cephalometry, orthodontic decompensation, buccal/lingual gingival blocks, mylohyoid-dependent infection spread, culture and antimicrobial selection, radicular cyst/tooth vitality, conservative TMJ care, MRONJ versus ORN and MMF emergency/discharge planning.
- No final MCQ, answer key or explanation was changed.

## What was not changed

- No existing clinical teaching prose was rewritten.
- No existing final MCQ, answer key or explanation was changed.
- No topic key, route, Study Room order or renderer behaviour was changed.
- The only learner-facing additions were the requested independent section-level checkpoints.
- No independent specialist clinical approval is claimed.

## Audit outcome

- Source inspection: complete for the relevant available material.
- Lesson source metadata: Janis, Q&A Companion and adjacent UEMS competencies recorded; no direct Pearls or Case Review mapping identified.
- Section checkpoint coverage: 14/14.
- Final MCQ inventory: 15/15 preserved.
- App direct route, LessonRenderer integration, search-index and source-crosswalk topic entry: verified.
- Independent specialist clinical validation: pending.
- Build: GitHub Actions run triggered by source metadata/checkpoint update; final status to be appended after completion.


## Build verification

- GitHub Actions **Build check #2420** completed successfully after the source-metadata/checkpoint update.

## PR #9 implementation update — 2026-12-12

- Corrected the bos-q06 stem to specify proclined upper incisors with increased overjet for Class II Division I. The question ID, options, answer key and explanation remain unchanged.
- Review status remains source-inspected/source-mapped; independent specialist clinical validation is pending.
