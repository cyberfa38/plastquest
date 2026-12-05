# Scalp and Calvarial Reconstruction — Source and Study Room Audit

**Date:** 2026-12-05  
**Lesson:** `src/LearningEngine/scalpCalvarialReconstructionLesson.ts`  
**Topic key:** `Scalp and calvarial reconstruction`  
**Review status:** Source-inspected / source-mapped; independent specialist clinical validation pending.

## Sources inspected

1. **Jeffrey E. Janis, _Essentials of Plastic Surgery_, 3rd ed. (2022), Chapter 39: Scalp and Calvarial Reconstruction, pp. 517–529.** Inspected for scalp layers, vascularity, biomechanics, defect assessment, local flaps, tissue expansion, Orticochea, free flaps, scalp replantation and cranioplasty.
2. **_Essentials of Plastic Surgery: Q&A Companion_ (2023), Chapter 39: Scalp and Calvarial Reconstruction, pp. 354–363.** Inspected for scalp anatomy, flap selection, expansion, replantation, calvarial grafts and alloplastic materials.
3. **_Plastic and Reconstructive Surgery Board Review: Pearls of Wisdom_, Chapter 55: Local and Regional Flaps for Head and Neck Reconstruction, pp. 549–550.** Inspected for scalp/forehead anatomy, local flap design, galeal scoring, Orticochea and rotation-advancement flaps.
4. **_Plastic and Reconstructive Surgery Board Review: Pearls of Wisdom_, Chapter 81: Scalp and Calvarial Reconstruction, pp. 777–784.** Inspected for local and regional flaps, pericranial flaps, free flap selection, scalp replantation, autologous bone, alloplastic materials and infected cranioplasty.
5. **_Plastic Surgery Case Review: Oral Board Study Guide_ (2014), Chapter 41: Scalp Reconstruction, pp. 172–173.** Inspected for defect size algorithms, tissue expansion, local flaps, free tissue transfer and near-total scalp defects.
6. **UEMS 2024 ETR, Aesthetic Surgery of Face, Orbit, Forehead, Scalp, Lips & Neck, printed pp. 19–20.** Inspected as adjacent aesthetic scalp coverage only; it is not a dedicated reconstructive scalp/calvarial curriculum section.
7. **UEMS 2024 ETR, Microsurgery, printed pp. 121–124.** Inspected for general free tissue transfer competencies relevant to complex scalp defects.

## Existing lesson and integration inventory

- 16 teaching sections in the existing order.
- **16 independent section-level Knowledge Check checkpoints added**, one per section, each with question, expected answer and explanation. The prompts were designed to complement rather than repeat the final MCQs.
- 20 final MCQs retained with unique IDs (`scalp-q01`–`scalp-q20`), five options each and valid correct indices.
- Added Pearls of Wisdom Chapters 55 and 81, Case Review 2014 Chapter 41 and UEMS Microsurgery to the lesson's internal source metadata.
- Corrected the UEMS mapping: pp. 19–20 are adjacent aesthetic scalp competencies, not a dedicated scalp/calvarial reconstruction module. The internal UEMS competency summary now states this limitation explicitly.
- Confirmed direct App rendering through `LessonRenderer` for the visible “Scalp and calvarial reconstruction” topic.
- Confirmed the matching `lessonSearchIndex.ts` entry and the Head & Neck topic entry in `sourceCrosswalk.ts`.
- This is a direct App lesson, not a pilot-catalog lesson. No pilot wrapper was expected or required.
- No learner-facing source-name or curriculum-level attribution was added to the teaching text or MCQ prompts.

## Source-alignment findings

### Broadly aligned

The lesson is broadly aligned with Janis, Q&A Companion, Pearls and Case Review on:
- the five scalp layers and the galea as the main strength layer;
- the five paired arterial territories and collateral scalp vascularity;
- sensory innervation and scalp biomechanics;
- the role of scalp laxity, hairline, hair pattern, pericranium and calvarial status in defect planning;
- primary closure, local rotation/advancement, galeal scoring and Orticochea flaps;
- tissue expansion, its subgaleal plane, limitations and role in hair-bearing reconstruction;
- regional and free tissue transfer for large, irradiated or near-total defects;
- scalp avulsion and microsurgical replantation;
- calvarial reconstruction goals, autologous bone and alloplastic materials;
- skin graft take over exposed calvarium after outer-table burring to vascular diploë.

### Coverage gaps or source nuances

