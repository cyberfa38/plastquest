# Nasal and Ear Trauma — Internal Content Review

**Date:** 2026-12-04  
**Status:** Existing nasal lesson extended with ear trauma; source-inspected, independent clinical/editorial approval pending.  
**Learner-facing source citations:** Prohibited. Source provenance remains internal.

## Source verification

- **Janis Essentials of Plastic Surgery, 3rd ed. (2022), Chapter 35 — Facial Skeletal Trauma, pp. 455–456.** Inspected nasal fracture presentation, septal haematoma, imaging and reduction principles.
- **Janis Essentials of Plastic Surgery, 3rd ed. (2022), Chapter 34 — Facial Soft Tissue Trauma, pp. 438–440.** Inspected auricular cartilage injury, perichondrial loss, external auditory canal laceration, auricular haematoma and nasal soft-tissue injury.
- **Essentials of Plastic Surgery: Q&A Companion, 2nd ed. (2023), Chapter 35, pp. 317–318.** Mapped to nasal fracture assessment and management.
- **Essentials of Plastic Surgery: Q&A Companion, 2nd ed. (2023), Chapter 43 — Ear Reconstruction, pp. 395–396.** Inspected acute ear injuries, auricular haematoma, laceration, frostbite, burns and traumatic ear amputation/replantation.
- **UEMS ETR PRAS 2024, Craniomaxillofacial trauma, pp. 71–73.** Mapped to assessment of nasal bones, cartilages, septum, ears, septal haematoma and multidisciplinary management.

## Implementation and scope

- Reused the existing `src/LearningEngine/nasalTraumaLesson.ts`; no duplicate lesson was created.
- Updated its learner-facing topic label to **Nasal and ear trauma**.
- Existing nasal pathway retained: ATLS, anatomy, history, external/internal examination, septal haematoma, fracture classification, imaging, reduction, open nasal wounds, paediatric injuries, complications and follow-up.
- Added two ear sections: auricular trauma assessment and injury patterns; auricular haematoma, laceration, canal injury, tissue loss and amputation.
- Added five original Knowledge Check questions; existing nasal Knowledge Check questions retained.
- Added Janis Chapter 34 and Q&A Companion Chapter 43 provenance to lesson metadata.
- Added a dedicated Trauma Study Room alias and route for `Nasal and ear trauma` in `src/App.tsx`.
- Added the Trauma curriculum source mapping in `src/data/sourceCrosswalk.ts`.

## Duplication boundaries

- **Facial soft-tissue trauma** retains general facial wound assessment, irrigation, closure and recognition of ear injuries. Its auricular haematoma sentence now directs learners to the dedicated nasal/ear module for drainage and definitive management; no ear-specific Knowledge Check question is duplicated.
- **Nasal and ear trauma** owns nasal fracture/septal haematoma management and specific auricular trauma: pinna haematoma, canal stenosis prevention, cartilage viability and traumatic ear amputation.
- Later **Eyelid and ocular emergencies** should cover globe-threatening injury, structured ocular assessment, complex eyelid structures and urgent ophthalmic management. The facial soft-tissue lesson should remain at recognition/referral level for these cases.
- Facial fracture topics remain outside this pathway expansion; suspected associated midface/NOE injury is only recognised and referred appropriately.

## Clinical/editorial safeguards

- Septal haematoma is treated as urgent because of cartilage viability and later deformity risk.
- Auricular haematoma requires prompt evacuation and compression/bolster, with early review for recurrence.
- Viable cartilage and skin are preserved; clearly nonviable cartilage is conservatively debrided.
- External auditory canal circumferential laceration is flagged for stenosis prevention and possible stenting.
- Clean traumatic ear amputation prompts early microsurgical consultation and consideration of replantation in selected cases.
- Frostbite and thermal injury are not managed with premature aggressive excision.
- No learner-facing source attribution was added.
- The Q&A Companion has a skin-only closure statement for ear lacerations; the primary Janis text supports layered closure and repair of viable structural cartilage when required. The lesson follows the primary source and avoids presenting a universal cartilage-suture rule.

## Files and commits

- `src/LearningEngine/nasalTraumaLesson.ts` — `9dfbabbff3a16b1a1df88cce878b73fd26fb6d2f`
- `src/App.tsx` — `4192e63a71d7079b8015fec89d13e0ec9634e80f`
- `src/data/sourceCrosswalk.ts` — `d8d79b0bd071edc3db337f6ea31d56e30cf59f18`
- `src/LearningEngine/facialSoftTissueTraumaLesson.ts` overlap clarification — `70647fd2f26f263969fffb456414e3a581ba0876`
- Independent clinical/editorial approval remains pending; do not mark as fully approved until reviewed.
- CI must pass `npm install`, `npm run build` and `npm run worker:check` for the latest code changes.


## 2026-12-05 — Head & Neck route alias verification

- Confirmed the visible Head & Neck topic `Nasal trauma` in `src/App.tsx` renders the same `nasalTraumaLesson` used by the Trauma & Emergency topic `Nasal and ear trauma`.
- Confirmed the lesson identity remains `head-neck-nasal-trauma`, the lesson's own world metadata remains `Trauma & Emergency`, and `lessonSearchIndex.ts` contains one shared lesson entry.
- This is a route alias, not a separate Head & Neck lesson. The prior source audit and content coverage apply; no second lesson or duplicate Knowledge Check was created.
- The Head & Neck alias creates a potential navigation/category duplication because the same lesson appears in two topic lists. No route or category change was made without approval.
