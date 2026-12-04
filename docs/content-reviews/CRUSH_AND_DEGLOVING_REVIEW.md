# Crush and Degloving — Internal Content Review

**Date:** 2026-12-04  
**Status:** New lesson source-inspected; independent clinical/editorial approval pending.  
**Learner-facing source citations:** Prohibited. Provenance remains internal.

## Existing-content audit and boundaries

- `softTissueTraumaLesson.ts` already covers general acute wound assessment, tissue viability, irrigation, debridement, closure choice and temporary wound care. The new module does not repeat those general wound-management techniques.
- `openFracturesOrthoplasticCareLesson.ts` covers open-fracture classification, antibiotics, operative debridement, fixation, early coverage and fix-and-flap sequencing. The new module links to it rather than repeating that pathway.
- `compartmentSyndromeLesson.ts` covers detailed pressure assessment, fasciotomy and postoperative care. The new module identifies the risk and links to that lesson.
- `mangledExtremitySalvageLesson.ts` covers the decision between limb salvage and amputation. The new module identifies when severe muscle loss or poor function should trigger that separate decision pathway.
- No dedicated crush/degloving lesson file was present before this implementation.

## Source verification

- **Janis Essentials of Plastic Surgery, 3rd ed. (2022), Chapter 67 — Lower Extremity Reconstruction, pp. 902–905 and 915–916.** Inspected lower-limb wound evaluation, Byrd classification including the severe crush/degloving category, prognostic injury factors, amputation-associated factors and temporary wound management.
- **Janis Essentials, Chapter 17 — Wound Closure and Injury Patterns, pp. 236–237.** Inspected definitions of abrasion, laceration, avulsion and crush injury and the delayed tissue injury/infection implications of crush wounds.
- **Janis Essentials, Chapter 91 — Compartment Syndrome, pp. 1260–1271.** Used for the overlap with crush-related compartment syndrome, rhabdomyolysis and systemic consequences; detailed compartment management remains in its own lesson.
- **Essentials of Plastic Surgery: Q&A Companion, 2nd ed. (2023), Chapter 67, pp. 595–596.** Inspected Byrd classification and prognostic implications of crush/degloving mechanisms in severe lower-limb trauma.
- **UEMS ETR PRAS 2024, Lower Limb — Assessment and Primary Management of Lower Limb Injuries, pp. 110–112.** Direct competencies include degloving pathophysiology and classification, management of crush/degloving injuries, tissue preservation and multiplanar degloving treatment planning.
- Closed internal degloving/Morel-Lavallée principles are supplemented by general medical knowledge where the listed source passages do not provide a complete dedicated treatment algorithm; no named classification or rigid protocol is invented.

## New lesson scope

Nine teaching sections and ten original Knowledge Check questions cover:
- Crush versus open and closed degloving patterns
- Systemic crush syndrome, rhabdomyolysis, hyperkalaemia, acidosis and renal injury
- Primary survey, mechanism and associated injury assessment
- Open/closed, circumferential and multiplanar degloving description
- Skin and muscle viability, investigations and serial reassessment
- Staged tissue preservation and temporary wound care
- Closed internal degloving and persistent fluid collections
- Reconstruction principles, complications and oral-board presentation

## Clinical/editorial safeguards

- Small skin wounds are not treated as proof of minor deep injury.
- Systemic resuscitation and electrolyte/renal monitoring are emphasised for significant crush injury; no fluid rate or drug regimen is hard-coded.
- Tissue viability is reassessed over time; questionable tissue is not closed or reconstructed prematurely.
- Closed degloving is distinguished from open avulsion; Morel-Lavallée is used as a recognised example, not as a formal severity grade.
- NPWT is described as temporary management, not definitive coverage.
- Detailed debridement, open-fracture fixation, fasciotomy and flap selection remain in their dedicated modules.
- The limb salvage/amputation decision remains patient-centred and is routed to the separate lesson.
- Learner-facing content contains no source-attribution wording.

## Implementation

- Lesson: `src/LearningEngine/crushDeglovingLesson.ts`
- Study Room import, availability and renderer: `src/App.tsx`
- Curriculum mapping: `src/data/sourceCrosswalk.ts`
- Source status: `inspected`; not independently clinically approved.
- CI must pass `npm install`, `npm run build` and `npm run worker:check` before release.
