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


## Direct source cross-check — 2026-12-05 (read-only)

The five-source project library was checked for this topic:

1. **Essentials of Plastic Surgery, 3rd ed., Chapter 23, pp. 301–306:** directly inspected. Supports deep dermal/adnexal extension, proportionate growth, phenotype-related risk, clinical warning signs, annual observation of non-giant lesions, giant-lesion imaging for CNS involvement, surgical options by anatomical region, and limitations/recurrence of laser, dermabrasion and curettage.
2. **Essentials of Plastic Surgery: Q&A Companion, 2nd ed., Chapter 23, pp. 217–223:** directly inspected. Supports the histology, risk uncertainty, management and reconstruction points. It specifically states MRI investigation is warranted in the first 4 months of life for neurocutaneous melanosis; this timing is not stated explicitly in the current lesson.
3. **Plastic and Reconstructive Surgery Board Review: Pearls of Wisdom, Chapter 67, pp. 643–646:** directly inspected. Uses projected adult size >20 cm as one giant-nevus criterion, with site-specific infant dimensions, TBSA alternatives and inability to excise in one procedure. It reports a broad historical melanoma-risk range and supports baseline photography/follow-up and surgical management of giant lesions.
4. **UEMS 2024 ETR, Skin and Soft Tissue Surgery, pp. 127–129:** directly inspected. Explicitly includes melanocytic naevi including giant lesions, malignant-transformation risk, skin-lesion imaging, focused history, dermoscopy, biopsy and skin MDT competence. Pages 130–131 broaden into primary skin-neoplasia knowledge and skills; they are contextual rather than CMN-specific.
5. **Plastic Surgery Case Review: Oral Board Study Guide (2014):** searched for congenital melanocytic nevi, giant nevus and hairy nevus; no topic-specific case or matching text was found. It is therefore not a direct content source for this lesson.

### Source comparison findings (no edits made)

- **Classification ambiguity — needs editorial decision:** the lesson lists small (<1.5 cm), medium (1.5–20 cm), and large (>20 cm), then mentions giant lesions without defining the giant category. Pearls of Wisdom uses projected adult size >20 cm (plus site/TBSA and excision feasibility criteria); Essentials' key-points table uses a different giant-lesion formulation (>40 cm² / >1% TBSA / larger than a palm, likely reflecting a separate convention and/or source notation). The lesson correctly warns that systems vary, but the displayed labels overlap and do not state which convention is being taught.
- **Risk estimates — deliberate omission, not a factual contradiction:** Essentials and Q&A Companion give estimates (small around 1–2%, giant around 5–10%, medium uncertain; the Q&A text notes many giant-CMN melanomas occur at ages 3–5). The lesson avoids a single universal percentage. That is safer for general counselling, but it omits source-specific approximate figures and the early-childhood timing signal; decide whether these belong as qualified estimates in a future approved correction.
- **CNS imaging — important source-detail gap:** Essentials states that patients with giant naevi should have imaging to rule out CNS involvement; Q&A Companion gives an MRI window in the first four months. The current lesson narrows this to MRI considered in high-risk infants through a specialist pathway and says early imaging may improve detection. This is cautious wording, but it does not faithfully surface the source's explicit giant-lesion imaging recommendation and Q&A timing. Flag for specialist review/current-practice reconciliation; do not automatically copy the historical timing into the lesson.
- **Risk phenotype — aligned:** trunk/axial distribution, lesion size and satellite burden are recognised in Essentials/Q&A; the lesson's qualified wording is consistent with these sources.
- **Management and reconstruction — broadly aligned:** the lesson covers excision, staged procedures, tissue expansion, grafts/flaps and superficial treatment limitations. It is more general than the detailed site-specific reconstruction examples in Essentials (scalp, face, trunk, extremities); this is a depth/coverage observation, not an incorrect statement.
- **UEMS mapping — supported:** the cited pages 127–129 contain the direct giant melanocytic naevi and suspicious skin-lesion competencies. Pages 130–131 are broader skin-neoplasia competencies.
- **Question bank:** the 20 current questions remain clinically framed; no learner-facing source/curriculum-recall wording was identified. Source IDs remain internal metadata.

**Audit status:** five-source cross-check completed for relevant available content; clinical reconciliation and independent specialist approval remain pending. No Study Room lesson data has been modified.

## PR #9 implementation update — 2026-12-12

- Added 12 independent section-level Reveal Answer checkpoints, one for each existing teaching section. Prompts are distinct from the final 20-question MCQ bank and use the existing question / expectedAnswer / explanation contract. Extended scripts/check-lesson-checkpoints.mjs to explicitly validate this scaffold, its checkpoint completeness, uniqueness and MCQ separation.
- Clarified size terminology: projected adult diameter above 20 cm is often grouped as large or giant depending on the classification system and site. The lesson now requires naming the convention and avoids inventing a universal boundary between the labels.
- Added the directly inspected Pearls of Wisdom Chapter 67 (pp. 643–646) to internal source metadata. Existing topic key, section IDs and final MCQ IDs/keys are unchanged.
- Review status remains inspected; this correction does not constitute independent specialist clinical approval.
