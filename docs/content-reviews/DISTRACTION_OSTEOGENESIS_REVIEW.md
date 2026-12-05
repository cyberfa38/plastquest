# Distraction Osteogenesis — Source Audit

**Date:** 2026-12-05  
**Lesson:** `src/LearningEngine/distractionOsteogenesisLesson.ts`  
**Topic key:** `Distraction osteogenesis`  
**Scope:** Read-only source and implementation audit. No learner-facing lesson content, questions, answers, checkpoints, routes, topic keys, or interactions were changed.

## Source inspection and mapping

1. **Jeffrey E. Janis, _Essentials of Plastic Surgery_, 3rd ed. (2022), Chapter 28, pp. 357–362:** directly inspected for regenerate histology, soft-tissue histogenesis, distraction phases and protocols, indications, devices, mandibular/midface techniques, and complications.
2. **_Essentials of Plastic Surgery: Q&A Companion_ (2023), Chapter 28, pp. 258–261:** directly inspected for biological principles, regenerate zones, latency/rate/rhythm, device selection, mandibular indications, class III malocclusion limitations, and complications.
3. **_Plastic and Reconstructive Surgery Board Review: Pearls of Wisdom_, Chapter 64, pp. 619–623:** directly inspected as supporting board-review material. It adds detailed mandibular assessment, operative principles, and complication details. Its age-related cautions are older source material and should not be treated as universal current rules without specialist reconciliation.
4. **UEMS 2024 ETR, Craniofacial Surgery / Craniosynostosis, printed pp. 63–64:** directly inspected. Advanced competencies include craniofacial distraction, comparison with traditional techniques, device selection/application at craniofacial levels, and knowledge of outcome studies.
5. **_Plastic Surgery Case Review: Oral Board Study Guide_ (2014):** relevant Pierre Robin sequence material in the cleft-palate chapter describes mandibular distraction as one of the airway-management options. Other mentions concern long-bone defects/trauma and are outside this craniofacial lesson's scope. No standalone craniofacial distraction case/chapter was identified.

## Existing lesson inventory

- 11 teaching sections, in the existing order.
- 11 section-level Knowledge Check checkpoints; all have question, expected answer, and explanation fields.
- 15 final Knowledge Check MCQs; IDs are unique (`do-q1`–`do-q15`), each has five options, and each correct index is within the valid 0–4 range.
- Existing section IDs, topic key, lesson version (`0.1.0`), and source-review status were preserved.
- The source review status remains `inspected`; the curriculum crosswalk is `source-mapped`. Neither status means independent specialist approval.

## Source-alignment findings

### Broadly aligned

The existing lesson is broadly consistent with Janis and the Q&A Companion on:
- the controlled tensile stimulus and regenerate biology;
- the five histological zones and collagen orientation;
- soft-tissue histogenesis;
- latency, rate, rhythm, activation, and consolidation;
- age-/site-dependent distraction protocols;
- external versus internal device trade-offs;
- mandibular and midface indications and planning;
- vector-related complications and the need for stable fixation.

### Points to retain for clinical/editorial reconciliation

1. **Mandibular assessment is relatively compressed.** Pearls additionally lists facial nerve function, anthropometric measurements, dental occlusion/casts, standardised facial photographs, cephalometric views, Panorex and/or 3D CT. The lesson includes occlusion, asymmetry, dental development, dental assessment, radiographs and CT, but does not explicitly enumerate the full assessment set.
2. **Operative planning detail is incomplete compared with Pearls.** The supporting source emphasises preserving periosteum where possible, adequate bone stock for device/pin fixation, avoiding tooth buds, and its preference for corticotomy in selected mandibular planning to reduce inferior alveolar nerve risk. These are not all explicit in the current lesson.
3. **Some complication details are absent.** Pearls lists pin-site hypertrophic scarring, pin extrusion/migration, facial nerve paresis, TMJ ankylosis, dentigerous cyst formation and relapse after device removal. The lesson covers pin-site infection, hardware failure/dislodgement, nerve injury, tooth-bud damage, premature consolidation and nonunion, but not all of those additional details.
4. **Midface/cleft-specific outcome nuance is limited.** Pearls highlights patients with cleft palate and maxillary hypoplasia, including the concern that acute maxillary advancement may affect speech/velopharyngeal function. The current lesson discusses midface advancement and functional occlusion but does not explicitly discuss this speech/velopharyngeal consideration.
5. **Outcome-study competency needs a clearer audit trail.** UEMS explicitly includes knowledge of outcome studies. The current lesson includes historical complication data from a 3,278-case review, but does not otherwise provide an explicit outcome-evidence comparison. This is a coverage observation, not a request to add unapproved data.
6. **Device removal imaging nuance:** Janis notes that radiographs may show no clear regenerate at the time of device removal and that visibility is not essential for safe removal. The lesson's caution not to rely on one radiographic sign is directionally compatible, but the specific nuance is not explicit.
7. **Age-related caution in Pearls:** Pearls describes caution with distraction in children younger than 18 months while also acknowledging neonatal mandibular distraction for tongue-based airway compromise. Janis and the Q&A Companion explicitly describe neonatal/infant mandibular distraction for selected airway indications and shorter latency. Treat the older age wording as a source nuance requiring clinical reconciliation, not as a blanket contraindication.

