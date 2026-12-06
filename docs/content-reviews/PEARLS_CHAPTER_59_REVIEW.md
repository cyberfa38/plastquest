# Pearls Chapter 59 — Craniofacial Syndromes
## Internal content and mapping review

**Status:** Editorial and clinical content review completed; technical CI verification pending
**Source:** Plastic and Reconstructive Surgery Board Review: Pearls of Wisdom, 3rd ed. (2016), Chapter 59, printed pp. 577–582
**Deck:** 34 original cards (pearls:ch59:*)

## Scope and card distribution
- Syndromic craniosynostosis: 10 cards mapped to the existing `craniosynostosis` lesson, section `syndromes`.
- Cleft-associated, mandibulofacial and other craniofacial syndromes: 20 cards mapped to existing `craniofacial-clefts` sections (`associated-syndromes`, `assessment-priorities`, `tessier-overview`).
- Pierre Robin sequence and associated airway decisions: 4 cards mapped to existing `pierre-robin-sequence-airway-and-mandibular-management` sections (`prs-associated-conditions`, `prs-airway-first`, `prs-investigations`, `prs-stepwise-options`).

The deck is deliberately separate from Chapter 60 (Craniosynostosis), Chapter 61 (Cleft Lip and Palate) and Chapter 64 (Distraction Osteogenesis). It tests syndrome recognition and syndrome-specific clinical implications without duplicating the detailed surgical chapters.

## Clinical coverage
- Apert, Crouzon, Pfeiffer, Saethre–Chotzen, Muenke, craniofrontonasal and Carpenter syndromes.
- FGFR gain-of-function biology and current variant nomenclature for recurrent variants.
- Van der Woude, Stickler, Treacher–Collins, Nager and Möbius syndromes.
- 22q11.2 deletion: phenotype, contemporary genomic testing, hypocalcaemia surveillance, velopharyngeal dysfunction and carotid course considerations.
- Craniofacial microsomia and OMENS; Goldenhar / oculo-auriculo-vertebral spectrum.
- Parry–Romberg syndrome; hypertelorism; Binder phenotype; Tessier 3/11.
- PHACE and CHARGE recognition and relevant screening.

## Source-era points corrected or qualified
1. **Genetics:** Replaced legacy chromosome-band shorthand with contemporary gene and variant nomenclature where clinically relevant. Treacher–Collins coverage includes TCOF1, POLR1B, POLR1C and POLR1D rather than implying TCOF1 is universal.
2. **22q11.2 deletion testing:** FISH is treated as a historical targeted method, not the only contemporary diagnostic approach. Chromosomal microarray and other validated copy-number assays are recognised.
3. **Perioperative calcium:** The source's fixed first-six-hour postoperative instruction is not reproduced as a complete standard. The card teaches preoperative and postoperative calcium assessment according to current recommendations and patient status.
4. **Pierre Robin:** No universal procedure hierarchy is claimed. Dynamic airway localisation, multilevel obstruction, feeding/growth and response to conservative support guide selection among positioning, NPA, TLA, MDO and tracheostomy. Mandibular procedures are not presented as treatment for subglottic/lower airway lesions.
5. **Craniosynostosis prognosis and surgery:** Historical Pfeiffer subtype labels and cloverleaf morphology are contextualised; they do not independently determine prognosis or an operation.
6. **Hypertelorism and Binder phenotype:** Avoided treating old distance thresholds or absent anterior nasal spine as a stand-alone diagnostic rule.
7. **Parry–Romberg:** Described as a progressive acquired process; no universal fixed waiting interval for reconstruction is stated.

## Study Room mapping validation
- All 34 cards have unique stable IDs.
- All 34 cards map to existing lesson IDs and section IDs.
- `craniosynostosis/syndromes`: 10 cards.
- `craniofacial-clefts`: 20 cards across existing sections only.
- `pierre-robin-sequence-airway-and-mandibular-management`: 4 cards.
- No lesson, lesson content, route, section, checkpoint or Knowledge Check was added or modified.
- No question asks what a textbook, curriculum or source explicitly includes or recommends. All prompts assess clinical recognition, interpretation or decision-making.
- Source attribution and editorial status remain internal and are not intended for learner-facing display.

## Structural checks completed
- 34 cards in the chapter file.
- 34 unique card slugs; all are namespaced as `pearls:ch59:`.
- Every card has question, answer, explanation, topic, world, source chapter, printed page and existing destination metadata.
- Main index imports and includes `chapter59Cards` once.
- Source map and master roadmap are updated to this chapter state.

## Technical verification
CI must pass all three gates before the chapter is marked closed:
- `npm install`
- `npm run build`
- `npm run worker:check`
