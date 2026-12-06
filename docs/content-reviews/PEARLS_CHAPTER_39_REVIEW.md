# Pearls Chapter 39 — Obstetrical Brachial Plexus Injuries
## Internal content review — 2026-12-06

**Primary source:** *Plastic and Reconstructive Surgery Board Review: Pearls of Wisdom*, 3rd edition, Chapter 39, printed pp. 365–368.

## Deck audit and balance
- No existing Chapter 39 Pearls cards were present in the integrated flashcard data before this audit.
- Created **26 original recall cards** in `src/data/pearlsChapter39.ts`, integrated into `src/data/pearlsFlashcards.ts`.
- All 26 IDs are unique. All Study Room section IDs were checked against the current Brachial Plexus lesson; no invalid section IDs were found.
- The deck is routed to `brachial-plexus`. Study Room is used only for routing and section taxonomy, not as the source of card content.
- No existing card, ID or learner progress was deleted or changed.

## Coverage
- Birth traction mechanism and associated maternal, fetal and intrapartum risk factors.
- Narakas groups, upper-trunk/Erb pattern, extended upper-trunk pattern and global palsy.
- Horner syndrome and phrenic nerve dysfunction as severity clues.
- Newborn examination, early multidisciplinary referral and serial motor assessment.
- Imaging selection, including radiographs, chest imaging, shoulder ultrasound and selective MRI.
- Role and limitations of infant electrodiagnostic studies.
- Modified Mallet scale scope and the need to assess distal function separately.
- Primary nerve surgery, timing decisions, nerve grafting and neurotisation.
- Intraplexal and extraplexal donor strategies.
- Secondary shoulder contracture, glenohumeral dysplasia and age-/morphology-dependent reconstruction.
- Therapy, family counselling and outcome expectations.

## Contemporary safeguards and corrections
- Historical incidence and spontaneous-recovery percentages from the 2016 source were not presented as reliable individual prognostic estimates.
- The textbook's single 3–6 month biceps threshold was reframed as a serial, multidisciplinary decision. Absence of useful antigravity elbow flexion around 3 months should trigger specialist reassessment; the timing depends on injury pattern and serial recovery, and there is no universal one-size cut-off.
- The modified Mallet scale is described as a shoulder-function measure, not a complete upper-limb outcome measure.
- EMG/NCS are described as adjuncts. They must not override serial clinical examination or delay specialist referral.
- Imaging is question-directed: radiographs for suspected fracture, chest radiography for possible diaphragmatic elevation, ultrasound for infant shoulder alignment and selective MRI for suspected root-level/complex injury.
- Shoulder procedures are individualised to passive external rotation, muscle balance, age and glenohumeral morphology. Tendon transfer alone is not presented as sufficient for advanced joint deformity.
- Contralateral C7 is identified as a specialised donor option, not a routine default.
- Learner-facing UI must not display source citations or internal editorial validation status.

## Contemporary sources consulted (internal)
- *Pearls of Wisdom*, Chapter 39, printed pp. 365–368.
- Canadian Obstetrical Brachial Plexus Injury national clinical practice guideline, BMJ Open 2017;7:e014141.
- *Current Concepts in Brachial Plexus Birth Injuries: A Comprehensive Narrative Review*, 2024.
- *Shoulder Reconstruction for Brachial Plexus Birth Injuries: An In-Depth Review and Case-Based Update*, JPOSNA, 2023.
- *Brachial Plexus Birth Injury: Current Concepts in Its Assessment and Management*, 2026 review.
- UEMS ETR PRAS Version 2/2024 and the existing Brachial Plexus lesson were used only to check valid routing/section destinations, not to replace Pearls as the primary card source.

## Release gate
Chapter 39 content and integration have been committed. Do not mark the chapter complete or advance the source-map pointer until `npm install`, `npm run build` and `npm run worker:check` pass on the integrated and documentation commits.