## Knowledge Check quality findings

The structural inventory is complete, but several section checkpoints substantially overlap the final scored MCQ bank. The clearest pairs are:
- `do-definition` checkpoint and `do-q1` (biological tensile stimulus);
- `do-regenerate` checkpoint and `do-q2` (collagen orientation);
- `do-soft-tissue` checkpoint and `do-q4` (tissue histogenesis);
- `do-phases` checkpoint and `do-q15` (retaining the distractor during consolidation);
- `do-indications` checkpoint and `do-q9` (large midface advancement / soft-tissue adaptation);
- `do-devices` checkpoint and `do-q8` (external-device vector flexibility);
- `do-complications` checkpoint and `do-q13` (inappropriate vector as the most frequent complication).

The rate/rhythm checkpoint also overlaps part of `do-q6`/`do-q7`. This conflicts with the project standard to keep section checkpoints distinct from final scored questions. All 11 checkpoints are present and use the Reveal Answer data contract; the issue is question differentiation, not missing checkpoint coverage.

The complications checkpoint wording ends with “review cited”, which is awkward learner-facing phrasing. The source IDs, chapter/page mappings, and provenance in lesson metadata remain internal and are not learner-facing attribution.

## Editorial observations

- The rate/rhythm paragraph contains a spacing/grammar issue around “5–7 days . 2–4 mm/day as tolerable…”.
- No direct “according to Janis”, “the chapter says”, UEMS-recall, or page-reference wording was found in learner-facing prompts. Chapter/page references in the lesson's `sources` array are internal metadata.
- The section checkpoint and final MCQ duplication listed above is the main Knowledge Check quality issue.

## App and search integration

- `src/App.tsx` contains “Distraction osteogenesis” in the existing Head & Neck topic list immediately after Craniofacial clefts.
- `src/LearningEngine/pilotLessonCatalog.tsx` imports and registers `DistractionOsteogenesisPilot` under the exact visible topic label.
- `src/LearningEngine/DistractionOsteogenesisPilot.tsx` renders the existing scaffold through `LessonRenderer`.
- `src/data/lessonSearchIndex.ts` contains the matching pilot entry and imports the lesson scaffold.
- `src/data/sourceCrosswalk.ts` has a Head & Neck node marked `source-mapped` with Janis, Q&A Companion and UEMS mappings. The lesson's own source metadata currently lists those same three sources; Pearls and Case Review findings are documented here but are not yet represented in that metadata.

## Audit outcome

- **Source inspection:** complete for the relevant available material.
- **Source mapping:** Janis, Q&A Companion and UEMS already mapped; Pearls and Case Review have been inspected and their relevance/limits recorded here.
- **Implementation inventory:** complete.
- **Knowledge Check coverage:** 11/11 sections have checkpoints; checkpoint/final-MCQ overlap requires approval before any edits.
- **Independent specialist clinical validation:** pending.
- **Learner-facing changes:** none.
- **Build/CI:** not run; this was a read-only audit with documentation only.

No clinical teaching text, MCQ, answer key, checkpoint, route, topic key, section structure, or interaction was changed. Any proposed learner-facing correction or question rewrite requires explicit user approval.
