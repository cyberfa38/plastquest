# Trauma & Emergency — Curriculum and Study Room Audit

**Date:** 2026-12-04  
**Scope:** The 12 learner-facing topics currently shown in the Trauma & Emergency world.  
**Purpose:** Verify existing lessons, source coverage, renderer integration and topic boundaries before creating or releasing further lessons.  
**Status:** Initial repository/source audit completed; topic normalization and lesson work remain open.

## Executive decision

Trauma & Emergency is a cross-cutting clinical pathway, not an additional Janis textbook part. Its visible sequence must remain the 12 topics supplied in the product curriculum. The current registry is inconsistent: `src/App.tsx` shows 12 topics, while `src/data/sourceCrosswalk.ts` seeds 18. The extra registry entries include duplicated or lower-level concepts (`ABCDE primary survey`, `Soft-tissue injuries`, `Tendon and nerve injuries`) and burn-specific topics already represented in the Skin & Soft Tissue/Burns pathway. These must not become extra top-level Trauma topics.

The UEMS 2024 Lower Limb syllabus (pp. 110–112) is a major source for initial resuscitation, open fractures, debridement, stabilisation, crush/degloving, vascular assessment, compartment syndrome, orthoplastic planning and primary amputation decisions. It explicitly expects ATLS resuscitation principles, open-fracture classification, antibiotic/debridement timing, MDT communication with orthopaedics, vascular and compartment assessment, fracture stabilisation, soft-tissue coverage and salvage/amputation judgement. It is not a standalone chapter in Janis; these cross-cutting lessons must be mapped transparently to the relevant Janis chapters and UEMS competencies without inventing Janis chapter references.

## Topic-by-topic status

