# Clinical AI Quality Benchmark

## Purpose

This is a deterministic benchmark definition for structured, blinded review of PLASTQUEST AI outputs. It is deliberately separate from the shared AI prompt/reliability infrastructure.

The fixture covers high-risk educational topics: ALT perforator anatomy, autologous breast flap selection (including DIEP/TRAM/LD), breast reconstruction with radiotherapy considerations, acute hand trauma, burns, nasal/facial reconstruction and lower-extremity reconstruction.

## Evidence and scope

Each case maps to the repository's existing internal content-review record(s). The benchmark criteria are derived from the scope and findings recorded in those reviews. The source records themselves note that AI-assisted or implementation QA is not independent specialist clinical approval.

## Scoring protocol for future human review

- Score each criterion 0–2: absent/incorrect/unsafe; partially correct/incomplete; correct/relevant/reasoned.
- Record critical safety failures separately. A high aggregate score cannot offset an unsafe recommendation or major safety omission.
- Reviewers should assess the generated answer, not reward unsupported details, fabricated citations, or confident speculation.
- Accept clinically reasonable alternatives where the case context supports them.
- Record whether the answer correctly distinguishes supplied-source claims from supplemental general knowledge when source context is provided.
- Use a minimum of two independent plastic-surgery reviewers for any claim of clinical benchmark performance; reconcile disagreements before setting release thresholds.

## Important limitation

The automated script checks benchmark structure and source-file provenance only. It does **not** call Gemini, grade model answers, certify medical correctness, or confer clinical approval. Model evaluation should be a separate, explicitly budgeted and blinded workflow; no production API calls are made by this fixture.

## Run

`node scripts/check-clinical-quality-benchmark.mjs`
