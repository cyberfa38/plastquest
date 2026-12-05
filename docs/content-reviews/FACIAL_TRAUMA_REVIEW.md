# Facial Trauma — Source and Study Room Audit

**Date:** 2026-12-05  
**Lesson:** `src/LearningEngine/facialTraumaLesson.ts`  
**Topic key:** `Facial trauma`  
**Scope:** Initial assessment and prioritisation only. Fracture-pattern/definitive fracture treatment remains outside this lesson; facial soft-tissue wound repair remains in its separate lesson.  
**Review status:** Source-inspected / source-mapped; independent specialist clinical validation pending.

## Sources inspected

1. **Jeffrey E. Janis, _Essentials of Plastic Surgery_, 3rd ed. (2022), Chapter 35: Facial Skeletal Trauma, pp. 444–449.** Inspected for mechanisms, associated injuries, airway threats, haemorrhage, cervical spine precautions, neurological injury, history, physical examination and initial investigation.
2. **_Essentials of Plastic Surgery: Q&A Companion_ (2023), Chapter 35: Facial Skeletal Trauma, pp. 315–324.** Inspected for initial assessment, imaging, associated injuries, emergency recognition and treatment sequencing.
3. **_Plastic and Reconstructive Surgery Board Review: Pearls of Wisdom_, Chapter 46: Facial Trauma, pp. 443–454.** Inspected for facial skeleton/orbital anatomy, CT imaging, airway and tracheostomy considerations, skull-base warning signs and associated injuries.
4. **_Plastic Surgery Case Review: Oral Board Study Guide_ (2014), Section I: Facial Fractures, Chapters 1–4.** Inspected for general ATLS-first assessment, focused history and examination, and maxillofacial CT principles only. Fracture-specific classification and definitive fixation content were not imported into this lesson's scope.
5. **UEMS 2024.31 Revised ETR, Craniomaxillofacial Trauma, printed pp. 70–73.** Directly inspected. The curriculum specifies ATLS/trauma-team practice, airway management, nasal/orbital/ear/dental/cranial nerve examination, retrobulbar haemorrhage and white-eye blow-out recognition, imaging, epistaxis/septal haematoma management and multidisciplinary planning.

## Existing lesson and integration inventory

- 13 teaching sections in the existing order.
- 13 section-level checkpoints, each with question, expected answer and explanation.
- 15 final MCQs with unique IDs (`ft-q01`–`ft-q15`), five options each and valid correct indices.
- Existing checkpoint and final-MCQ data were preserved. No question, answer key, section, route or teaching prose was changed.
- Updated internal source metadata to include Pearls of Wisdom Chapter 46 and the relevant general-assessment portions of Case Review Section I.
- Corrected UEMS source metadata from `mappingVerified: false` / `contentInspected: false` to verified/inspected, with the specific Craniomaxillofacial Trauma mapping and printed pages 70–73.
- Confirmed `src/App.tsx` imports and renders `facialTraumaLesson` through `LessonRenderer` for the visible “Facial trauma” topic.
- Confirmed the matching `lessonSearchIndex.ts` entry and the Head & Neck topic entry in `sourceCrosswalk.ts`.
- This is a direct App lesson, not a pilot-catalog lesson. No pilot wrapper was expected or required.

## Source-alignment findings

### Broadly aligned

The lesson is broadly aligned with Janis, Q&A Companion, Pearls and UEMS on:
- treating facial trauma as a whole-patient/polytrauma problem;
- ATLS primary survey and prioritising airway, circulation, cervical spine and disability;
- recognising airway compromise from oedema, bleeding, loose teeth and loss of mandibular support;
- searching for non-facial sources of shock after controlling visible facial bleeding;
- maintaining spinal precautions and preventing hypoxia/hypotension in traumatic brain injury;
- mechanism-focused history and baseline occlusion/globe-position questions;
- systematic external, intraoral, ocular, sensory and motor examination;
- CT maxillofacial imaging and coordination with head/cervical spine imaging;
- recognising time-critical orbital injury and suspected CSF leak;
- multidisciplinary planning and timing according to physiology and associated injuries.