| Visible topic | Existing content found | Current integration / issue | Audit decision |
|---|---|---|---|
| Initial assessment and resuscitation | No dedicated lesson file found. ATLS is referenced in Janis Chapter 34 and UEMS Lower Limb syllabus. | Marked in development; no dedicated Study Room route. | Create one foundational trauma assessment/resuscitation lesson. Cover whole-patient priorities and ATLS; do not create a separate ABCDE top-level topic. |
| Soft-tissue trauma | No general extremity soft-tissue trauma lesson found. Facial soft-tissue trauma exists separately. | Marked in development. | Create a general extremity wound assessment/management lesson, with facial wounds and open-fracture-specific debridement kept in their dedicated topics. Avoid repeating facial wound repair or orthoplastic protocols. |
| Open fractures and orthoplastic care | No dedicated lesson file found. | Marked in development. | Create a dedicated orthoplastic lesson covering open-fracture assessment/classification, antibiotics, debridement timing/principles, temporary stabilisation, fixation strategy, tissue sampling, temporary dressings/NPWT, and coordinated definitive coverage. |
| Mangled extremity and salvage decisions | No dedicated lesson file found. | Marked in development. | Create a distinct decision-making lesson focused on limb viability, systemic/patient factors, injury burden, reconstructive options, functional prognosis, primary amputation considerations and shared decision-making. Do not duplicate the open-fracture operative pathway. |
| Vascular injury | No dedicated general vascular-trauma lesson found. | Existing `upperExtremityVascularLesson` is registered under Hand & Upper Extremity and covers broad vascular disorders plus upper-limb trauma; it is not a complete vascular-trauma module. | Create a cross-region acute vascular injury lesson. Reuse the upper-limb lesson only as a linked deep dive; do not relabel it as the Trauma lesson. |
| Facial soft-tissue trauma | `facialSoftTissueTraumaLesson.ts` (26,389 chars) and `FacialSoftTissueTraumaPilot.tsx` exist. The lesson declares `sourceReviewStatus: inspected` and its file comment calls it a scaffold pending independent specialist approval. | Pilot catalog key exists, so the topic displays as interactive. The sourceCrosswalk mapping currently lives under Head & Neck, not Trauma; no dedicated Trauma-domain node exists. | Existing lesson must undergo full content/MCQ audit and approval before release. Add a Trauma-world cross-link/alias to the existing Head & Neck node; do not duplicate the lesson or its question bank. |
| Nasal and ear trauma | `nasalTraumaLesson.ts` exists and is imported by App. Facial soft-tissue trauma covers some external-ear wounds. | The standalone `Nasal trauma` topic is imported, included in the direct availability set and has a dedicated Study Room renderer branch. However, the visible combined label `Nasal and ear trauma` does not match that topic or any pilot key, so the combined Trauma-world topic correctly remains in development. Ear trauma is only partially covered in the facial soft-tissue lesson. | Keep the standalone Nasal Trauma route. Audit its content and build/attach external-ear trauma coverage; the combined Trauma-world topic must not claim release until both components are covered. |
| Eyelid and ocular emergencies | Eyelid injury content exists within facial soft-tissue trauma; no dedicated ocular-emergency lesson file found. | Marked in development. | Create a focused periocular/ocular trauma lesson. Separate eyelid-margin/canalicular/levator/canthal injuries from globe-threatening injury recognition and urgent ophthalmology referral; do not duplicate routine eyelid reconstruction. |
| Hand trauma | No dedicated general hand-trauma lesson found. Existing fracture, tendon, nerve, fingertip, amputation and replantation lessons cover individual injury types. | Marked in development. | Create an integrated acute hand-trauma assessment/triage lesson that links to those specialist lessons. Avoid repeating their detailed operative content. |
| Compartment syndrome | `compartmentSyndromeLesson.ts` exists (35,215 chars); source review status is `reviewed`. Registry metadata is populated and the topic is in App's direct lesson set. | Interactive lesson route exists. UEMS mapping is indirect in the lesson metadata; the UEMS lower-limb section also explicitly includes compartment assessment/pressure measurement. | Retain. Audit question quality, section/checkpoint duplication and update its UEMS crosswalk to include the directly relevant Lower Limb syllabus pp. 110–112, while preserving accurate distinction between explicit and indirect competencies. |
| Crush and degloving | No dedicated lesson file found. Crush is mentioned in the facial soft-tissue lesson and compartment syndrome; degloving/crush are explicit in UEMS Lower Limb pp. 110–112. | Marked in development. | Create a focused injury-pattern lesson: crush physiology/systemic consequences and degloving classification, tissue viability, staged debridement, coverage and rehabilitation. Do not repeat general open-fracture or compartment syndrome lessons. |
| Tetanus and rabies considerations | Janis Chapter 34 includes tetanus status assessment and bite-wound principles; Q&A Companion Chapter 34 reinforces tetanus and bite management. Rabies assessment is present in Janis Chapter 34 (animal bites) and Chapter 95 (Hand Infections); Pearls of Wisdom also contains a rabies section, but its vaccine schedule is historical and must not be copied as current protocol. | Marked in development; no standalone lesson. | Keep as a concise infection-prophylaxis topic or integrated section, not a large standalone surgical lesson. Teach exposure assessment and the need for prompt local public-health guidance. Janis Chapters 34 and 95 support assessing animal rabies status and considering prophylaxis; do not copy historical Pearls schedules or invent current vaccine/immune-globulin regimens. |

## Confirmed implementation findings

1. `App.tsx` currently displays the exact 12-topic Trauma & Emergency list.
2. `sourceCrosswalk.ts` currently contains 18 Trauma topics and is out of sync with the visible list.
3. The extra crosswalk entries are: `ABCDE primary survey`, `Soft-tissue injuries`, `Tendon and nerve injuries`, `Burn assessment and TBSA`, `Fluid resuscitation`, `Inhalation injury`, `Escharotomy`, and `Burn wound excision and grafting`. These should not remain as separate top-level topics in this 12-item Trauma pathway. Burn topics remain in the dedicated Burns pathway.
4. `Facial soft-tissue trauma` has a pilot component, but the underlying lesson is still labelled as an inspected scaffold, not independently approved/released.
5. `Compartment syndrome` is the only one of the 12 topics with a dedicated full lesson already registered directly in the Study Room renderer.
6. `Nasal trauma` has a lesson file and import, but the Study Room renderer does not have a matching dedicated branch. The current availability set therefore risks displaying a false-positive interactive status for a route that falls through to the generic framework.
7. `Upper-extremity vascular disorders` is a separate Hand & Upper Extremity topic. It must not be treated as equivalent to a cross-region acute vascular-injury lesson.
8. The Trauma registry has now been normalized to the same 12 visible topics as App. Facial soft-tissue source metadata is mirrored to the Trauma cross-link and the existing Head & Neck node, without creating a duplicate lesson or question bank. No new lesson file or release state was created.

