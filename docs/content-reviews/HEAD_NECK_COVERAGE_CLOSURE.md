# Head & Neck — Coverage Closure and Handoff

**Date:** 2026-12-05  
**Scope:** All eligible visible Head & Neck Study Room topics in `src/App.tsx`, following the Master Roadmap handoff.  
**Status:** Topic-level source inspection complete; independent specialist clinical validation and global UI/checkpoint sweeps remain separate pending phases.

## Coverage status

All eligible Head & Neck topics have now been source-inspected and have a review record or prior roadmap audit entry.

- Earlier completed topics: Head and Neck Embryology; Surgical Treatment of Migraine Headaches; Craniosynostosis; Craniofacial Clefts; Distraction Osteogenesis; Cleft Lip; Cleft Palate; Pierre Robin Sequence; Facial Trauma; Nasal Reconstruction; Eyelid Reconstruction; Ear Reconstruction; Lip Reconstruction; Mandibular Reconstruction; Pharyngeal and Oesophageal Reconstruction; Facial Reanimation; Velopharyngeal Dysfunction.
- Nasal trauma is an alias to the already-audited Trauma & Emergency lesson “Nasal and ear trauma”; no second lesson or duplicate MCQ bank was created.
- Newly completed in this continuation: Microtia; Prominent Ear; Basic Oral Surgery; Principles of Head and Neck Cancer: Staging and Management; Scalp and Calvarial Reconstruction; Cheek Reconstruction; Face Transplantation.
- Facial fractures and mandibular fractures remain excluded from this audit scope, as previously directed.

## Checkpoint and build status

- Microtia: 13 section checkpoints; 15 final MCQs retained; Build check #2410 passed.
- Prominent Ear: 13 section checkpoints; 15 final MCQs retained; Build check #2414 passed.
- Basic Oral Surgery: 14 section checkpoints; 15 final MCQs retained; Build check #2420 passed.
- Head & Neck Cancer: 14 section checkpoints; 20 final MCQs retained; Build check #2377 passed.
- Scalp and Calvarial Reconstruction: 16 section checkpoints; 20 final MCQs retained; Build check #2387 passed.
- Cheek Reconstruction: 16 section checkpoints; 20 final MCQs retained; current-main Build check #2401 passed after an earlier unrelated VPD syntax error at Build #2393.
- Face Transplantation: 15 section checkpoints; 20 final MCQs retained; Build check #2401 passed.
- Other previously audited Head & Neck topics retain their earlier source-inspection and build records in their individual review reports/roadmap entries.

## Outstanding clinical-content decision

The Head & Neck Cancer lesson contains a blanket AJCC 8th-edition statement. Current AJCC Version 9 staging applies to nasopharynx (2025), HPV-associated oropharynx and major salivary glands (2026). This was recorded in `docs/content-reviews/HEAD_NECK_CANCER_REVIEW.md` and the internal source metadata. The existing teaching text and staging answer keys were not changed without explicit approval.

## Still separate from topic-level source inspection

- Retrospective Knowledge Check sweep across all previously reviewed Study Room lessons.
- Global Study Room UI audit (Reveal Answer, counters, final exams, XP, completion and progression).
- Turkish localisation.
- iOS/mobile compatibility.
- Independent specialist clinical validation.

## Next topic

The next domain in the existing Study Room order is **Breast**, beginning with **Breast anatomy and embryology**.
