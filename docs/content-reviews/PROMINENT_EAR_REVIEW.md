# Prominent Ear — Source and Study Room Audit

**Date:** 2026-12-05  
**Lesson:** `src/LearningEngine/prominentEarLesson.ts`  
**Topic key:** `Prominent ear`  
**Review status:** Source-inspected / source-mapped; independent specialist clinical validation pending.

## Sources inspected

1. **Jeffrey E. Janis, _Essentials of Plastic Surgery_, 3rd ed. (2022), Chapter 33: Prominent Ear, pp. 415–429.** Inspected for anatomy, growth, deformity analysis, moulding, timing, Mustarde/Furnas techniques, cartilage scoring, associated deformities, postoperative care and complications.
2. **_Essentials of Plastic Surgery: Q&A Companion_ (2023), Chapter 33: Prominent Ear, pp. 296–303.** Inspected for assessment, technique selection, suture placement, scoring, complications and clinical scenarios.
3. **_Plastic and Reconstructive Surgery Board Review: Pearls of Wisdom_, Chapter 7: Otoplasty, pp. 51–58.** Inspected for ear growth, landmarks, neonatal moulding, causes of prominence, Mustarde/Furnas techniques, cartilage scoring, constricted ear, cryptotia, Stahl ear, postoperative care and complications.
4. **_Plastic and Reconstructive Surgery Board Review: Pearls of Wisdom_, Chapter 66: Congenital Ear Deformities, pp. 635–642.** Inspected for congenital ear deformity differential and neonatal moulding.
5. **_Plastic and Reconstructive Surgery Board Review: Pearls of Wisdom_, Chapter 93: High-Yield Topics, pp. 881–883.** Inspected for prominent ear anatomy and technique selection.
6. **UEMS 2024 ETR, Otoplasty and Ear Anomalies/Ear Reconstruction, printed pp. 22–23 and 75–76.** Inspected for assessment, technique selection, moulding, consent, timing and complication management.
7. **_Plastic Surgery Case Review: Oral Board Study Guide_ (2014).** Searches did not identify a directly relevant prominent-ear/otoplasty case or chapter. No Case Review source mapping was added.

## Existing lesson and integration inventory

- 13 teaching sections in the existing order.
- **13 independent section-level Knowledge Check checkpoints added**, one per section, each with question, expected answer and explanation.
- 15 final MCQs retained with unique IDs (`pe-q01`–`pe-q15`), five options each and valid correct indices.
- Added Pearls of Wisdom Chapters 7, 66 and 93 to internal source metadata.
- Confirmed direct App rendering through `LessonRenderer` for the visible “Prominent ear” topic.
- Confirmed the matching `lessonSearchIndex.ts` entry and the Head & Neck topic entry in `sourceCrosswalk.ts`.
- This is a direct App lesson, not a pilot-catalog lesson. No pilot wrapper was expected or required.
- No learner-facing source-name or curriculum-level attribution was found in the final MCQ prompts.

## Source-alignment findings

### Broadly aligned

The lesson is broadly aligned with Janis, Q&A Companion, Pearls and UEMS on:
- auricular landmarks, blood supply, sensory innervation and childhood growth;
- deficient antihelical fold and conchal excess as the main causes of prominence;
- bilateral assessment, projection measurements and aesthetic goals;
- psychosocial assessment, child assent and informed consent;
- neonatal moulding and pressure-injury surveillance;
- age- and cooperation-dependent timing;
- Mustarde sutures, Furnas conchomastoid setback, Stenström/Chongchet scoring and selected cartilage-breaking methods;
- lobular prominence and associated deformities such as Stahl ear, cryptotia, cup ear and lop ear;
- haematoma, infection/chondritis, suture extrusion, recurrence, asymmetry, hidden helix and telephone deformity.

### Coverage gaps or source nuances

1. **Neonatal moulding window:** the lesson prioritises the first 72 hours/first week, while Pearls notes that the effective window may extend through the first weeks and, in selected cases, up to several months; it recommends starting by approximately 6–8 weeks for best effect. The key principle is early initiation and frequent skin review, not a rigid universal cutoff.
2. **Otoplasty age:** the lesson uses approximately 5–7 years as a common range. Pearls describes around 4 years as the youngest reasonable age and around 6 years as a more cooperative age. This supports individualised timing rather than a single mandatory age.
3. **Postoperative headband duration:** Pearls recommends a circumferential head wrap for 5–7 days followed by a night headband for about 6 weeks. The lesson mentions protective dressings and a loose night headband but does not state this duration.
4. **Established chondritis management:** the lesson says early antibiotics and surgical assessment. Pearls gives a more explicit pathway: drainage and debridement of devitalised tissue, intravenous antibiotics and continuous irrigation when chondritis is established. This is a high-priority technical detail.
5. **Activity restrictions:** Pearls recommends avoiding sports and rough physical activity for approximately 6 weeks. The lesson could make activity restrictions more explicit.
6. **Prophylactic antibiotics:** Pearls notes that practice varies and high-level evidence is limited. The lesson appropriately avoids presenting one universal prophylactic regimen.
7. **Unilateral versus bilateral correction:** Pearls generally favours bilateral assessment and often bilateral correction to avoid creating contralateral relative prominence, while allowing selected unilateral cases with counselling. The lesson emphasises bilateral assessment; this nuance should remain clear.

These are source-comparison observations, not automatic requests to rewrite teaching prose. Any expansion should remain source-grounded and undergo specialist clinical review.

## Knowledge Check quality findings

- **Section checkpoints:** 13/13 present after this audit.
- **Final MCQs:** 15/15 preserved, unique IDs, five options each and valid correct indices.
- New checkpoints test complementary concepts: cartilage versus lobule anatomy, antihelical versus conchal mechanisms, child motivation, projection measurements, psychosocial screening, moulding pressure injury, readiness beyond chronological age, combined technique selection, Mustarde suture principles, Furnas fixation plane, conservative scoring, diagnosis-specific associated deformities and established chondritis management.
- No final MCQ, answer key or explanation was changed.

## What was not changed

- No existing clinical teaching prose was rewritten.
- No existing final MCQ, answer key or explanation was changed.
- No topic key, route, Study Room order or renderer behaviour was changed.
- The only learner-facing additions were the requested independent section-level checkpoints.
- No independent specialist clinical approval is claimed.

## Audit outcome

- Source inspection: complete for the relevant available material.
- Lesson source metadata: Janis, Q&A Companion, Pearls and UEMS recorded; no direct Case Review mapping identified.
- Section checkpoint coverage: 13/13.
- Final MCQ inventory: 15/15 preserved.
- App direct route, LessonRenderer integration, search-index and source-crosswalk topic entry: verified.
- Independent specialist clinical validation: pending.
- Build: GitHub Actions run triggered by source metadata/checkpoint update; final status to be appended after completion.


## Build verification

- GitHub Actions **Build check #2414** completed successfully after the source-metadata/checkpoint update.