## Recommended implementation order

1. Normalize the Trauma source registry to the exact 12 visible topics and add explicit aliases for existing cross-domain lessons rather than duplicating them.
2. Fix the Nasal Trauma false-positive availability/renderer mismatch.
3. Complete the existing Facial Soft-Tissue Trauma audit and release decision.
4. Build the missing lessons in this order: Initial assessment and resuscitation → Soft-tissue trauma → Open fractures and orthoplastic care → Mangled extremity and salvage decisions → Vascular injury → Nasal and ear trauma → Eyelid and ocular emergencies → Hand trauma → Crush and degloving → Tetanus and rabies considerations.
5. Retain and quality-audit Compartment Syndrome rather than rebuilding it.
6. Run all three CI gates after code changes: `npm install`, `npm run build`, `npm run worker:check`. Never mark a topic Interactive/released before all three pass.

## Source mapping notes

- **UEMS 2024 ETR:** Lower Limb — Assessment and Primary Management of Lower Limb Injuries, pp. 110–111; Debridement, Stabilisation and Compartment Syndrome, pp. 111–112; Lower Limb soft-tissue reconstruction and vascular injury/amputation sections to be inspected in full before their detailed mapping is committed.
- **Janis Essentials, 3rd ed.:** Chapter 34, Facial Soft Tissue Trauma, pp. 430–443; Chapter 91, Compartment Syndrome, pp. 1260–1271; Chapter 100, Vascular Disorders of the Upper Extremity, pp. 1389–1414. These are supporting topic-specific chapters, not evidence for a nonexistent general Trauma chapter.
- **Q&A Companion:** Chapter 34, Facial Soft Tissue Trauma, pp. 305–311; Chapter 91, Compartment Syndrome, pp. 796–802; Chapter 100, Vascular Disorders of the Upper Extremity, pp. 874–883.
- **Case Review:** Case Arena only; it does not determine Study Room topic order.
- **Rabies:** Rabies is directly mentioned in Janis Chapter 34 (animal bite management) and Chapter 95 (hand bites/infections); Q&A Companion Chapter 34 reinforces bite-wound assessment. Pearls contains older protocol details and should not be treated as a current dosing schedule. Tetanus is also directly covered in Janis/Q&A Chapter 34.

## Release state

This is an audit document, not a lesson release. Trauma & Emergency remains under development as a pathway. Existing Compartment Syndrome is retained as an interactive lesson subject to final QA. Facial Soft-Tissue Trauma remains a pilot/scaffold pending review. Nasal Trauma is available as a separate Head & Neck lesson; the combined Nasal and Ear Trauma pathway remains in development until ear-trauma coverage is added.


### Additional source verification — rabies

- A targeted search of the Janis source located rabies-specific assessment in Chapter 34 (pp. 433–434 area) and Chapter 95 (p. 1326–1327 area): assess animal rabies status, consider the possibility of rabies and vaccinate/provide prophylaxis when indicated. This confirms rabies is source-supported and should remain in the twelfth topic.
- Pearls of Wisdom includes detailed historical rabies vaccine and immunoglobulin regimens. These are not to be reproduced as current protocols. Learner-facing content should explain exposure triage and urgent consultation with local public-health/infectious-disease guidance; any schedule/dose must be based on current local protocol, not a dated board-review table.


### Registry normalization commit

- Updated the Trauma topic seed to exactly the 12 learner-facing topics in `App.tsx`. Removed the duplicate/subtopic entries and burn-specific entries from the Trauma registry.
- Mirrored the existing Facial Soft-Tissue Trauma source mapping to the Trauma-domain cross-link while retaining the original Head & Neck node. This is metadata reuse only: the same lesson and Knowledge Check bank remain the single content source.
- Commit: `0fa7bddfc3ee1561128702c90a03143d09b5a09b`. CI is pending verification.