1. **Scalp replantation venous anastomoses differ.** The lesson describes successful replantation with one arterial and one venous anastomosis. Pearls states that one artery and two veins are usually recommended, while acknowledging controversy. The lesson should avoid implying one fixed anastomotic number.
2. **Replantation preparation:** Pearls lists cleaning, shaving and selective debridement of the avulsed scalp, identification of vessels and sensory nerves, recipient-vessel preparation, vein graft harvest and broad-spectrum antibiotics. The lesson focuses on indications and contraindications but does not detail this preparation sequence.
3. **Infected cranioplasty management:** Pearls describes staged management: debridement/removal of infected bone or implant, antibiotics and vascularised scalp coverage, followed by delayed calvarial reconstruction. The lesson lists infection/extrusion but does not provide this staged pathway.
4. **Pericranial flap:** Pearls describes anterior pericranial flaps as a vascularised bed over exposed calvarium and in anterior skull-base reconstruction. The lesson discusses intact pericranium and graft take but not the pericranial flap as a reconstructive option.
5. **Free flap options:** Pearls additionally lists serratus anterior, rectus abdominis and omental flaps, alongside latissimus dorsi, radial forearm and ALT. The lesson covers the main options but not every named donor.
6. **Free-flap postoperative positioning:** Pearls emphasises head elevation, avoiding pressure/shear, drains and preventing pedicle compression or kinking. The lesson includes monitoring but does not state all these positioning details.
7. **Calvarial donor-site nuance:** Pearls recommends parietal split-calvarial harvest away from the midline to avoid the superior sagittal sinus and notes dural injury risk. The lesson identifies the parietal region but could make these harvest hazards explicit.
8. **Tissue expansion:** Pearls describes expanding the scalp to at least 20% larger than the defect to allow recoil and reports frequent complications, especially in irradiated tissue. The lesson includes the 50% scalp coverage principle and major contraindications but not the 20% overexpansion target.
9. **UEMS scope:** UEMS includes scalp in an aesthetic surgery module and has general microsurgery competencies, but no dedicated scalp/calvarial reconstruction module was identified. This is now stated accurately in the internal mapping.
10. **Case Review scope:** Case Review Chapter 41 directly supports scalp reconstruction, but does not provide the same depth of calvarial implant comparison as Janis and Pearls.

## Editorial quality findings

The following existing teaching prose contains incomplete sentences or grammar fragments. They were recorded, not silently rewritten:
- `scalp-overview`: “protecting the cranium, dura and brain. prioritises…” lacks a clear grammatical subject.
- `scalp-neartotal`: the free-flap list is a sentence fragment before the following statement about muscle-flap atrophy.
- `calvarial-goals`: the sentence beginning “autogenous tissue as the preferred option…” is grammatically incomplete.
- `scalp-complications`: the sentence beginning “follicular unit grafting and stresses…” is grammatically incomplete.

## Knowledge Check quality findings

- **Section checkpoints:** 16/16 present after this audit.
- **Final MCQs:** 20/20 preserved, unique IDs, five options each and valid correct indices.
- New checkpoints test complementary concepts: reconstructive priorities, all five scalp layers, collateral vascularity, full sensory innervation, stress relaxation, defect/patient assessment, broad-based vascular flap design, anterior hairline preservation, temporal hairline/sideburn protection, occipital hairline and vertex whorl, free-flap selection, scalp replantation preparation, autologous/alloplastic selection, vascularised implant coverage, long-term surveillance and the sequence for combined scalp/calvarial loss.
- No final MCQ, answer key or explanation was changed.

## What was not changed

- No existing clinical teaching prose was rewritten.
- No existing final MCQ, answer key or explanation was changed.
- No topic key, route, Study Room order or renderer behaviour was changed.
- The only learner-facing additions were the requested independent section-level checkpoints.
- No independent specialist clinical approval is claimed.

## Audit outcome

- Source inspection: complete for the relevant available material.
- Lesson source metadata: Janis, Q&A Companion, Pearls, Case Review and adjacent UEMS/microsurgery mappings recorded.
- Section checkpoint coverage: 16/16.
- Final MCQ inventory: 20/20 preserved.
- App direct route, LessonRenderer integration, search-index and source-crosswalk topic entry: verified.
- Independent specialist clinical validation: pending.
- Build: GitHub Actions run triggered by source metadata/checkpoint update; final status to be appended after completion.


## Build verification

- GitHub Actions **Build check #2387** completed successfully after the source-metadata/checkpoint update.
