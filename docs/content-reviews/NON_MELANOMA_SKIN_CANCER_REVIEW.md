# Non-melanoma Skin Cancer — Implementation and Content Review

**Review date:** 2026-12-05  
**Study Room topic:** Skin & Soft Tissue → Non-melanoma skin cancer  
**Lesson scaffold:** `nonMelanomaSkinCancerLessonScaffold`  
**Lesson version:** 0.1.1  
**Status:** Source-inspected; independent specialist clinical approval remains pending.

## Scope and source review

Reviewed the existing lesson against:

- Jeffrey E. Janis, *Essentials of Plastic Surgery*, 3rd edition (2022), Chapter 20, pp. 255–275.
- Alex P. Jones and Jeffrey E. Janis, *Essentials of Plastic Surgery: Q&A Companion*, 2nd edition (2023), Chapter 20, pp. 181–197.
- UEMS European Training Requirements for PRAS, Version 2/2024, pp. 127–132.

The review focused on BCC and cSCC biology, risk stratification, diagnostic assessment, excision and margin control, nodal assessment, reconstruction and follow-up. Source provenance remains in internal metadata; it is not included in learner-facing lesson prose or question stems.

## Section Knowledge Check review

Preserved all 12 existing teaching sections and added one independent section-level Knowledge Check to each. The shared LessonRenderer keeps expected answers and explanations hidden until the learner selects **Reveal answer**. These checkpoints are separate from the scored final Knowledge Check.

| Section | Checkpoint focus | Independence from final MCQ bank |
|---|---|---|
| Clinical overview | Why histology and risk assessment should precede destructive treatment | Tests diagnostic safety rather than general BCC/cSCC behaviour |
| History and examination | Complete patient and lesion documentation | Expands beyond isolated host or anatomical risk MCQs |
| BCC subtypes | Risk classification when histology is mixed | Tests highest-risk component rather than recognition of morpheaform BCC |
| BCC risk | Combined tumour, anatomical and host factors | Goes beyond the single central-face vignette |
| BCC treatment | Indications for hedgehog-pathway inhibition in advanced disease | Tests advanced treatment selection rather than topical imiquimod |
| BCC margins | Difference between standard excision and Mohs margin assessment | Tests histological workflow rather than a margin number or uncertain reconstruction |
| cSCC biology | Marjolin ulcer and chronic wound transformation | Adds a distinct chronic-wound clinical scenario |
| cSCC risk | Combined high-risk tumour and host factors | Tests cumulative risk rather than one isolated risk factor |
| cSCC staging | MRI for perineural spread versus ultrasound for nodal assessment | Compares investigation selection rather than one imaging indication |
| cSCC treatment | When radiotherapy or anti-PD-1 therapy may be considered | Tests treatment selection in advanced disease |
| Reconstruction | Selecting closure or reconstruction by defect and function | Tests reconstructive planning beyond margin uncertainty |
| Follow-up | Pathology findings that trigger further treatment or closer surveillance | Tests action based on final histology rather than simply naming report elements |

No separate Oral Challenge block was added. The agreed format remains teaching sections with independent Reveal Answer checkpoints, followed by a separate scored final Knowledge Check.

## Final Knowledge Check corrections

Preserved all 20 final MCQ IDs and the five-option format. The review found three incorrect answer indices that did not match the keyed answer:

- `bcc-q6`: corrected to option 2, topical imiquimod.
- `scc-q13`: corrected to option 1, tumour risk category, site and current guideline.
- `nmsc-q16`: corrected to option 2, histological subtype, depth, margins and relevant perineural/lymphovascular invasion.

Also removed source-referential wording from the BCC margin section and final question bank. The BCC margin text now states the approximate 4-mm approach as a selected low-risk option, not a universal rule. The historical risk-table question now tests safe use of risk frameworks without referring to a source.

## Validation

- Preserved the existing Study Room route, topic key and visible order.
- Preserved all 12 section IDs and titles.
- Added 12 independent section checkpoints.
- Preserved all 20 final MCQ IDs.
- Verified exactly five options and a valid correct-answer index for every final MCQ.
- Verified the keyed answer matches the selected option for all 20 questions.
- Confirmed learner-facing content contains no book, author, chapter, Q&A, source-file or curriculum-reference narration.
- No separate Oral Challenge block.
- Updated the curriculum checklist and expanded UEMS mapping to pp. 127–132.
- Added `docs/content-reviews/NON_MELANOMA_SKIN_CANCER_REVIEW.md`.
- Lesson remains `inspected`; crosswalk remains `source-mapped`. Independent specialist clinical approval and learning-ready/XP/mastery eligibility remain pending.
- Global Study Room UI audit remains deferred until the topic sequence is complete.

## Next step

Continue the existing Study Room order with **Soft-tissue sarcoma**. Audit its existing lesson before changing content; do not create a duplicate topic or route.