## 2026-12-04 — Initial assessment and resuscitation lesson added

- Created `src/LearningEngine/initialAssessmentResuscitationLesson.ts`.
- Added 10 teaching sections and 10 original single-best-answer Knowledge Check questions with explanatory rationales. The lesson-level Knowledge Check is the primary recall test; no repeated section-level answer reveals were added.
- Added the lesson import, direct availability entry and dedicated Study Room renderer branch in `src/App.tsx`.
- Added source mapping and UEMS competencies to the Trauma curriculum node in `src/data/sourceCrosswalk.ts`.
- Scope deliberately focuses on whole-patient trauma assessment, trauma-team organisation, ABCDE, immediate haemorrhage control, adjuncts, reassessment, secondary survey and handover. Detailed facial wound repair remains in Facial Soft-Tissue Trauma; open-fracture surgery, vascular repair, limb salvage and compartment management remain in their dedicated lessons.
- Sources mapped: Janis Essentials Chapter 34 (pp. 430–443) and Q&A Companion Chapter 34 (pp. 305–311) for ATLS-first facial trauma assessment; UEMS 2024 Craniomaxillofacial trauma (pp. 72–73) and Lower Limb Assessment and Primary Management (pp. 110–111) for trauma-team, ATLS and initial injury assessment competencies.
- Lesson source status is `inspected`, not `reviewed` or `approved`. It must undergo independent clinical/editorial review before it is considered release-ready.
- CI run `47344741065` passed all three required checks: `npm install`, `npm run build`, `npm run worker:check`.
- Lesson commit: `987dd283157c4dc4f438f81124f670d27200eac4`; App integration commit: `2d8c390deecf8b79e430b7e331ae1d0836d8b9ee`; crosswalk commit: `3cf90d0994b8b3d22e30f0d5a5b0504a445813c9`.
- Next topic in the agreed Trauma sequence: **Soft-tissue trauma**. Before authoring it, define its extremity/general wound scope to avoid duplicating facial soft-tissue trauma and open-fracture debridement.


## 2026-12-04 — Soft-tissue trauma lesson added

- Created `src/LearningEngine/softTissueTraumaLesson.ts` with 9 teaching sections and 10 original single-best-answer Knowledge Check questions.
- Added dedicated import, direct availability entry and Study Room renderer branch in `src/App.tsx`.
- Added source mapping and UEMS competency metadata to the Trauma `Soft-tissue trauma` node in `src/data/sourceCrosswalk.ts`.
- Source review: Janis Essentials Chapter 2, *General Management of Complex Wounds* (pp. 12–19); Chapter 17, *Basics of Plastic Surgery Wound Closure* (pp. 225–228); Q&A Companion Chapters 2 (pp. 17–19) and 17 (pp. 158–165); UEMS 2024 Lower Limb (pp. 110–112).
- Scope is acute extremity soft-tissue wounds after initial whole-patient resuscitation. It covers mechanism, focused history/examination, neurovascular and tendon assessment, tissue viability, irrigation, foreign-body removal, debridement, closure choices, temporary wound care and follow-up.
- Explicit boundaries: facial wound repair remains in Facial Soft-Tissue Trauma; open-fracture classification, antibiotics, fixation and orthoplastic timing remain in Open Fractures and Orthoplastic Care; detailed crush/degloving injury patterns remain in Crush and Degloving. This lesson does not create duplicate lessons for these topics.
- Learner-facing questions and teaching contain no source-attribution wording. The Knowledge Check explanations add clinical reasoning rather than simply repeating the answer. No section-level checkpoint answer reveals duplicate the lesson-level Knowledge Check.
- Lesson source status is `inspected`, not independently clinically approved. Do not mark as fully released until independent review and CI confirmation.
- Commits: lesson `ad1fa7e13d8688219d03ca51bade69ab594cd281`; App integration `30bf93e5ff27c83d7ab43f6ffc10bd06afba7fde`; lesson source metadata `cd9b656f39052f3991cf4829a787d71c236ff0b0`; crosswalk `3be46f6afa76182e055508ce64ce340eec604826`.
- CI runs for these commits are in progress at the time of this update; do not claim success until all three checks are completed successfully.
- Next topic in the agreed order: **Open fractures and orthoplastic care**. Inspect the relevant UEMS Lower Limb pages 110–112 and the exact Janis/Q&A open-fracture and soft-tissue coverage chapters before authoring. Keep the general wound assessment material here and avoid repeating it.


