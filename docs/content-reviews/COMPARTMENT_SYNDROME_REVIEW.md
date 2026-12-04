# Compartment Syndrome — Internal Content Review

**Date:** 2026-12-04  
**Status:** Existing lesson audited and refined; source-reviewed. Independent clinical/editorial approval remains a separate release gate.

## Existing lesson audit

- Existing file: `src/LearningEngine/compartmentSyndromeLesson.ts`.
- Retained the existing 20-section lesson and 20-question Knowledge Check; no duplicate lesson was created.
- Confirmed there are no section-level checkpoints, so there is no repeated reveal-answer content.
- Reviewed the clinical sequence: definition/pathophysiology, causes, upper/lower limb compartments, early signs, serial examination, pressure measurement, investigations, differential diagnosis, ATLS priorities, fasciotomy timing and approaches, postoperative care/rhabdomyolysis, wound closure, delayed presentation and Volkmann contracture.
- The chronic exertional condition remains only as a brief differential contrast in the final synthesis section; the Trauma lesson remains focused on acute compartment syndrome.

## Source verification and UEMS correction

- **Janis Essentials of Plastic Surgery, 3rd ed. (2022), Chapter 91, pp. 1260–1271.** Existing source review includes acute and chronic compartment syndrome, pressure thresholds, clinical diagnosis, fasciotomy, upper/lower limb anatomy, delayed diagnosis, rhabdomyolysis and Volkmann contracture.
- **Essentials of Plastic Surgery: Q&A Companion, 2nd ed. (2023), Chapter 91, pp. 796–802.** Existing question review covers pressure thresholds, forearm/leg compartments, clinical assessment, fasciotomy indications and operative approaches.
- **UEMS ETR PRAS 2024, Lower Limb — Debridement, Stabilisation and Compartment Syndrome, pp. 110–112.** Direct competency source: pathophysiology, raised-pressure monitoring and interpretation, compartment pressure measurement, fasciotomy-line access and release of the four leg compartments.
- **UEMS Hand Surgery, pp. 84–85, and Microsurgery, pp. 121–122.** Retained as supporting context for acute hand assessment and vascular/reperfusion issues, not as the primary compartment-syndrome mapping.
- Corrected the previous crosswalk description that called the UEMS mapping indirect. The UEMS Lower Limb section directly names compartment syndrome and fasciotomy competencies.

## Knowledge Check quality correction

- Found one prohibited source-awareness question asking which UEMS competency supported compartment syndrome assessment. Replaced it with a clinical question testing the principle that palpable distal pulses do not exclude acute compartment syndrome.
- Replaced the chronic exertional syndrome Knowledge Check item with a hand compartment syndrome scenario, keeping the module aligned with acute trauma.
- Retained 20 original clinically focused questions with explanatory rationales.

## Clinical/editorial safeguards

- Pain out of proportion and pain on passive stretch are prioritised as early findings; pulselessness and paralysis are late signs.
- Delta pressure is interpreted with clinical findings and haemodynamic context; no single pressure value replaces judgement.
- Serial examinations are emphasised; unreliable patients require a lower threshold for pressure measurement and senior review.
- External constriction is removed promptly; fasciotomy is complete and timely when indicated.
- Late established necrosis is not presented as an automatic fasciotomy indication; senior multidisciplinary assessment is required.
- Rhabdomyolysis, renal injury, wound closure and Volkmann contracture remain covered.
- Learner-facing source-awareness wording has been removed.

## Files and commits

- Lesson correction: `src/LearningEngine/compartmentSyndromeLesson.ts` — `2be1f6b4cc097ea760abfad81e9cf3c22b0edaba`
- Crosswalk correction: `src/data/sourceCrosswalk.ts` — `9df79a82d86334cf73f5622772e7f6f1abf8e342`
- Source metadata status remains `reviewed`.
- CI must pass `npm install`, `npm run build` and `npm run worker:check` before release.
