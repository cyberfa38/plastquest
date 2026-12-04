# Melanoma — Implementation and Clinical Content Review

**Review date:** 2026-12-05  
**Study Room topic:** Skin & Soft Tissue → Melanoma  
**Lesson scaffold:** `melanomaFocusedLessonScaffold`  
**Lesson version:** 0.1.1  
**Status:** Source-inspected; independent specialist clinical approval remains pending.

## Scope and source review

Reviewed the existing melanoma lesson against:

- Jeffrey E. Janis, *Essentials of Plastic Surgery*, 3rd edition (2022), Chapter 20, pp. 255–275.
- Alex P. Jones and Jeffrey E. Janis, *Essentials of Plastic Surgery: Q&A Companion*, 2nd edition (2023), Chapter 20, pp. 181–197.
- UEMS European Training Requirements for PRAS, Version 2/2024, pp. 127–132.
- Amaral et al., ESMO Clinical Practice Guideline: Cutaneous melanoma — diagnosis, treatment and follow-up, *Annals of Oncology* 2025;36(1):10–30 (guideline update approved November 2024).

The textbook and Q&A Companion provide the core chapter coverage. Contemporary ESMO guidance was used to reconcile areas where older source recommendations no longer reflect current European practice. Source provenance remains internal and is not shown in learner-facing lesson text or questions.

## Section Knowledge Check review

Preserved all 11 existing teaching sections and added one independent section-level Knowledge Check to each. The shared LessonRenderer keeps each expected answer and explanation hidden until the learner selects **Reveal answer**. These checkpoints are separate from the scored final Knowledge Check.

| Section | Checkpoint focus | Independence from final MCQ bank |
|---|---|---|
| Biology and epidemiology | Risk assessment beyond cumulative UV exposure; acral and mucosal patterns | Extends beyond the final question on intermittent UV exposure |
| Clinical and histological subtypes | Amelanotic presentation and desmoplastic neurotropism | Covers difficult-to-recognise variants rather than nodular or nail-unit recognition |
| History and clinical examination | Whole-skin examination, satellites/in-transit disease and nodal basins | Tests the complete examination rather than ABCDE evolution |
| Diagnostic biopsy | Adapting biopsy when full excision is impractical or morbid | Tests planning and specimen quality rather than the preferred standard biopsy or shave-biopsy limitation |
| Prognosis and pathology | Additional pathology features beyond Breslow thickness | Expands the pathology report beyond the final Breslow and ulceration questions |
| AJCC staging and investigations | Stage-dependent imaging | Tests investigation selection rather than naming the staging system |
| Wide local excision | Margin planning for a thicker lesion and site-specific modification | Uses a different thickness range and focuses on individualisation |
| Sentinel lymph node biopsy | Counselling, mapping, false-negative risk and consequences | Focuses on consent and planning rather than the basic role/indication |
| Clinically involved regional nodes | Macroscopic nodal disease versus sentinel-node micrometastasis | Tests distinct management pathways rather than a single diagnostic step |
| Advanced disease | MDT treatment selection using stage, resectability, performance and molecular profile | Tests integrated decision-making rather than one drug class or mutation |
| Reconstruction and follow-up | Reconstructive choice after clearance and preservation of oncological principles | Expands beyond the final margin-uncertainty vignette |

No separate Oral Challenge block was added. The agreed structure remains teaching sections with independent Reveal Answer checkpoints, followed by a separate scored final Knowledge Check.

## Contemporary clinical alignment

The existing lesson was checked for recommendations that may have become dated:

- **Staging:** clarified use of AJCC eighth-edition TNM staging as specified by current ESMO guidance.
- **Imaging:** clarified that routine CT/PET-CT/brain MRI is not indicated for every early melanoma; stage IIB or higher warrants appropriate baseline imaging under current guidance.
- **Excision margins:** aligned the lesson with current ESMO guidance: 0.5 cm for in-situ disease, 1 cm for invasive tumours up to and including 2 mm, and 2 cm for tumours thicker than 2 mm. Function-preserving modifications may be appropriate at facial and acral sites.
- **SLNB:** clarified pT1a (<0.8 mm without ulceration), pT1b (0.8–1.0 mm or selected thinner ulcerated lesions) and clinically node-negative tumours >1.0 mm.
- **Positive sentinel node:** clarified that routine completion lymph-node dissection or regional nodal irradiation is not recommended after a positive SLNB; surveillance and stage-appropriate systemic treatment are discussed.
- **Advanced disease:** added current MDT framing for immune checkpoint therapy, BRAF/MEK targeted therapy and selected neoadjuvant/adjuvant treatment.
- **Question explanations:** rewrote all 20 explanations so they explain the clinical reasoning rather than repeating the answer sentence.

The Q&A Companion includes older completion lymphadenectomy teaching. The learner-facing lesson now follows current ESMO guidance on this point rather than reproducing the outdated recommendation.

## Validation

- Preserved the existing Study Room route, topic key and visible topic order.
- Preserved all 11 existing section IDs and section titles.
- Added 11 independent section checkpoints; all answers/explanations remain learner-revealed.
- Preserved all 20 final MCQ IDs.
- Verified every final MCQ has exactly five options and a valid `correctIndex`.
- Rewrote the 20 final MCQ explanations for meaningful clinical reasoning.
- Confirmed no learner-facing book, author, chapter, source-file or curriculum-reference narration.
- No separate Oral Challenge block.
- Updated the lesson source metadata and curriculum crosswalk with the ESMO guideline; UEMS mapping expanded to pp. 127–132.
- Lesson remains `inspected` and crosswalk remains `source-mapped`. Independent specialist clinical approval and learning-ready/XP/mastery eligibility remain pending.
- Global UI-wide audit is not performed at this stage.

## Next step

Continue the existing Study Room order with **Non-melanoma skin cancer**. Audit its current lesson before changing content; preserve its existing route and keep it separate from Melanoma.