## 2026-12-04 — Vascular injury implementation and overlap correction

- Trauma topic 5, **Vascular injury**, now has a dedicated Study Room lesson with 10 teaching sections, 10 original Knowledge Check questions and an oral challenge.
- Source mapping: Janis Essentials Chapter 100 (pp. 1390–1393); Q&A Companion Chapter 100 (pp. 874–879); UEMS 2024 Lower Limb (pp. 110–114), Hand Surgery and Microsurgery (pp. 84–95, 121–123), and critical conditions (pp. 151–152).
- A duplication audit found that the existing Hand & Upper Extremity `upperExtremityVascularLesson.ts` included acute traumatic arterial injury. The dedicated Trauma lesson now owns acute traumatic arterial injury content. The broader Hand lesson had its traumatic injury, repair and paediatric pulseless-hand teaching sections and three corresponding questions removed; non-traumatic vascular disorders remain there.
- Replantation remains separate and continues to cover complete amputation, replantation/revascularisation of an attached amputated part and microsurgical replantation pathways.
- Internal review: `docs/content-reviews/VASCULAR_INJURY_REVIEW.md`.
- Source status is `inspected`; independent clinical/editorial approval is pending.
- CI initially caught two missing commas caused by the automated extraction of trauma sections from the broader vascular lesson. These were corrected in commit `aef2484855a1099b011eba140a5db114d52fdef0`; the final CI run must be checked before release.
- Next topic in the exact Trauma sequence: **Facial soft-tissue trauma**. Audit the existing lesson and pilot status before editing or creating content.


## 2026-12-04 — Facial soft-tissue trauma audit (existing lesson retained)

- Confirmed the existing lesson is `src/LearningEngine/facialSoftTissueTraumaLesson.ts`, with 12 teaching sections and 15 original Knowledge Check questions. It is registered in `pilotLessonCatalog.tsx` through `FacialSoftTissueTraumaPilot.tsx`; the Trauma topic therefore resolves to an interactive lesson rather than a missing route.
- Source mapping remains Janis Essentials Chapter 34 (pp. 430–443), Q&A Companion Chapter 34 (pp. 305–311), and UEMS 2024 Craniomaxillofacial trauma (pp. 72–73). The same lesson is cross-linked to Head & Neck and Trauma; no duplicate lesson or question bank is needed.
- The lesson's teaching sections cover ATLS priorities, wound classification, examination before local anaesthesia, haemostasis, irrigation/debridement, primary repair, bites, specialised facial structures, lip/oral wounds, periocular/nasal wounds, ear/scalp wounds, avulsion/tissue loss and aftercare.
- Audit found one learner-facing source attribution: “the Essentials chapter notes that”. This has been rewritten as a source-free clinical statement in commit `ccbfa1171b6e582e7ccdb0ad58d5ed1c62e3842d`.
- Boundary for the later dedicated topics: **Eyelid and ocular emergencies** should go deeper into globe-threatening injury, ocular assessment, complex eyelid structures and urgent ophthalmic management; the current facial wound lesson provides recognition and referral in the context of general facial lacerations. **Nasal and ear trauma** should focus on cartilage/framework injuries, septal haematoma, avulsion and reconstruction-specific decisions; the current lesson retains general wound care and superficial closure principles.
- The pilot component's source status is `inspected`, and its own file comment states independent specialist approval is pending. Do not mark it fully clinically approved or create another lesson until that review is completed.


## 2026-12-04 — Nasal and ear trauma implementation

