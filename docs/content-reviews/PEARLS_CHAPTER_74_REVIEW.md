# Pearls Chapter 74 — Perforator Flaps: Internal Content Review

**Status:** Integrated; technical CI pending.  
**Primary source:** *Plastic and Reconstructive Surgery Board Review: Pearls of Wisdom*, 3rd ed., Chapter 74, printed pp. 713–724 (2016).  
**Deck:** `src/data/pearlsChapter74.ts`  
**Index:** `src/data/pearlsFlashcards.ts`  
**Study Room destination:** Existing Foundations → Perforator Flaps lesson, `foundations-perforator-flaps`.  
**Learner-facing source attribution:** Hidden; provenance remains in internal card metadata.

## Scope and distribution

Added **47 original flashcards** to the existing Perforator Flaps lesson. Coverage includes:

- Definition and vascular basis of perforator flaps; septocutaneous versus musculocutaneous course; true perforator terminology.
- Donor-site requirements, perforator reliability and the risks of selecting a small or marginal perforator.
- Handheld Doppler, duplex ultrasound, CTA and MRA: what each can and cannot establish.
- Free-style free flaps and pedicled perforator flaps.
- Perforator thrombosis mechanisms, urgent exploration, vessel resection and repair, and the hazards of blind flushing or routine thrombolysis.
- Perforator flap thinning, preservation of a tissue cuff, supermicrosurgery and lymphatic applications.
- Sensate perforator flaps, ALT landmark and anatomical variation, ALT alternatives, TFL comparison, TDAP, MSAP, DCIP, medial plantar, SCIA and PAP flaps.
- Chimeric and perforator-based chimeric flap principles, trade-offs and a complex cheek reconstruction example.

All cards map to verified existing section IDs in `foundations-perforator-flaps`. No new lesson, route, checkpoint, Knowledge Check, XP rule or progression logic was created.

## Duplication control

- Chapter 73 already covers general microvascular anastomosis, flap monitoring, salvage principles, angiosomes and introductory perforator mapping. Chapter 74 focuses on perforator-specific donor selection, flap types, dissection, pedicled/free-style options, thinning and chimeric design.
- Chapter 25 already contains breast-specific DIEP/SIEA selection, breast recipient-vessel planning, venous superdrainage and ICG perfusion. Those breast-specific subjects were not recreated here.
- The existing Perforator Flaps Study Room lesson already teaches core anatomy, perforasomes, nomenclature, ALT/DIEP, imaging, selection, salvage and local perforator flaps. The flashcards reinforce concise recall and do not alter the Study Room teaching content.

## Clinical/editorial safeguards

1. The historical >1 mm perforator diameter is described as a source-era guide, not an absolute criterion. Perforator quality, territory, venous drainage and flap dimensions must be considered together.
2. ALT surface landmarks, perforator frequency, skin-paddle dimensions and donor closure widths are not presented as guaranteed anatomical constants.
3. Handheld Doppler is described as a localisation aid, not proof of vessel course, calibre, branching or venous drainage. Duplex and CTA/MRA are selected according to the clinical question.
4. CTA is not mandatory for every perforator flap; radiation, contrast exposure, previous surgery and local expertise are considered.
5. “True perforator flap” is attributed to the terminology used in the source; the actual perforator course should be stated to avoid nomenclature ambiguity.
6. Thinning is framed around preserving tissue around the perforator. The source's approximately 1 cm cuff is not promoted as a universal safe measurement.
7. Supermicrosurgery vessel-size ranges are approximate and definition-dependent.
8. The source's historical local/systemic thrombolytic and heparin regimens are not presented as current routine treatment. Urgent assessment and correction of mechanical or anastomotic causes take priority.
9. Forceful or blind flushing of thrombus is specifically discouraged because of the risk of distal embolisation into smaller perforators.
10. Obesity is not labelled an absolute ALT contraindication; flap thickness and donor-site anatomy are individualised.
11. Donor-site and perforator variations are framed as reasons to reassess and convert to an alternative design, not as a reason to persist with an unsafe flap.
12. Chimeric flap advantages are balanced against variable anatomy, pedicle twisting, venous drainage and inset complexity.
13. The medial plantar flap's glabrous skin advantage is balanced with donor-site weight-bearing and sensory considerations.

## Quality checks

- **47 original cards**; unique `pearls:ch74:` IDs.
- Internal chapter, printed-page and edition provenance on every card.
- All cards target `foundations-perforator-flaps` and use existing scaffold section IDs.
- The main Pearls index imports and spreads `chapter74Cards`.
- No Study Room lesson prose, checkpoints, Knowledge Checks, routes or progression logic were modified.
- Cards remain `source-extracted`; independent specialist approval is not claimed.

## Release gate

Verify `npm install`, `npm run build` and `npm run worker:check` on the final integrated commit.
