# Cheek Reconstruction — Source and Study Room Audit

**Date:** 2026-12-05  
**Lesson:** `src/LearningEngine/cheekReconstructionLesson.ts`  
**Topic key:** `Cheek reconstruction`  
**Review status:** Source-inspected / source-mapped; independent specialist clinical validation pending.

## Sources inspected

1. **Jeffrey E. Janis, _Essentials of Plastic Surgery_, 3rd ed. (2022), Chapter 42: Cheek Reconstruction, pp. 568–576.** Inspected for cheek anatomy, aesthetic units, defect assessment, grafts, local/regional flaps, tissue expansion, intraoral lining and free-flap reconstruction.
2. **_Essentials of Plastic Surgery: Q&A Companion_ (2023), Chapter 42: Cheek Reconstruction, pp. 383–391.** Inspected for defect algorithms, cervicofacial/cervicopectoral flaps, submental and temporalis flaps, FAMM/buccal fat pad options and complications.
3. **_Plastic and Reconstructive Surgery Board Review: Pearls of Wisdom_, Chapter 55: Local and Regional Flaps for Head and Neck Reconstruction — Cheek Reconstruction, pp. 545–548.** Inspected for SMAS/facial nerve planes, local flap design, cervicofacial/cervicopectoral flaps, submental flap, tissue expansion and intraoral lining.
4. **_Plastic Surgery Case Review: Oral Board Study Guide_ (2014), Chapter 10: Cheek Reconstruction, pp. 41–44.** Inspected for aesthetic-unit planning, local flap choices, cervicofacial/cervicopectoral flaps, tissue expansion, FAMM, buccal fat pad and free tissue transfer.
5. **UEMS 2024 ETR, Head and Neck Surgery — reconstruction of specific head and neck sites, printed pp. 96–99.** Inspected for cheek defect planning, local/regional/free flap selection, functional reconstruction, donor-site morbidity and multidisciplinary coordination.

## Existing lesson and integration inventory

- 16 teaching sections in the existing order.
- **16 independent section-level Knowledge Check checkpoints added**, one per section, each with question, expected answer and explanation. Prompts were designed to complement rather than repeat the final MCQ bank.
- 20 final MCQs retained with unique IDs (`cheek-q01`–`cheek-q20`), five options each and valid correct indices.
- Added Pearls of Wisdom Chapter 55 and Case Review 2014 Chapter 10 to the lesson's internal source metadata.
- Confirmed direct App rendering through `LessonRenderer` for the visible “Cheek reconstruction” topic.
- Confirmed the matching `lessonSearchIndex.ts` entry and the Head & Neck topic entry in `sourceCrosswalk.ts`.
- This is a direct App lesson, not a pilot-catalog lesson. No pilot wrapper was expected or required.
- No learner-facing source-name or curriculum-level attribution was added to the teaching text or MCQ prompts.

## Source-alignment findings

### Broadly aligned

The lesson is broadly aligned with Janis, Q&A Companion, Pearls, Case Review and UEMS on:
- cheek aesthetic subunits, contour, colour, texture and functional borders;
- SMAS continuity and the relationship of facial nerve branches to the SMAS;
- facial, transverse facial and infraorbital arterial contributions;
- sensory innervation from V2, V3 and C2–C3;
- defect assessment by depth, subunit, parotid duct, facial nerve, oral mucosa and adjacent eyelid/nasal/lip structures;
- secondary intention, full-thickness grafts, local advancement/transposition flaps and bilobed designs;
- cervicofacial and cervicopectoral flaps, including plane selection, tension and ectropion prevention;
- tissue expansion, staged inflation and capsule management;
- submental, temporalis, FAMM, buccal fat pad and tongue-based lining options;
- free-flap selection for large full-thickness defects;
- secondary contour refinement and long-term function.

### Coverage gaps or source nuances

1. **Parotid duct injury management:** the lesson identifies the duct as a structure to assess but does not describe the main repair options, stenting, ligation or management of a salivary fistula.
2. **Facial nerve branch injury:** the lesson emphasises identification and preservation. It does not give a concise pathway for immediate repair or interposition grafting when a branch is transected during tumour resection.
3. **Cervicofacial flap plane:** the lesson describes subcutaneous cheek undermining and a subplatysmal transition below the mandible. Pearls discusses the trade-off between superficial and deeper planes; this can be made more explicit if desired.
4. **Submental flap selection:** the lesson now has a checkpoint on prior ipsilateral neck dissection/submandibular gland excision and the facial artery/submental pedicle. This is a critical selection point and should remain prominent in the teaching section.
5. **Cervicopectoral flap reach:** the tragus-to-lateral-commissure landmark is included in the new checkpoint and should be retained as a guide, not a rigid universal boundary.
6. **Tissue expansion schedule:** the new checkpoint records the lesson's staged schedule (beginning around two weeks, then weekly). Inflation volume must still be adjusted to perfusion, pain and tissue response.
7. **Full-thickness cheek defects:** the lesson correctly emphasises separate lining and external cover. The choice between FAMM, buccal fat pad, tongue flap and free-flap lining should remain linked to defect location and size.
8. **UEMS coverage:** the specific-site head and neck reconstruction competencies support general cheek reconstruction planning but do not replace the detailed named flap algorithms in the surgical sources.

These are source-comparison observations, not automatic requests to rewrite teaching prose. Any expansion should remain source-grounded and undergo specialist clinical review.

## Knowledge Check quality findings

- **Section checkpoints:** 16/16 present after this audit.
- **Final MCQs:** 20/20 preserved, unique IDs, five options each and valid correct indices.
- New checkpoints test complementary concepts: aesthetic goals, cheek fat compartments, principal arterial systems, full sensory innervation, subunit borders, full-depth assessment, graft donor sites, local flap advantages, cervicofacial plane transition, cervicopectoral reach, tissue-expansion schedule, submental flap contraindications, intraoral lining, free-flap selection, contour revision options and defect-first planning.
- No final MCQ, answer key or explanation was changed.

## What was not changed

- No existing clinical teaching prose was rewritten.
- No existing final MCQ, answer key or explanation was changed.
- No topic key, route, Study Room order or renderer behaviour was changed.
- The only learner-facing additions were the requested independent section-level checkpoints.
- No independent specialist clinical approval is claimed.

## Audit outcome

- Source inspection: complete for the relevant available material.
- Lesson source metadata: Janis, Q&A Companion, Pearls, Case Review and UEMS recorded.
- Section checkpoint coverage: 16/16.
- Final MCQ inventory: 20/20 preserved.
- App direct route, LessonRenderer integration, search-index and source-crosswalk topic entry: verified.
- Independent specialist clinical validation: pending.
- Build: GitHub Actions run triggered by source metadata/checkpoint update; final status to be appended after completion.


## Build verification

- Initial GitHub Actions **Build check #2393** failed because of unrelated TypeScript syntax errors in `velopharyngealDysfunctionLesson.ts` at that commit.
- A subsequent full build of the updated current main branch, **Build check #2401**, completed successfully. The VPD syntax errors are absent from the current main version; the cheek lesson and its new checkpoints are included in the successful build.
