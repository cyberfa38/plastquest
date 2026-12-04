# Foundations Knowledge Checkpoint Audit and Restoration

**Date:** 2026-12-05  
**Scope:** Existing Foundations lesson scaffolds and the shared Study Room checkpoint renderer

## Product rule reaffirmed

Section-level **Knowledge checkpoint** cards are a core learning interaction. Learners should see the question first and reveal the expected answer and explanation only after selecting **Reveal answer**. These cards are distinct from the scored end-of-lesson Knowledge Check. Do not remove a section checkpoint merely because related knowledge is explained in the teaching text.

## Audit findings

The existing Foundations lesson schema was inspected across all 30 exported lesson scaffolds. The previously reviewed lessons with documented checkpoint removals were:

| Lesson | Teaching sections | Section checkpoints before this pass | Action |
|---|---:|---:|---|
| Wound Healing | 9 | 0 | Restored 9 |
| Complex Wound Management | 11 | 0 | Restored 11 |
| Sutures and Needles | 11 | 0 | Restored 11 |
| Basics of Flaps | 8 | 8 | Preserved |
| Perforator Flaps | 8 | 7 | Preserved |
| Reconstructive Ladder | 6 | 6 | Preserved |
| Tissue Expansion | 7 | 7 | Preserved |
| Negative Pressure Wound Therapy | 8 | 8 | Preserved |
| Biomaterials | 7 | 7 | Preserved |
| Microsurgery | 7 | 7 | Preserved |

Other scaffolds with no section-level checkpoint records and no documented prior checkpoint removal were not silently populated or treated as regressions in this targeted restoration pass; they remain visible in the source inventory for separate content review.

## Restorations and interaction fix

- Restored one clinically relevant section-level checkpoint to each of the 9 Wound Healing sections.
- Restored one clinically relevant section-level checkpoint to each of the 11 Complex Wound Management sections.
- Restored one clinically relevant section-level checkpoint to each of the 11 Sutures and Needles sections.
- Retained the existing end-of-lesson question banks in all three lessons.
- Fixed the shared LessonRenderer visibility predicate. Previously, a checkpoint could be suppressed when its expected answer text also appeared in the teaching section. A related concept being taught in the section is not a reason to hide the checkpoint. Valid checkpoints now render independently, with the answer hidden until the learner selects the reveal control.
- The renderer continues to reset the reveal state when moving between sections.

## Validation targets

- 31 section-level checkpoints restored across the three earlier lessons.
- Existing checkpoints in Basics of Flaps, Perforator Flaps, Reconstructive Ladder, Tissue Expansion, Negative Pressure Wound Therapy, Biomaterials and Microsurgery preserved.
- Section-level reveal interaction remains separate from the final scored Knowledge Check.
- No clinical approval, learning-ready status, XP eligibility or mastery eligibility is implied by this implementation audit.

**Implementation QA:** Complete. Latest code CI run `47429111964` passed `npm install`, `npm run build` and `npm run worker:check`.  
**Independent clinical approval:** Pending.
