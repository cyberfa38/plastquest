# Breast Anatomy and Embryology — Source and Study Room Audit

**Date:** 2026-12-05  
**Lesson:** `src/LearningEngine/breastAnatomyEmbryologyLesson.ts`  
**Topic key:** `Breast anatomy and embryology`  
**Review status:** Source-inspected / source-mapped; independent specialist clinical validation pending.

## Sources inspected

1. **Jeffrey E. Janis, _Essentials of Plastic Surgery_, 3rd ed. (2022), Chapter 49: Breast Anatomy and Embryology, pp. 667–677.** Inspected for embryology, adult surface anatomy, parenchyma, ducts/lobules, fascia, arterial/venous supply, sensory innervation, lymphatics, endocrine physiology, lactation, involution and surgical applications.
2. **_Essentials of Plastic Surgery: Q&A Companion_ (2023), Chapter 49: Breast Anatomy and Embryology, pp. 447–455.** Inspected for breast embryology, anatomy, vascular and neural supply, lymphatic drainage, axillary levels, endocrine physiology and congenital variants.
3. **_Plastic and Reconstructive Surgery Board Review: Pearls of Wisdom_, Chapter 17: Breast Anatomy/Embryology, pp. 135–142.** Inspected for milk-line development, accessory breast tissue, lobes/lobules/acini, vascular supply, intercostobrachial nerve, axillary node levels, NAC innervation, lymphatic pathways, hormones and Poland syndrome.
4. **UEMS 2024 ETR, Breast Surgery — Basic Sciences and Breast Assessment, printed p. 30.** Inspected for topographical/segmental anatomy, vascular/lymphatic supply, embryology, endocrine effects and surgical planning.
5. **_Plastic Surgery Case Review: Oral Board Study Guide_ (2014).** Searches did not identify a directly relevant breast anatomy/embryology chapter or case. No Case Review source mapping was added.

## Existing lesson and integration inventory

- 15 teaching sections in the existing order.
- 15 section-level Knowledge Check checkpoints retained.
- **12 checkpoint prompts were refined** to reduce direct repetition with the final MCQ bank while preserving the existing section coverage and Reveal Answer structure.
- 20 final MCQs retained with unique IDs (`ba-q1`–`ba-q20`), five options each and valid correct indices.
- Added Pearls of Wisdom Chapter 17 to the lesson's internal source metadata.
- Confirmed direct App rendering through `LessonRenderer` for the visible “Breast anatomy and embryology” topic.
- Confirmed the matching `lessonSearchIndex.ts` entry and Breast topic entry in `sourceCrosswalk.ts`.
- This is a direct App lesson, not a pilot-catalog lesson. No pilot wrapper was expected or required.
- No learner-facing source-name or curriculum-level attribution was found in the final MCQ prompts.

## Source-alignment findings

### Broadly aligned

The lesson is broadly aligned with Janis, Q&A Companion, Pearls and UEMS on:
- ectodermal mammary development, milk line and developmental variants;
- Tanner staging and endocrine control of pubertal development;
- adult breast footprint, axillary tail, lobes/lobules/acini and ductal anatomy;
- superficial fascia, Cooper ligaments, retromammary space and inframammary fold;
- internal thoracic, lateral thoracic, thoracoacromial, thoracodorsal and intercostal arterial contributions;
- venous drainage and clinical relevance of posterior intercostal pathways;
- intercostal and supraclavicular sensory innervation, with T4 important for NAC sensation;
- axillary and parasternal lymphatic drainage, including cross-drainage;
- axillary node levels I–III and Rotter nodes;
- menstrual, pregnancy, lactation, post-lactational and menopausal changes;
- Poland syndrome and surgical preservation of vascular, neural and fascial structures.

### Coverage gaps or source nuances

1. **Mammary ridge timing differs across sources.** The lesson's bullet states that mammary development begins around the fourth week, while Pearls describes mammary ridges developing in the fifth or sixth week. These may refer to onset versus visible ridge formation; the distinction should be clarified rather than forcing a single date.
2. **Surface extent varies.** The lesson describes the breast as extending approximately from the second to seventh rib; Pearls gives the second to sixth ribs. These are approximate boundaries and should not be presented as rigid limits.
3. **Lobe count varies.** The lesson describes a typical range of 15–20 lobes, while Pearls gives 15–25. Individual variation is expected.
4. **Acinus versus lobule terminology:** the acinus is the milk-secreting unit; the lobule is the organised glandular unit containing multiple acini. The revised checkpoint makes this distinction explicit.
5. **NAC sensory supply:** Pearls emphasises the lateral cutaneous branch of the fourth intercostal nerve. Other branches and individual variation may contribute; the T4 principle should not be simplified to an invariant single-branch anatomy.
6. **Lymphatic drainage:** the lesson appropriately avoids a rigid quadrant-only map. Pearls notes that both axillary and parasternal basins can receive lymph from all quadrants; preserve this nuance in teaching and sentinel-node planning.
7. **Nipple and skin perfusion:** the lesson correctly describes a rich arterial network and the subdermal plexus but should continue to emphasise that collateral supply does not eliminate ischaemia risk after extensive undermining or pedicle injury.
8. **Axillary nerve preservation:** the lesson correctly distinguishes the intercostobrachial nerve (upper medial arm sensation) from the long thoracic and thoracodorsal motor nerves, which are relevant to shoulder function and future reconstruction.

These are source-comparison observations, not automatic requests to rewrite teaching prose. Any expansion should remain source-grounded and undergo specialist clinical review.

## Knowledge Check quality findings

- **Section checkpoints:** 15/15 present.
- **Final MCQs:** 20/20 preserved, unique IDs, five options each and valid correct indices.
- 12 checkpoint prompts were refined to reduce overlap with final MCQs: mammary ridge persistence, Tanner progression, lobe/lobule/acinus hierarchy, fascial envelope, subdermal plexus, non-NAC sensory supply, cross-quadrant lymphatic drainage, level I/III node position, progesterone role, postpartum lactogenesis, serratus/long thoracic nerve, and long thoracic/thoracodorsal nerve preservation.
- Three existing complementary checkpoints (axillary tail, venous congestion and postmenopausal composition) were retained.
- No final MCQ, answer key or explanation was changed.

## What was not changed

- No existing clinical teaching prose was rewritten.
- No existing final MCQ, answer key or explanation was changed.
- No topic key, route, Study Room order or renderer behaviour was changed.
- The only changes were internal source metadata and section-checkpoint wording.
- No independent specialist clinical approval is claimed.

## Audit outcome

- Source inspection: complete for the relevant available material.
- Lesson source metadata: Janis, Q&A Companion, Pearls and UEMS recorded; no direct Case Review mapping identified.
- Section checkpoint coverage: 15/15.
- Final MCQ inventory: 20/20 preserved.
- App direct route, LessonRenderer integration, search-index and source-crosswalk topic entry: verified.
- Independent specialist clinical validation: pending.
- Build: GitHub Actions run triggered by source metadata/checkpoint update; final status to be appended after completion.
