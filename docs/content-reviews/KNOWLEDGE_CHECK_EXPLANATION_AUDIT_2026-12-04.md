# Knowledge Check explanation quality audit

Date: 2026-12-04

## Editorial acceptance rule

Every wrong-answer or correct-answer explanation must add a clinically useful reason beyond the answer label. Explain the relevant anatomy, mechanism, examination finding, procedural implication, complication or safety consequence. Do not repeat the answer as the entire explanation. Do not append generic filler such as "The choice must be justified..." or "This is correct because...". If the approved source does not support the rationale, record the gap and do not invent an explanation.

## Lessons audited

The current Aesthetic Surgery interactive lesson set was screened using the exact lesson question data:

- Blepharoplasty — 20 Knowledge Check questions
- Liposuction — 20
- Brachioplasty — 20
- Abdominoplasty — 20
- Medial thigh lift — 20
- Body contouring after massive weight loss — 20
- Buttock augmentation — 20
- Male aesthetic plastic surgery — 20

Total screened: 160 Knowledge Check items.

## Corrections made

### Blepharoplasty
All 20 explanations were rewritten after user QA found repetitive answer echoes and generic boilerplate. Explanations now give anatomy, examination, operative or functional rationale.

### Liposuction
Four explanations were expanded:
- Smaller cannula diameter: evenness of fat removal versus resistance and operating time.
- PAL: reciprocating mechanism, reduced manual effort and appropriate use cases.
- UAL: ultrasonic mechanisms and the thermal-injury mechanism, with other recognised complications.
- LAST: lipid emulsion as a binding agent and the bolus/infusion principle.

### Brachioplasty
Seven explanations were expanded:
- Deep investing fascia and the position of major neurovascular bundles.
- Type I deformity and why liposuction alone may be sufficient.
- Type II deformity and the need to address skin excess.
- Secondary arm lymphedema after axillary node dissection as a contraindication.
- Prominent scar counselling.
- Type IIC extension onto the lateral chest wall and the need for an extended excision.
- Superficial dissection plane and the residual risk to the medial antebrachial cutaneous nerve.

### Abdominoplasty
Four explanations were expanded:
- Arcuate line anatomy and why the posterior rectus sheath is absent below it.
- Preservation of a fat cuff around the umbilical stalk to protect vascularity.
- Rationale for permanent or long-acting resorbable suture in rectus plication.

### Medial thigh lift
One explanation was expanded:
- Preservation of the saphenous vein and the relationship of superficial veins/lymphatics to postoperative swelling. The primary chapter also emphasises preserving veins, lymphatics and connective tissue and avoiding the femoral triangle.

### Buttock augmentation
Five explanations were expanded:
- Implant limitations for lateral buttock deficiency.
- Why separate parasacral incisions may reduce wound tension.
- Strict subcutaneous plane for gluteal fat grafting and the pulmonary fat embolism/death risk.
- Injection only while the cannula is moving, with tip awareness and safe-plane control.
- Recipient-site overfilling, pressure, reduced oxygen diffusion and reduced fat-volume maintenance.

### Male aesthetic plastic surgery
Three explanations were expanded:
- Canthal support before conservative lower-lid skin excision, to establish lid support and reduce over-resection/ectropion risk.
- Male nasolabial angle and preservation of masculine profile.
- Botulinum toxin should weaken muscle hyperactivity rather than cause complete paralysis.

### Body contouring after massive weight loss
All 20 explanations passed the initial automated screen for missing, very short, answer-identical or generic template explanations. This is not a substitute for full clinical specialist review.

## Source basis inspected

- Jeffrey E. Janis, *Essentials of Plastic Surgery*, 3rd ed. (2022): Chapters 118–121 and 123–124, including the specific source passages for cannula physics, PAL/UAL, LAST, brachioplasty anatomy/contraindications/scars, arcuate-line anatomy, umbilical stalk preservation, thigh-lift venous/lymphatic preservation, gluteal fat-grafting safety and male lower-lid surgery.
- Alex P. Jones and Jeffrey E. Janis, *Essentials of Plastic Surgery: Q&A Companion*, 2nd ed. (2023): medial thigh lift and male lower-lid blepharoplasty explanations used to check the corresponding application details.
- The primary Janis source remains the teaching backbone. Supporting Q&A material is used for reinforcement and application, not to silently override primary teaching.

## Verification and limitations

- Automated screening after the edits: 20 questions per lesson, no missing explanations in the eight screened lessons.
- The screen flags explanations shorter than 65 characters, exact answer echoes and generic boilerplate. It is a heuristic and cannot prove clinical quality.
- Two borderline answer-echo explanations were corrected after the automated screen: the arcuate-line explanation in Abdominoplasty and the canthal-support sequence in Male Aesthetic Plastic Surgery.
- No lesson availability status was changed. This content-only correction does not itself make any lesson Interactive.
- CI run `47417673086` passed `npm install`, `npm run build` and `npm run worker:check` after the audit-record correction. This confirms technical validation for the current repository head.
- A rendered desktop/mobile app acceptance check remains deferred to the project-wide visual QA gate.
- Specialist clinical review remains separate from AI-assisted content inspection and compilation.
