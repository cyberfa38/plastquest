# Eyelid and Ocular Emergencies — Internal Content Review

**Date:** 2026-12-04  
**Status:** Source-inspected; independent clinical/editorial approval pending.  
**Learner-facing source citations:** Prohibited. Provenance is retained only in internal review documentation and lesson metadata.

## Source verification

- **Janis Essentials of Plastic Surgery, 3rd ed. (2022), Chapter 35 — Facial Skeletal Trauma, pp. 467–469.** Inspected ophthalmic consequences of facial trauma, chemical injury, corneal abrasion, hyphema, posterior segment injury, traumatic optic neuropathy, orbital apex/superior orbital fissure syndromes and traumatic carotid-cavernous fistula.
- **Janis Essentials of Plastic Surgery, 3rd ed. (2022), Chapter 34 — Facial Soft Tissue Trauma, pp. 438–439.** Inspected eyelid margin and lamellar injury, levator and canthal tendon injury, corneal protection and lacrimal canalicular injury.
- **Essentials of Plastic Surgery: Q&A Companion, 2nd ed. (2023), Chapter 35 — Ophthalmic Emergencies, pp. 321–322.** Inspected central retinal artery occlusion, chemical eye injury and retrobulbar haematoma emergency content.
- **Essentials of Plastic Surgery: Q&A Companion, 2nd ed. (2023), Chapter 34 — Lacrimal Apparatus, p. 309.** Mapped to canalicular injury in medial lower-eyelid wounds and specialist repair.
- **UEMS ETR PRAS 2024, Craniomaxillofacial Trauma, pp. 70–73.** Inspected the vision-threatening injury objectives, orbital and eyelid assessment, retrobulbar haemorrhage and urgent multidisciplinary management competencies.

## Existing-content audit

- `facialTraumaLesson.ts` already includes basic visual acuity, pupil, ocular motility and globe-position examination plus recognition of orbital compartment syndrome and urgent escalation. It does not provide a dedicated emergency ocular management pathway.
- `facialSoftTissueTraumaLesson.ts` covers facial lacerations, basic periocular wound examination, eyelid margin/canalicular recognition and referral. It is not a dedicated globe or orbital emergency lesson.
- `eyelidReconstructionLesson.ts` covers elective/defect-based eyelid reconstruction, lamellae, flaps, grafts and canthal reconstruction. It is not an acute ocular trauma module.
- `blepharoplastyLesson.ts` covers postoperative retrobulbar haematoma as a blepharoplasty complication; the new module focuses on traumatic orbital compartment syndrome and cross-links the postoperative topic.
- `blepharoptosisLesson.ts` covers ptosis diagnosis and surgery, not acute globe-threatening trauma.
- No dedicated Trauma & Emergency lesson for acute ocular and eyelid emergencies was present. A new lesson is therefore justified, with explicit boundaries to avoid duplicating the existing pathways.

## New lesson scope

Ten teaching sections and eleven original single-best-answer Knowledge Check questions cover:
- First priorities and a safe ocular examination
- Suspected open-globe injury and eye protection
- Orbital compartment syndrome/retrobulbar haematoma and urgent decompression pathway
- Chemical eye injury and immediate irrigation
- Corneal abrasion, hyphema, traumatic mydriasis and other anterior segment injuries
- Posterior segment injury, traumatic optic neuropathy and retinal arterial occlusion
- Eyelid lacerations involving margin, levator, canthal tendons and canalicular system
- Imaging, referral, multidisciplinary sequencing and oral-board presentation

## Duplication boundaries

- Facial trauma remains the initial screening and escalation framework; detailed ocular emergency management belongs in this new module.
- Facial soft-tissue trauma retains general wound assessment and closure; complex globe, orbital and eyelid emergencies are escalated to this module.
- Eyelid reconstruction retains defect-based reconstructive surgery; no flap or graft reconstruction teaching is duplicated here.
- Blepharoplasty retains postoperative retrobulbar haematoma complications; this module addresses traumatic orbital compartment syndrome.
- Facial fracture reduction and fixation are outside scope. Associated orbital fracture patterns are not taught as a separate fracture topic; the module focuses on vision-threatening clinical signs and emergency response.

## Clinical/editorial safeguards

- Suspected open globe: rigid shield, no pressure, no tonometry, no removal of embedded objects and urgent ophthalmology care.
- Orbital compartment syndrome: clinical diagnosis; urgent decompression by a trained clinician when indicated; do not wait for routine imaging.
- Chemical injury: immediate copious irrigation before full history or transfer; pH and particulate checks follow initial irrigation.
- Hyphema and posterior segment injuries: urgent ophthalmology assessment and monitoring; avoid unsupervised treatment regimens.
- Traumatic optic neuropathy: steroids or optic canal decompression are not presented as routine treatment; decisions are specialist-led.
- Central retinal artery occlusion is identified as a time-critical diagnosis requiring immediate specialist/stroke-pathway assessment; no universally proven treatment is promised.
- Complex eyelid injuries are recognised and referred; detailed repair techniques remain in the appropriate facial wound or reconstructive lesson.
- Learner-facing content contains no source-attribution wording.

## Implementation

- Lesson: `src/LearningEngine/eyelidOcularEmergenciesLesson.ts`
- Study Room import, availability and renderer: `src/App.tsx`
- Curriculum mapping: `src/data/sourceCrosswalk.ts`
- Facial trauma and facial soft-tissue overlap clarifications: `src/LearningEngine/facialTraumaLesson.ts` and `src/LearningEngine/facialSoftTissueTraumaLesson.ts`
- Source status: `inspected`; not independently clinically approved.
- CI must pass `npm install`, `npm run build` and `npm run worker:check` before release.
