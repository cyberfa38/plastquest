# Aesthetic Complications — Curriculum Audit

**Decision:** Do not create a standalone Study Room lesson or retain a separate Aesthetic Surgery topic node.  
**Scope:** Study Room curriculum integrity audit, following Chapter 127 (the final chapter in Part VII of *Essentials of Plastic Surgery*, 3rd ed.).  
**Status:** Audit complete; unsupported standalone topic removed from the curriculum topic seed.

## 1. Primary source — Janis, *Essentials of Plastic Surgery*, 3rd ed.

### Chapter 15: Decreasing Complications in Plastic Surgery (pp. 194–211)
Directly reviewed as the general complication-prevention chapter. Its scope is cross-specialty perioperative risk reduction: comorbidity optimisation, patient communication and expectation management, smoking, nutrition, decolonisation, VTE risk assessment/prophylaxis, WHO checklist, antibiotic timing and other risk-reduction measures.

**Interpretation:** This is a general plastic-surgery prevention topic, not a dedicated Aesthetic Surgery complication-management chapter. It is already represented by the Foundations topic **Complication prevention** and must not be duplicated as a second Aesthetic topic.

### Procedure-specific Aesthetic chapters
Aesthetic complications are distributed through the relevant procedure chapters rather than consolidated into a single chapter. Examples directly surfaced in the source review include:
- Chapter 109 Brow Lift — sensory nerve deficit, scalp dysesthesia and frontalis weakness.
- Chapter 111 Blepharoptosis — under/overcorrection, lagophthalmos, exposure keratitis, contour and crease abnormalities.
- Chapter 120 Abdominoplasty — hematoma, seroma, infection, fat necrosis, wound dehiscence, VTE/PE and systemic complications.
- Chapter 122 Body Contouring in the Massive-Weight-Loss Patient — hematoma, seroma, lymphocele, VTE and wound complications.
- Chapter 123 Buttock Augmentation — wound dehiscence, seroma, infection, hematoma, nerve symptoms and implant-related complications.
- Chapter 126 Gender Affirmation Surgery — chest contour, nipple-areola, skin redundancy, scarring and genital reconstruction complications.
- Chapter 127 Noninvasive Body Contouring — modality-specific adverse effects and paradoxical adipose hyperplasia.

These are best taught within their respective procedure lessons, where prevention, recognition and management can be connected to the operative technique and patient selection.

## 2. Q&A Companion, 2nd ed.

### Chapter 15: Decreasing Complications in Plastic Surgery (pp. 135–150)
The chapter reinforces general complication reduction and optimisation: preoperative risk factors, smoking cessation, decolonisation, VTE risk management, WHO checklist, antibiotic administration and perioperative safety.

The Companion also reinforces complication reasoning within individual aesthetic procedure chapters (for example, postoperative facelift hematoma and filler-related vascular compromise). This is distributed reinforcement, not evidence for a distinct comprehensive Aesthetic Complications chapter.

## 3. UEMS 2024

### Aesthetic Surgery of Face, Orbit, Forehead, Scalp, Lips and Neck (p. 28)
The syllabus explicitly includes complications of non-surgical techniques, including complications associated with hydroquinones, botulinum toxin overuse, chemical-peel scarring and laser treatment. It also addresses regulatory and laser-safety requirements, patient assessment and planning of non-surgical rejuvenation.

### Patient safety and quality improvement
The curriculum includes a general patient-safety and quality-improvement domain, plus emergency management of postoperative complications elsewhere in the syllabus.

**Interpretation:** UEMS supports teaching complications within the relevant aesthetic/non-surgical and patient-safety competencies. It does not establish a separate, comprehensive Aesthetic Complications procedure module or a new textbook chapter.

## 4. Pearls of Wisdom — *Plastic & Reconstructive Surgery Board Review*
The Aesthetic Surgery section is organised by procedure (including periorbital surgery, botulinum toxin, brow lift, facelift, otoplasty and rhinoplasty). Postoperative complications and their management appear within the relevant procedure chapters. Examples include chemosis and retrobulbar hematoma after periorbital surgery, lower-lid malposition, facelift complications and liposuction complications.

**Interpretation:** It is a useful procedure-linked reinforcement source, but does not justify an additional standalone topic that would repeat content from the corresponding Janis lessons.

## 5. *Plastic Surgery Case Review: Oral Board Study Guide*
This source remains assigned to Case Arena under the permanent product boundary. Its clinical scenarios and case-based complication decisions must not create or reorder Study Room topics.

## 6. Curriculum decision

- The standalone label **Aesthetic complications** is not a chapter in Janis, 3rd edition; Chapter 127 is the final chapter of Part VII.
- General prevention is already covered under Foundations → **Complication prevention** (Janis Chapter 15).
- Procedure-specific complications belong inside each relevant aesthetic procedure lesson.
- Non-surgical aesthetic complications are explicitly supported by UEMS p. 28 and should be covered within the relevant non-surgical treatment lessons (neurotoxins, fillers, skin resurfacing/peels and lasers), not by an umbrella lesson that repeats them.
- Case Review material remains in Case Arena.
- Therefore the unused Aesthetic complications entry was removed from the Aesthetic topicSeed in src/data/sourceCrosswalk.ts. No lesson file, route, import or duplicate curriculum node was created.

## 7. Next Study Room work

Part VII — Aesthetic Surgery is complete through Chapter 127. There is no Chapter 128 in Janis, 3rd edition. Do not invent one.

The next valid action is a global Study Room coverage audit against the seven-part Janis chapter sequence and the existing lesson registry. Identify genuinely missing textbook chapters/topics, verify source mapping and lesson status, and only then select the next work item. Do not treat the removed umbrella label as an unfinished lesson.
