# Medial Thigh Lift — Internal Content Review

**Status:** Source review completed; technical CI pending  
**Lesson:** `src/LearningEngine/medialThighLiftLesson.ts`  
**Chapter mapping:** Janis, *Essentials of Plastic Surgery*, 3rd ed., Chapter 121, pp. 1711–1716; Q&A Companion, 2nd ed., Chapter 121, pp. 1082–1088; UEMS ETR PRAS Version 2/2024, Body Contouring, Liposuction and Fat Grafting, pp. 25–27.

## Source-supported content checked

- Medial thigh skin, two fat layers, weak superficial fascial system and deeper Colles’ fascia.
- Colles’ fascia attachments and its strong perineal–medial thigh shelf; identification near the adductor origin.
- Femoral triangle boundaries (inguinal ligament, adductor longus, sartorius), contents and proximal lymphatic-bearing soft tissue that must be preserved.
- Regional sensory anatomy and the distinction between femoral triangle contents and the medial femoral cutaneous nerve distribution.
- Patient assessment, deformity classification and procedure selection: liposuction alone for fat excess with adequate skin recoil; transverse excision for proximal horizontal laxity; vertical or combined excision for more extensive laxity.
- Standing marking with knees apart, chaperone, femoral triangle marking, pinch test and the typical 5–7 cm transverse resection as an average rather than a fixed target.
- Supine frog-leg positioning, limited undermining, preservation of musculofascial structures and fixation of the superficial fascial system to Colles’ fascia.
- Massive-weight-loss pattern and the longitudinal medial excision strategy; the intended lift vector determines whether Colles’ fascia anchoring is required.
- Skin avulsion: aggressive liposuction beneath the planned excision with proximal-to-distal avulsion; proposed preservation of lymphatics, veins, nerves and connective tissue. It is not presented as eliminating VTE risk or guaranteeing shorter operating time, downtime or fewer contour problems.
- Fascio-fascial suspension using the adductor longus and gracilis fascia.
- Great saphenous vein preservation, layered closure, drains, compression, postoperative mobilisation, VTE risk assessment and complications including lymphoedema, lymphocele, contour deformity, scar problems, vulvar distortion and recurrent ptosis.

## Editorial corrections

- Removed learner-facing references to named books, Q&A material and UEMS.
- Replaced the UEMS-level recall question with a patient-selection and informed-consent scenario.
- Kept source titles, chapter/page mapping and curriculum crosswalk in internal metadata/review documentation only.
- The clinical question bank remains focused on anatomy, selection, marking, operative technique, preservation, complications and consent.

## UEMS mapping

The Body Contouring, Liposuction and Fat Grafting module places thigh lift in the advanced technical-procedure grouping. The lesson retains curriculum mapping as internal metadata; it does not ask learners to recall source labels or imply that all general module knowledge statements are thigh-lift-specific.

## Release gate

- Source review: complete.
- Learner-facing source-attribution screen: corrected.
- Existing Study Room import, route and direct availability entry: confirmed in `src/App.tsx`; no duplicate route or topic was added.
- Knowledge Check uniqueness, five-option structure, valid answer indices and explanation quality: validate before release.
- GitHub Actions must pass `npm install`, `npm run build` and `npm run worker:check` before marking the lesson Interactive.
- Mobile/desktop visual acceptance remains part of the final project-wide review.
