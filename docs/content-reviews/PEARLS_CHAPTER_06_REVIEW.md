# Pearls of Wisdom — Chapter 6: Facelift (Rhytidectomy)

## Audit scope
- Source: *Plastic & Reconstructive Surgery Board Review: Pearls of Wisdom*, 3rd edition (2016), Chapter 6, printed pp. 41–49.
- Compared the source chapter's facelift anatomy, approaches, nerve anatomy, neck assessment and complications with the available Janis *Essentials of Plastic Surgery* and Q&A Companion library materials where directly relevant.
- User-facing flashcards retain no book title, chapter, page, edition or citation metadata. Source fields remain internal.

## Findings and corrections
- Reviewed all 26 pre-existing Chapter 6 cards. The core anatomy and operative technique set was broadly useful, but complication coverage was too narrow for board-level recall.
- Added nine clinically useful cards covering: anterior versus lateral facial flap perfusion; angular-artery perforator preservation during malar-fat mobilisation; haematoma risk factors; symptomatic great auricular nerve injury; skin-flap slough risk; alopecia and hairline distortion; pixie-ear prevention; male pretragal incision planning; and selection limits for an isolated subperiosteal midface lift.
- Existing retaining-ligament, SMAS continuity, facelift vectors, SMAS techniques, facial nerve safe planes, marginal mandibular and great auricular nerve anatomy, neck deformity assessment, submental access, conservative neck defatting and haematoma evacuation cards were retained.
- The new perfusion cards emphasise that lateral flap elevation disrupts larger fasciocutaneous perforators and leaves the flap more dependent on central musculocutaneous perforators; aggressive medial undermining therefore threatens perfusion. Malar fat should remain vascularly connected to the SMAS when substantial transposition is required.
- Haematoma counselling avoids turning older source-era medication lists or drug regimens into universal instructions. Medication changes require individualised perioperative planning.
- Chapter 6 now contains 35 cards (26 reviewed + 9 added). Total Pearls flashcard IDs: 451. Duplicate IDs: none. Existing card IDs were preserved.
- All cards retain internal source metadata; this audit is editorial cross-checking, not independent clinical validation.

## Repository integrity repair
- CI failures on the Chapter 5 card, review and roadmap commits were traced to two TypeScript syntax defects in `src/data/pearlsFlashcards.ts`: an extra opening brace before the new Chapter 5 cards and a missing opening brace before the first Chapter 6 card.
- Both syntax defects were repaired in the flashcard source as part of this commit. The earlier Chapter 5 CI runs should not be described as successful; this commit triggers a fresh build to verify the repair.

## Next
- **Chapter 7 — Otoplasty (printed p. 51).**
- Continue the sequential retrospective audit through Chapter 14 before resuming the forward production queue at Chapter 15 — Body Contouring.
