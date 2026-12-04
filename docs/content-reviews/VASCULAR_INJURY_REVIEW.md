# Vascular Injury — Internal Content Review

**Date:** 2026-12-04  
**Status:** Source-inspected; independent clinical/editorial approval pending  
**Learner-facing source citations:** Prohibited. Provenance is retained only in this internal document and lesson metadata.

## Source verification

- **Janis Essentials of Plastic Surgery, 3rd ed. (2022), Chapter 100 — Vascular Disorders of the Upper Extremity, pp. 1390–1393.** Inspected the upper-limb trauma section: clinical signs that raise suspicion of arterial injury, urgent exploration, imaging in stable equivocal cases, open arterial injuries, primary repair versus vein grafting, radial/ulnar artery considerations and vascularised coverage.
- **Essentials of Plastic Surgery: Q&A Companion, 2nd ed. (2023), Chapter 100, pp. 874–879.** Inspected clinical assessment, imaging, acute arterial ischaemia and paediatric supracondylar fracture with persistent perfusion compromise.
- **UEMS ETR PRAS 2024, Lower Limb, pp. 110–114.** Inspected the lower-limb injury module, including vascular assessment, assessment of injury severity, vascular injury and amputation competencies.
- **UEMS ETR PRAS 2024, Hand Surgery and Microsurgery, pp. 84–95 and 121–123; critical conditions pp. 151–152.** Mapped emergency upper-limb trauma including revascularisation and microsurgical vessel repair.

## Scope

The new Trauma & Emergency lesson is focused on acute traumatic arterial injury of the upper and lower limbs:
- Hard and soft signs
- Distal perfusion and neurological examination
- Haemorrhage control and damage-control coordination
- CTA, duplex and catheter angiography selection
- Urgent exploration versus imaging in stable equivocal cases
- Primary repair and interposition grafting
- Coordination with fracture stabilisation and soft-tissue reconstruction
- Reperfusion injury, compartment syndrome and postoperative monitoring

## Duplication audit and separation

The existing **Upper-extremity vascular disorders** lesson previously contained a mixed set of acute traumatic injury and non-traumatic/chronic vascular topics. To avoid duplicate teaching:
- Removed the three trauma teaching sections covering recognition of traumatic arterial injury, arterial repair and closed/paediatric injury.
- Removed three matching Knowledge Check questions (expanding forearm haematoma, short-segment primary repair and paediatric pulseless hand).
- Retained upper-extremity vascular anatomy, clinical vascular examination, noninvasive investigations and imaging principles where relevant to the remaining non-traumatic vascular disorders.
- Added a learner-facing note directing acute traumatic arterial injury to the dedicated Trauma & Emergency lesson.
- Retained non-traumatic acute arterial embolism, Raynaud phenomenon, Buerger disease, thoracic outlet syndrome, aneurysms, hypothenar hammer syndrome, vascular anomalies and glomus tumour in the existing Hand & Upper Extremity lesson.
- Replantation remains separate: it addresses complete amputation, part preservation, replantation/revascularisation of an attached amputated part, microsurgical technique and postoperative monitoring. This new lesson addresses acute traumatic arterial injury and limb perfusion, not the full replantation pathway.

## Clinical/editorial safeguards

- Hard signs with threatened perfusion are not delayed for imaging.
- CTA is framed for stable patients with equivocal findings; catheter angiography is described as invasive and potentially therapeutic.
- Doppler signals are not treated as proof of adequate distal tissue perfusion.
- Primary repair is conditional on a tension-free anastomosis; longer defects may require interposition grafting.
- Forearm artery repair guidance is not generalised to all limb vessels.
- Fasciotomy is not described as mandatory after every revascularisation.
- Tourniquet, packing and damage-control decisions are tied to trauma protocols and patient physiology.
- Temporary shunting is described only as an option in selected damage-control circumstances, not as a routine step.
- Antibiotic, anticoagulation and other drug regimens are not hard-coded; these remain protocol- and case-dependent.
- Learner-facing teaching and questions contain no source-attribution wording.
- Ten original Knowledge Check questions have explanatory clinical rationales.

## Implementation

- Lesson: `src/LearningEngine/vascularInjuryLesson.ts`
- Study Room import, direct availability and renderer: `src/App.tsx`
- Acute trauma content removed from the broader Hand & Upper Extremity lesson: `src/LearningEngine/upperExtremityVascularLesson.ts`
- Curriculum mapping: `src/data/sourceCrosswalk.ts`
- Source status: `inspected`; not independently clinically approved.
- CI must pass `npm install`, `npm run build` and `npm run worker:check` before release.
