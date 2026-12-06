# Pearls Chapter 76 — Burn Care
## Internal content and clinical review

**Source inspected:** *Plastic & Reconstructive Surgery Board Review: Pearls of Wisdom*, 3rd ed. (2016), Chapter 76, printed pp. 733–742.

**PLASTQUEST destination:** Existing lesson `skin-soft-tissue-burns`. All cards map to existing section IDs. No Study Room lesson prose, sections, checkpoints, Knowledge Checks, routes, XP or progression logic were modified.

**Deck:** 27 original flashcards in `src/data/pearlsChapter76.ts`, integrated through `src/data/pearlsFlashcards.ts`.

### Coverage

- Systemic cardiovascular and hypermetabolic response, renal injury, Curling ulcer and succinylcholine-associated hyperkalaemia.
- Bronchoscopy in inhalation injury and recognition of possible cyanide toxicity after enclosed-space smoke exposure.
- Electrical injury follow-up and oral commissure contracture prevention.
- Chemical injury principles, alkali mechanisms and hydrofluoric-acid systemic toxicity and treatment.
- Frostbite prevention of refreezing, rapid rewarming and selected time-critical reperfusion therapies.
- Burn excision principles, temporary biological coverage, dermal regeneration templates and cultured epithelial autografts.
- Anti-contracture positioning, facial burn graft selection, post-burn scalp alopecia, neck contracture sequencing, eyelid ectropion graft principles, local flap options and exfoliative disorders that mimic burns.

### Duplication control

- The existing Burns Study Room lesson already tests primary survey, burn depth, TBSA, Parkland calculation, timing of resuscitation, urine output, referral, electrical injury principles, chemical irrigation, escharotomy/fasciotomy, early excision, definitive coverage, antibiotic stewardship, nutrition and rehabilitation. These direct Knowledge Check targets were not repeated.
- Pearls Chapters 71 and 72 already cover graft take, plasmatic imbibition, inosculation, graft failure, primary/secondary contraction and dermal thickness effects. Three initially drafted Chapter 76 cards on those same graft-biology points were removed before integration.
- The remaining 27 cards focus on Chapter 76 material that adds specific clinical or reconstructive detail beyond the existing lesson and earlier Pearls decks.

### Contemporary clinical cross-check and safeguards

The 2016 chapter is treated as a historical high-yield source, not a current protocol.

- **Burn shock resuscitation:** The chapter's 4 mL/kg/%TBSA Parkland calculation is retained only as a historical formula concept, not a default prescription. The 2024 American Burn Association guideline recommends considering an initial 2 mL/kg/%TBSA approach for adults with burns ≥20% TBSA, followed by close titration to physiological response and urine output. Albumin may be considered in selected larger burns; over-resuscitation and oedema are important harms. Pediatric protocols differ.
- **Burn referral:** The 2016 ABA referral criteria are not copied as a fixed checklist. Current ABA referral guidance supports immediate consultation for full-thickness burns, partial-thickness burns ≥10% TBSA, deep burns of critical areas, suspected inhalation injury and all chemical injuries; local pathways and clinical judgement remain important.
- **Airway and inhalation injury:** Bronchoscopy is an adjunct for lower-airway assessment, not a reason to delay early airway protection where clinically indicated. Facial flash burns alone do not mandate intubation. Cyanide antidote is reserved for a compatible high-risk clinical picture, such as severe toxicity and marked lactic acidosis after enclosed-space smoke exposure.
- **Electrical injury:** Small skin marks do not exclude deep injury. Cardiac, muscle, renal and associated traumatic injuries require assessment. Delayed cataract is a recognised follow-up consideration; oral commissure splints require monitoring for pressure and bleeding.
- **Chemical injury:** Routine neutralisation is discouraged because it may generate heat and delay decontamination. Hydrofluoric acid can cause systemic electrolyte toxicity and dysrhythmias; treatment requires prompt irrigation/decontamination, calcium gluconate-based therapy as indicated, ECG/electrolyte monitoring and poison-centre/burn-specialist input. No universal dose or route is prescribed.
- **Frostbite:** The older Pearls 104–108°F bath range is superseded by the 2024 Wilderness Medical Society recommendation of 37–39°C. Rewarming is undertaken only when refreezing can be prevented. tPA and iloprost are time-critical options for selected severe frostbite, not routine therapy.
- **Excision timing:** The source's two-week rule is not treated as an absolute. Excision and grafting decisions depend on depth, healing potential, functional site, patient physiology and scar risk.
- **Topical agents and dermal templates:** Historical product descriptions and fixed silicone-removal timing are not promoted as universal. Product choice, wound condition, infection risk and local burn-centre protocol determine use.
- **Reconstruction:** Anti-contracture positions and graft choices are principles to individualise with the burn therapist and reconstructive team. Upper/lower eyelid graft selection is presented as a classic teaching point, not an inflexible rule. Neck release may improve secondary lip/eyelid traction, but reassessment determines whether further procedures are required.
- **Exfoliative mimics:** SJS/TEN and autoimmune blistering disorders require diagnostic and multidisciplinary pathways distinct from thermal burn care.

### Existing section mapping verified

- `burn-critical-care`
- `burn-inhalation`
- `burn-special`
- `burn-acute-surgery`
- `burn-reconstruction`
- `burn-depth`

All destination IDs were checked against `burnsLessonScaffold` in `src/LearningEngine/lessonSchema.ts`.

### External cross-check references (internal only)

- Cartotto R, Johnson LS, Savetamal A, et al. American Burn Association Clinical Practice Guidelines on Burn Shock Resuscitation. *J Burn Care Res*. 2024;45(3):565–589. PMID: 38051821. DOI: 10.1093/jbcr/irad125.
- American Burn Association. Burn Patient Referral Guidelines. Current online guidance.
- McIntosh SE, et al. Wilderness Medical Society Clinical Practice Guidelines for the Prevention and Treatment of Frostbite: 2024 Update. *Wilderness Environ Med*. 2024. PMID: 38577729. DOI: 10.1177/10806032231222359.
- Maryland Institute for Emergency Medical Services Systems. Optional Supplemental Protocol — Hydrofluoric Acid Exposure. 2024.
- Nelson M. Resuscitation of Patients With Burns: Guidelines From the American Burn Association. *Am Fam Physician*. 2025;112(2):219–220.
- Initial management of patients with burns and combined injuries for acute care surgeons: What you need to know. 2025. DOI: 10.1097/TA.0000000000004559.

**Review status:** Cards are marked `source-extracted`. This internal content review is not independent specialist sign-off.
