# Pearls Chapter 90 — Infiltration and Extravasation Injuries: Internal Content Review

Date: 2026-12-06  
Primary source: *Plastic and Reconstructive Surgery Board Review: Pearls of Wisdom*, 3rd edition (2016), Chapter 90, printed pages 841–849.  
Destination lesson: `src/LearningEngine/softTissueTraumaLesson.ts` (`soft-tissue-trauma`), using existing sections only.  
Deck size: **29 cards**.

## Scope and mapping
- Added `src/data/pearlsChapter90.ts` and integrated `chapter90Cards` into `src/data/pearlsFlashcards.ts`.
- Mapped cards to existing `soft-tissue-trauma` sections: `stt-scope`, `stt-mechanism`, `stt-history-exam`, `stt-temporary`, `stt-complications`, and `stt-viability`.
- No Study Room lesson prose, sections, objectives, Knowledge Checks, progression, XP or navigation were changed.
- This is a cross-topic mapping: the repository has no dedicated IV extravasation Study Room lesson. The existing soft-tissue trauma lesson is the closest appropriate learning destination. This mapping does not imply that extravasation is fully taught by that lesson.

## Card coverage
29 cards cover:
1. Extravasation versus infiltration and the vesicant/irritant distinction.
2. Patient, access and infusate risk factors; clinical recognition and documentation.
3. Immediate response, aspiration, no-flush principle and prevention.
4. Osmotic, direct cytotoxic and ischaemic injury mechanisms.
5. Vasopressor injury, clinical signs, phentolamine and compress/hyaluronidase cautions.
6. Antineoplastic agent-specific compress selection.
7. Anthracycline/doxorubicin and time-critical dexrazoxane.
8. Vinca alkaloid and taxane extravasation.
9. Hyaluronidase mechanism and selected saline washout/Gault technique.
10. Surgical escalation, compartment syndrome, central-line events and delayed injury.
11. Phenytoin-associated purple glove syndrome.
12. Selected operative adjuncts for doxorubicin and retained radiographic contrast.

## Duplication and integration QA
- 29 unique card IDs and 29 unique question stems.
- No duplicate question stems within the deck.
- All section IDs exist in the selected Study Room lesson.
- No exact overlap with the existing lesson's 10 Knowledge Check prompts.
- No ID conflicts with the existing aggregate flashcard deck.
- Exactly one import and one aggregate registration.
- No Study Room content was changed.

## Clinical accuracy safeguards
- Terminology for infiltration and extravasation differs across institutions; the actual agent, concentration, volume and tissue response determine management.
- A high concentration or large volume can make an otherwise less harmful solution injurious.
- Initial management is described as stop infusion, do not flush, aspirate through the existing access before removal according to protocol, elevate when appropriate, identify the agent and document/measure the injury. Do not apply pressure or massage.
- Warm/cold compresses are not interchangeable. The 2025 ONS/ASCO guideline uses agent-specific recommendations; certainty of evidence is very low.
- Anthracycline extravasation: cold compress and dexrazoxane as soon as possible, within 6 hours, following the current three-day institutional/product protocol. Dose is intentionally not embedded in flashcards.
- Vinca alkaloid extravasation: warm compress and hyaluronidase per current agent-specific protocol.
- Taxane recommendations are conditional and evidence certainty is very low; the card does not portray the antidote as an absolute universal mandate.
- Vasopressor extravasation: phentolamine is the targeted alpha-antagonist; avoid cold compresses. Hyaluronidase is not presented as a universal antidote.
- Gault washout is a selected intervention, not a routine response to every extravasation.
- The older Pearls "necrosis interval" values are not presented as safe fixed deadlines; clinical progression and agent-specific protocols guide escalation.
- Extravasation can cause compartment syndrome; evolving pain, tense swelling, sensory or motor change and perfusion compromise require urgent assessment.
- Delayed injury after DNA-binding vesicants is acknowledged; current ONS/ASCO follow-up guidance is referenced.
- Cards remain `source-extracted`; independent specialist peer review is not claimed.

## Source and curriculum alignment
- Pearls of Wisdom, 3rd ed. (2016), Chapter 90, pp. 841–849.
- ONS/ASCO, *Guideline on the Management of Antineoplastic Extravasation*, 2025, DOI: 10.1200/OP-25-00579. Full text: https://pmc.ncbi.nlm.nih.gov/articles/PMC12463152/
- ONS/ASCO 2025 adult antineoplastic extravasation algorithm: https://www.ons.org/sites/default/files/2025-09/ons-asco-algorithm-on-antineoplastic-extravasation_09.2025.pdf
- eviQ, Extravasation management clinical procedure: https://www.eviq.org.au/clinical-resources/extravasation/4156-extravasation-management-clinical-procedure
- Irish Association for Emergency Medicine, *The Use of Vasopressor Agents by Peripheral Intravenous Infusion in Adult Patients in the Emergency Department*, Version 1.0 (2024): https://iaem.ie/wp-content/uploads/2024/02/IAEM-Clinical-Guideline-Peripheral-Vasopressors-V1.0.pdf
- Royal Children's Hospital Melbourne, Peripheral Extravasation Injuries: Initial Management and Washout Procedure (used only as supplementary procedural context, not as an adult dosing standard): https://www.rch.org.au/clinicalguide/guideline_index/Peripheral_Extravasation_Injuries/
- Janis, *Essentials of Plastic Surgery*, 3rd ed. (2022): no dedicated general IV extravasation chapter was identified in the source search. Adjacent material includes Chapter 34 soft-tissue trauma and Chapter 100 arterial injury; these are not substitutes for an extravasation guideline.
- UEMS ETR PRAS, Version 2/2024: no dedicated extravasation module was identified. Relevant broader competency anchors include emergency complex soft-tissue trauma, compartment syndrome and management of complications (critical conditions section, pp. 151–152).

## Review status
Source mapping, clinical cross-check and software QA completed. Cards remain `source-extracted`; independent specialist sign-off remains pending.

## Next Pearls flashcard chapter
**Chapter 91 — Basic Statistical Methods (printed p. 854 onward).**
