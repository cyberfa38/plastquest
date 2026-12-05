# Congenital Melanocytic Nevi — Audit Record

**Date:** 2026-12-05  
**Scope:** Read-only audit of the existing Study Room lesson. No learner-facing lesson content, answer keys, routes, topic keys, section structure or interactions were modified.

## Structural inventory

- Existing topic key: `skin-soft-tissue-congenital-melanocytic-nevi`
- Existing lesson version: `0.1.0`
- Teaching sections: 12
- Final Knowledge Check: 20 questions (`cmn-q1`–`cmn-q20`)
- Final MCQ option count: five options per question
- Final question IDs: unique in the inspected lesson
- Section-level Knowledge Check / Reveal Answer data: **not present** in the 12 existing section objects
- Source metadata currently lists Essentials of Plastic Surgery 3rd ed., Chapter 23 (pp. 301–306); Q&A Companion 2nd ed., Chapter 23 (pp. 217–220); and UEMS 2024 Skin and Soft Tissue Surgery (pp. 127, 130–131), each marked inspected/mapped in the lesson metadata. This audit has not yet independently re-opened and cross-checked the underlying five Markdown source files.

## Read-only content observations requiring source verification

1. **Size classification:** The text gives small (<1.5 cm), medium (1.5–20 cm), and large (>20 cm), then separately mentions giant lesions without defining a consistent upper boundary. It correctly notes that projected adult size and classification conventions vary by site, but the category labels and cut-offs should be checked against the exact classification system used in the source material.
2. **Melanoma-risk wording:** The lesson appropriately avoids one universal lifetime-risk percentage and notes phenotype variation. The relative weighting of axial/truncal distribution, satellite naevi, lesion size and other risk factors needs direct source cross-check before approval.
3. **Neurocutaneous melanosis:** The lesson discusses high-risk phenotypes, neurological symptoms and early MRI timing. The actual MRI screening indications, timing, brain/spine protocol and follow-up pathway require verification against the source files and current paediatric neuroradiology practice; do not turn the present wording into a universal screening rule.
4. **Melanoma outside the cutaneous lesion:** The lesson notes possible CNS/extracutaneous melanoma and that cutaneous excision does not eliminate risk. The phrasing and epidemiological context require direct source verification.
5. **Treatment and reconstruction:** Staged excision, tissue expansion, grafts, flaps, superficial destructive modalities and counselling are covered. Indications, limitations and reconstructive details require line-by-line source comparison.
6. **Learner-facing source language:** No obvious source-attribution phrasing was identified in the visible lesson prompts during this first pass. The `sourceId` and `sourceTopic` fields are internal metadata and should remain internal.

## Decision

- **No lesson content has been changed.** This is an audit, not a rebuild or rewrite.
- Do not add, remove or rewrite teaching content, checkpoints, MCQs, answer keys or interactions during this audit unless the user explicitly authorises a specific correction.
- Findings above remain **pending direct source verification**. Do not mark the lesson clinically approved or learning-ready on the basis of this structural pass.
- Specialist clinical validation remains pending.
- Global Study Room UI audit remains deferred until the full topic sequence is complete.
- The existing Study Room sequence continues; the next topic must be confirmed from the actual navigation/roadmap, not guessed.