### UEMS and source coverage gaps

1. **Nasal/septal examination:** UEMS explicitly lists assessment of nasal bones, cartilages and septum. The lesson inspects the nose and facial skeleton but does not explicitly teach a focused septal examination.
2. **Epistaxis and septal haematoma:** UEMS includes management of epistaxis and septal haematoma, including severe midface bleeding. The lesson covers haemorrhage and packing after airway security but does not explicitly name septal haematoma or provide its recognition/management pathway.
3. **Dental trauma:** The lesson notes missing/mobile teeth and dental injury, but does not explicitly teach avulsion/subluxation recognition and immediate dental management, which UEMS expects.
4. **White-eye blow-out:** The lesson covers retrobulbar haemorrhage/orbital compartment syndrome and urgent escalation, but does not explicitly identify the paediatric white-eye blow-out pattern.
5. **Lacrimal apparatus:** UEMS lists examination of the lacrimal apparatus. The lesson's ocular assessment is broad but does not explicitly name lacrimal system examination.
6. **Foreign bodies embedded in bone:** UEMS expects recognition of facial lacerations caused by blunt trauma with foreign bodies embedded in bone. Detailed wound management is intentionally separated into Facial soft-tissue trauma, but the initial assessment lesson could at least flag this possibility.
7. **Carotid-cavernous fistula:** Pearls identifies pulsatile proptosis, headache, visual loss, diplopia and ocular/periorbital erythema as warning signs of a post-traumatic carotid-cavernous fistula. The lesson covers skull-base/CSF leak warning signs but not this vascular warning pattern.
8. **Scope boundary:** The lesson intentionally does not teach detailed fracture classification, reduction or fixation. This is consistent with the code's scope comment, but the comment points to a separate “Facial fractures” topic. The existing project exclusion for facial-fracture topics must be reconciled before that topic is audited; no fracture lesson was changed here.

## Knowledge Check quality findings

- **Section checkpoints:** 13/13 present.
- **Final MCQs:** 15/15 present, unique IDs, five options each and valid correct indices.
- Several section checkpoints substantially duplicate final MCQs:
  - `scope-and-priorities` checkpoint / `ft-q01` (ATLS first priority in hypotensive high-energy trauma);
  - `circulation-haemorrhage` checkpoint / `ft-q03` (persistent shock after visible facial bleeding is controlled);
  - `disability-secondary-injury` checkpoint / `ft-q04` (hypoxia and hypotension after TBI);
  - `history` checkpoint / `ft-q05` (pre-injury occlusion and globe position);
  - `cranial-nerve-ocular` checkpoint / `ft-q09` (baseline nerve examination before local anaesthetic);
  - `imaging` checkpoint / `ft-q11` (CT as the key imaging study);
  - `time-critical-ocular` checkpoint / `ft-q13` (tense proptotic orbit and reduced vision);
  - `clinical-synthesis` checkpoint / `ft-q15` (structured initial trauma approach).
- The final bank also has broad conceptual overlap between `ft-q01` and `ft-q15`.
- These repetitions were recorded, not edited, because the current audit preserves existing checkpoint and MCQ content pending approval.

## What was not changed

- No existing clinical teaching prose was rewritten.
- No existing checkpoint, final MCQ, answer key or explanation was changed.
- No topic key, route, Study Room order or renderer behaviour was changed.
- No independent specialist clinical approval is claimed.

## Audit outcome

- Source inspection: complete for the relevant available material.
- Lesson source metadata: five source families recorded; UEMS mapping verified for printed pp. 70–73.
- Section checkpoint coverage: 13/13.
- Final MCQ inventory: 15/15 preserved.
- App direct route, LessonRenderer integration, search-index and source-crosswalk topic entry: verified.
- Independent specialist clinical validation: pending.
- Build: GitHub Actions run triggered by the source-metadata update; final status to be appended after completion.


## Build verification

- GitHub Actions **Build check #2321** completed successfully after the source-metadata update.