- Reused the existing nasal trauma lesson and extended it to satisfy the combined Trauma topic `Nasal and ear trauma`; no duplicate lesson was created.
- Added auricular trauma assessment and management sections covering pinna haematoma, cartilage viability, external auditory canal injury, traumatic ear amputation/replantation referral, frostbite and burns.
- Added five original Knowledge Check questions and source mapping to Janis Essentials Chapter 34 (pp. 438–440), Chapter 35 (pp. 455–456), Q&A Companion Chapter 43 (pp. 395–396), Chapter 35 (pp. 317–318), and UEMS 2024 (pp. 71–73).
- Added the Trauma alias and direct Study Room route; the existing Head & Neck `Nasal trauma` alias continues to use the same lesson content.
- Facial soft-tissue trauma was narrowed to general facial wound care and recognition of ear haematoma; detailed auricular haematoma and specific ear injury management now belongs in the combined Nasal and ear module.
- Internal review: `docs/content-reviews/NASAL_AND_EAR_TRAUMA_REVIEW.md`.
- CI for the latest nasal/ear code commits is pending. Independent clinical/editorial approval remains pending.


## 2026-12-04 — Eyelid and ocular emergencies implementation

- Added a dedicated Trauma & Emergency lesson after auditing existing facial trauma, facial soft-tissue trauma, eyelid reconstruction, blepharoplasty and blepharoptosis lessons. No existing lesson covered the complete acute ocular emergency pathway.
- New lesson: `src/LearningEngine/eyelidOcularEmergenciesLesson.ts`, 10 teaching sections, 11 original Knowledge Check questions and an oral challenge.
- Scope includes safe ocular examination, open-globe protection, orbital compartment syndrome/retrobulbar haematoma, chemical eye injury, corneal abrasion, hyphema, traumatic mydriasis, posterior segment injury, traumatic optic neuropathy, retinal arterial occlusion and complex eyelid injury recognition/referral.
- Integrated direct Study Room route and source mapping. Source verification: Janis Essentials Chapter 35 (pp. 467–469) and Chapter 34 (pp. 438–439); Q&A Companion Chapter 35 (pp. 321–322) and Chapter 34 (p. 309); UEMS 2024 Craniomaxillofacial trauma (pp. 70–73).
- Added cross-links in Facial trauma and Facial soft-tissue trauma to keep their roles at initial recognition and escalation. Eyelid reconstruction and blepharoplasty remain separate elective/reconstructive and postoperative pathways.
- Internal review: `docs/content-reviews/EYELID_OCULAR_EMERGENCIES_REVIEW.md`.
- Clinical safeguards: no pressure/tonometry for suspected open globe; no delay to irrigation for chemical injury or decompression for clear orbital compartment syndrome; traumatic optic neuropathy treatment is specialist-led; no routine high-dose steroid recommendation.
- Source status is `inspected`, not independently clinically approved. Latest CI for all code changes is pending verification.
- Next exact topic: **Hand trauma**, starting with an audit of existing hand injury modules to avoid duplication.


## 2026-12-04 — Hand trauma implementation

- Audited existing Basic Hand Examination, carpal/distal radius/metacarpal/phalangeal fracture, flexor/extensor tendon, peripheral nerve, fingertip/nail-bed, amputation, replantation, infection, vascular and compartment syndrome lessons.
- Created one integrated Trauma lesson, `src/LearningEngine/handTraumaLesson.ts`, with 9 teaching sections, 10 original Knowledge Check questions and an oral challenge.
- Scope is acute first-contact triage, safe initial care, pre-anaesthetic examination, targeted imaging, high-risk patterns and referral. It links to existing specialist lessons rather than duplicating their detailed classifications or operative techniques.
- Integrated direct Study Room route and source mapping. Sources: Janis Essentials Chapter 71 (pp. 975–987), Q&A Companion Chapter 71 (pp. 633–638), Janis Chapters 85/91/95, and UEMS 2024 Hand Surgery (pp. 84–95) and critical conditions/index procedures (pp. 151–152).
- Internal review: `docs/content-reviews/HAND_TRAUMA_REVIEW.md`.
- Source status `inspected`; independent clinical/editorial approval pending. CI for the latest hand trauma code commits is pending verification.
- Next exact topic: **Compartment syndrome**. Audit the existing lesson; do not create a duplicate.


## 2026-12-04 — Compartment syndrome audit and UEMS mapping correction

