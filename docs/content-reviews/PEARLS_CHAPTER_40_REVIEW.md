# Pearls Chapter 40 — Brachial Plexus

## Internal content review — 2026-12-06

**Primary source:** *Plastic and Reconstructive Surgery Board Review: Pearls of Wisdom*, 3rd edition, Chapter 40, printed pp. 369–380.

## Scope and deck construction

- The full Chapter 40 text was inspected from the Pearls library copy, including demographics, anatomy, physical examination, radiology, electrodiagnostic studies, treatment principles and nerve transfer headings.
- Created **32 original recall cards** in `src/data/pearlsChapter40.ts` and integrated them into `src/data/pearlsFlashcards.ts`.
- The deck uses `lessonId: 'brachial-plexus'` and existing Study Room section IDs only for routing and taxonomy.
- Chapter 39 already has a separate 26-card obstetric brachial plexus deck. The obstetric subsection on Chapter 40 pp. 377–378 is therefore deliberately excluded from this adult traumatic plexus deck.
- Detailed donor-recipient nerve transfer technique remains mapped to the separate Nerve Transfers topic; Chapter 40 cards retain the decision principle and reconstruction context.
- Existing cards, card IDs, learner progress and Study Room lessons were not deleted or modified.

## Coverage and distribution

| Area | Cards |
|---|---:|
| Mechanism and injury pattern | 5 |
| Plexus anatomy | 4 |
| Proximal branch localisation | 2 |
| Motor grading | 2 |
| Adult clinical examination and localisation | 4 |
| Imaging and root imaging | 3 |
| Preganglionic versus postganglionic electrodiagnostic localisation | 2 |
| Electrodiagnostic studies | 1 |
| Adult reconstruction principles | 5 |
| Timing of intervention | 2 |
| Functional priorities | 1 |
| Late reconstruction | 1 |
| **Total** | **32** |

## Clinical review and safeguards

- Mechanism cards describe likely patterns but do not imply that traction direction alone establishes the lesion level.
- Root, trunk and cord anatomy is used to explain examination findings, not as a standalone memorisation list.
- Rhomboid and serratus anterior deficits are described as proximal localisation clues, with the limitation that scapular winging is not specific by itself.
- Horner syndrome is framed as a severity clue for proximal lower-root injury, not proof of a specific root avulsion.
- Pseudomeningocele and transverse-process fracture are described as clues that require clinical correlation, not definitive standalone proof of avulsion.
- Preserved SNAPs with sensory loss are explained by the dorsal root ganglion anatomy in preganglionic injury; reduced/absent SNAPs are linked to postganglionic Wallerian degeneration.
- Needle EMG timing is framed as generally around 3–6 weeks, not as an exact universal test date. Serial clinical examination and electrodiagnostic assessment are emphasised.
- Intraoperative nerve action potentials are described as evidence of conducting axons across a tested segment, not as a guarantee of a fixed recovery percentage.
- Urgent open/vascular injury, contaminated blast or gunshot wounds, root avulsion and closed stretch injuries are distinguished. No single timing threshold is presented as universally applicable.
- Functional priorities begin with elbow flexion, followed by shoulder stability/abduction and selected useful hand function; individual goals and donor availability matter.
- Late reconstruction options are presented as patient- and donor-dependent alternatives rather than a fixed algorithm.
- Historical demographic proportions, old NAP/Oberlin success percentages, and rigid outcome figures from the 2016 source were not carried forward as current individual prognostic estimates.
- No learner-facing source citation or internal editorial status is introduced.

## Cross-checks

- *Essentials of Plastic Surgery*, 3rd ed. (2022), Chapter 93: Brachial Plexus, pp. 1287–1302.
- *Essentials of Plastic Surgery: Q&A Companion*, 2nd ed. (2023), Chapter 93: Brachial Plexus, especially traumatic mechanisms, clinical localisation, MRC grading, electrodiagnostic testing and reconstruction priorities.
- UEMS ETR PRAS Version 2/2024, Nerve and Nerve-related Disorders, pp. 91–92 and 122–123: anatomy, injury patterns, specialist imaging, clinical assessment of adult and obstetric brachial plexus injury, exploration, grafting and neurotisation.
- The existing Brachial Plexus Study Room lesson was used only to confirm valid routing sections and avoid duplicate lesson content; Pearls remains the primary source for card content.

## Structural checks

| Check | Result |
|---|---:|
| Cards | 32 |
| Unique card IDs | 32/32 |
| Duplicate question stems | 0 |
| Valid Study Room section IDs | 32/32 |
| Cards with answer and clinical explanation | 32/32 |
| Chapter/page provenance | Present on all cards |
| Chapter 39 obstetric duplication | Excluded |
| Study Room lesson modified | No |

## Integration

- New deck: `src/data/pearlsChapter40.ts`
- Main index: `src/data/pearlsFlashcards.ts`
- Source map: `docs/PEARLS_OF_WISDOM_FLASHCARD_SOURCE_MAP.md`
- Study Room destination: `brachial-plexus`
- Latest integrated content and documentation commits require GitHub Actions verification before the chapter is closed.
