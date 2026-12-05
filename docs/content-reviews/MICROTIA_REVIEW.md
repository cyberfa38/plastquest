# Microtia — Source and Study Room Audit

**Date:** 2026-12-05  
**Lesson:** `src/LearningEngine/microtiaLesson.ts`  
**Topic key:** `Microtia`  
**Review status:** Source-inspected / source-mapped; independent specialist clinical validation pending.

## Sources inspected

1. **Jeffrey E. Janis, _Essentials of Plastic Surgery_, 3rd ed. (2022), Chapter 32: Microtia, pp. 400–414.** Inspected for embryology, classification, syndromic associations, hearing assessment, timing, autologous cartilage, porous polyethylene, prostheses, soft-tissue cover and complications.
2. **_Essentials of Plastic Surgery: Q&A Companion_ (2023), Chapter 32: Microtia, approximately pp. 289–292.** Inspected for clinical assessment, hearing, reconstruction timing, framework options, complications and multidisciplinary planning.
3. **_Plastic and Reconstructive Surgery Board Review: Pearls of Wisdom_, Chapter 66: Congenital Ear Deformities, pp. 635–642.** Inspected for microtia classification, syndromic assessment, reconstruction timing, Brent/Nagata approaches, rib harvest and hearing rehabilitation.
4. **_Plastic and Reconstructive Surgery Board Review: Pearls of Wisdom_, Chapter 77: Ear Reconstruction, pp. 743–750.** Inspected for framework reconstruction, temporoparietal fascia coverage, alloplastic frameworks, prostheses and complications.
5. **_Plastic and Reconstructive Surgery Board Review: Pearls of Wisdom_, Chapter 93: High-Yield Topics, pp. 881–883.** Inspected for high-yield microtia timing and auricular deformity points.
6. **_Plastic Surgery Case Review: Oral Board Study Guide_ (2014), Chapter 14: Microtia, pp. 59–63.** Inspected for Brent/Nagata techniques, timing, hearing rehabilitation, canal surgery and alloplastic options.
7. **UEMS 2024 ETR, Ear Anomalies and Ear Reconstruction, printed pp. 75–77.** Inspected for assessment, autologous versus prosthetic reconstruction, tissue expansion, local/regional cover, framework carving and multidisciplinary sequencing.

## Existing lesson and integration inventory

- 13 teaching sections in the existing order.
- **13 independent section-level Knowledge Check checkpoints added**, one per section, each with question, expected answer and explanation.
- 15 final MCQs retained with unique IDs (`mic-q01`–`mic-q15`), five options each and valid correct indices.
- Added Pearls of Wisdom Chapters 66, 77 and 93 and Case Review 2014 Chapter 14 to internal source metadata.
- Reworded two final MCQ prompts (`mic-q12`, `mic-q13`) to remove learner-facing UEMS attribution. Their clinical targets, options, correct indices and explanations were preserved.
- Confirmed direct App rendering through `LessonRenderer` for the visible “Microtia” topic.
- Confirmed the matching `lessonSearchIndex.ts` entry and Head & Neck topic entry in `sourceCrosswalk.ts`.
- No learner-facing source-name or curriculum-level attribution remains in the final MCQ prompts.

## Source-alignment findings

### Broadly aligned

The lesson is broadly aligned with Janis, Q&A Companion, Pearls, Case Review and UEMS on:
- first/second pharyngeal arch contribution and external ear development;
- microtia spectrum, anotia and classification systems;
- craniofacial microsomia, OAVS, Treacher Collins and branchio-oto-renal associations;
- detailed ear/remnant/skin-envelope assessment;
- audiology, temporal bone imaging for selected canal surgery and hearing rehabilitation;
- autologous costal cartilage, Brent/Nagata approaches and framework carving;
- porous polyethylene with vascularised temporoparietal fascia cover;
- osseointegrated prosthetic ear options;
- local/regional soft-tissue coverage and complications;
- multidisciplinary planning with otology, audiology, genetics and the family.

### Coverage gaps or source nuances

1. **Jahrsdoerfer score is not explicit.** The lesson describes temporal bone CT and canal reconstruction planning but does not name the Jahrsdoerfer score or list its major components. This is a useful board-level addition for selecting candidates for external auditory canal reconstruction.
2. **Reconstruction timing differs between lessons and sources.** The Microtia lesson states autologous reconstruction is often around 6–10 years; the separate Ear Reconstruction lesson states around 10–12 years. Case Review describes Brent beginning around 6 years and Nagata not before 10; Pearls Chapter 66 favours 9–10 years or later, while its high-yield chapter also cites 6–7 years. These are technique- and cartilage-dependent protocols, not a single universal age. The cross-lesson inconsistency is recorded for later harmonisation.
3. **Hearing and canal surgery sequencing:** the lesson correctly says hearing rehabilitation should not be delayed. It does not fully describe the sequencing of BAHA/osseointegrated hearing devices, canal reconstruction and auricular framework coverage, which requires coordinated otology/plastic surgery planning.
4. **Canal reconstruction selection:** temporal bone CT is appropriately reserved for surgical planning, but the lesson does not explain the main anatomic selection criteria or scoring system for canal reconstruction.
5. **Alloplastic framework coverage:** the lesson correctly requires robust vascularised coverage. Pearls and Case Review emphasise that inadequate soft-tissue cover, trauma or infection can lead to exposure and extrusion; this risk should remain prominent during consent.
6. **Donor-site counselling:** the lesson lists chest wall deformity and pleural injury. The sources also emphasise pain, scar, contour irregularity and the importance of preserving adequate rib cartilage and chest wall support.

These are source-comparison observations, not automatic requests to rewrite teaching prose. Any expansion should remain source-grounded and undergo specialist clinical review.

## Knowledge Check quality findings

- **Section checkpoints:** 13/13 present after this audit.
- **Final MCQs:** 15/15 preserved, unique IDs, five options each and valid correct indices.
- New checkpoints test complementary concepts: arch contributions, external-ear/hearing dissociation, limitations of classification alone, syndromic screening, local skin-envelope assessment, role of temporal bone CT, technique-dependent timing, Brent versus Nagata staging, porous-polyethylene trade-offs, prosthetic indications, temporoparietal fascia and frontal-branch risk, rib donor morbidity and hearing-first planning in bilateral disease.
- No final MCQ answer key or explanation was changed.

## What was not changed

- No existing clinical teaching prose was rewritten.
- No final MCQ answer key or explanation was changed.
- No topic key, route, Study Room order or renderer behaviour was changed.
- The only learner-facing additions were the requested independent section-level checkpoints and two prompt rewordings to remove source attribution.
- No independent specialist clinical approval is claimed.

## Audit outcome

- Source inspection: complete for the relevant available material.
- Lesson source metadata: Janis, Q&A Companion, Pearls, Case Review and UEMS recorded.
- Section checkpoint coverage: 13/13.
- Final MCQ inventory: 15/15 preserved.
- App direct route, LessonRenderer integration, search-index and source-crosswalk topic entry: verified.
- Independent specialist clinical validation: pending.
- Build: GitHub Actions run triggered by source metadata/checkpoint update; final status to be appended after completion.


## Build verification

- GitHub Actions **Build check #2410** completed successfully after the source-metadata/checkpoint update.