- Retained the existing 20-section, 20-question `compartmentSyndromeLesson.ts`; no duplicate lesson was created. The lesson has no section-level checkpoints, so no repeated reveal-answer content was found.
- Corrected the previous UEMS mapping: the UEMS 2024 Lower Limb section pp. 110–112 directly specifies compartment syndrome management, pathophysiology, raised-pressure monitoring, pressure measurement and release of the four leg compartments. Hand Surgery and Microsurgery remain supporting context.
- Removed a learner-facing source-awareness question asking which UEMS competency supported compartment syndrome. Replaced it with a clinical question on the fact that palpable pulses do not exclude compartment syndrome.
- Replaced the chronic exertional syndrome question with an acute hand compartment syndrome scenario. The final section keeps only a short differential contrast; the Trauma topic remains acute compartment syndrome focused.
- Internal review: `docs/content-reviews/COMPARTMENT_SYNDROME_REVIEW.md`.
- Lesson source metadata remains `reviewed`; CI for the latest lesson/crosswalk corrections is pending verification.
- Next exact topic: **Crush and degloving**, after audit of overlap with soft-tissue trauma, open fractures, compartment syndrome and reconstruction modules.


## 2026-12-04 — Crush and degloving implementation

- Audited overlap with Soft-tissue trauma, Open fractures and orthoplastic care, Compartment syndrome and Mangled extremity and salvage decisions. No dedicated crush/degloving lesson existed.
- Created `src/LearningEngine/crushDeglovingLesson.ts` with 9 teaching sections, 10 original Knowledge Check questions and an oral challenge.
- The module focuses on crush physiology/systemic complications, open and closed degloving, circumferential and multiplanar injury patterns, tissue viability, closed internal degloving/Morel-Lavallée lesions, investigations and staged management.
- General wound care, open-fracture debridement/fixation, fasciotomy and limb salvage/amputation decisions remain in their dedicated lessons; the new module links to them instead of duplicating their detailed operative content.
- Sources: Janis Essentials Chapter 67 (pp. 902–905, 915–916), Chapter 17 (pp. 236–237), Chapter 91 (pp. 1260–1271); Q&A Companion Chapter 67 (pp. 595–596); UEMS 2024 Lower Limb (pp. 110–112).
- Internal review: `docs/content-reviews/CRUSH_AND_DEGLOVING_REVIEW.md`.
- Source status `inspected`; independent clinical/editorial approval pending. CI for current code changes is pending.
- Next exact topic: **Tetanus and rabies considerations**; audit existing bite and infection lessons before creating a concise exposure/prophylaxis pathway. Do not copy dated vaccine schedules.


## 2026-12-04 — Tetanus and rabies considerations implemented; Trauma sequence complete

- Audited Soft-tissue trauma, Hand infections and Facial soft-tissue trauma. Existing modules mention tetanus status and rabies risk but do not provide a complete exposure-based prophylaxis pathway.
- Created `src/LearningEngine/tetanusRabiesLesson.ts` with 7 concise teaching sections, 8 original Knowledge Check questions and an oral challenge.
- Added direct Study Room routing and source mapping. Sources: Janis Essentials Chapter 34 (pp. 431–434), Chapter 95 (pp. 1326–1327), and Q&A Companion Chapter 34 (pp. 306–307).
- No standalone tetanus/rabies prophylaxis competency was identified in the cited UEMS PRAS curriculum; the source crosswalk records this explicitly rather than inventing one.
- Updated Hand Infections, Facial Soft-Tissue Trauma and Soft-Tissue Trauma with cross-links. They retain bite infection, debridement, antibiotic and wound closure teaching; the new module owns the separate tetanus/rabies exposure decision.
- No historical vaccine schedules, doses or immunoglobulin regimens are copied. Exact prophylaxis follows current local public-health guidance.
- Internal review: `docs/content-reviews/TETANUS_RABIES_REVIEW.md`.
- Source status `inspected`; independent clinical/editorial approval pending. CI for the latest Tetanus/Rabies code changes is pending verification.
- **Trauma & Emergency 12-topic sequence is now implemented/audited.** After CI, resume the paused Global Study Room Coverage Audit as recorded in the master roadmap.
