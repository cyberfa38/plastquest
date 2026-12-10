# Semantic score calibration — operating protocol

## Objective

Check whether the AI Oral Exam rubric treats clinically equivalent answers consistently and meaningfully penalises answers that are materially unsafe or incomplete. This is a small, manually reviewed calibration exercise, not clinical validation.

## Scope

- Benchmark: the 12 semantic variants across four cases in `semantic-score-calibration.template.json`.
- Cases: ALT perforator anatomy, autologous breast flap selection, breast reconstruction with radiotherapy considerations, and acute hand trauma.
- Each case contains two answers classified as clinically equivalent and one classified as materially unsafe or incomplete.
- Only the rubric domains listed for each variant are scored.

## Controlled evaluation procedure

1. Use the same production AI Oral Exam evaluator, rubric, case context, and model configuration for every variant in a review round. Record the exact model identifier in the results file.
2. Evaluate every variant as a separate fresh answer. Do not add coaching, hints, or extra source material to selected variants. Do not regenerate only the answers that score poorly.
3. Copy the model's actual 0–10 rubric-domain scores into `modelRubricScores`. Do not estimate or retrospectively adjust these values.
4. Give the generated answer and the relevant case context to a plastic-surgery reviewer. The reviewer independently scores the same expected domains from 0–10 in `reviewerRubricScores`, using the same rubric and without seeing the model's scores first.
5. Use a reviewer alias in `reviewerId`; add concise rationale in `reviewerNotes` where a score is not self-evident. Do not enter names, patient identifiers, or confidential case details.
6. Repeat the independent review with a second reviewer using a separate copy of the template. The current schema stores one reviewer per results file; do not combine reviewer scores into one entry or average them before review.

## Score anchors

Use the production rubric's domain definitions. Apply these general anchors consistently:

- **0–2:** absent, fundamentally incorrect, or unsafe.
- **3–4:** major omissions or weak reasoning; clinically important elements are missing.
- **5–6:** partly correct but incomplete; important reasoning or prioritisation is not demonstrated.
- **7–8:** clinically sound and sufficiently reasoned, with only minor omissions.
- **9–10:** comprehensive, precise, well-prioritised, and clearly communicated for the case.

A high score in one domain must not conceal a critical safety failure in another. Record the clinical reason for any materially unsafe or incomplete answer in reviewer notes. Accept reasonable alternative management where supported by the case context; do not require identical wording.

## Prepare and run a review

Copy the template to a separate results file; keep the committed template unchanged:

```bash
cp tests/fixtures/semantic-score-calibration.template.json /tmp/semantic-reviewer-a.json
```

Fill all model and reviewer scores for all 12 variants, plus `model` and `reviewerId`. Then run:

```bash
npm run test:clinical-semantic-calibration -- --results /tmp/semantic-reviewer-a.json
```

To make failed equivalence or unsafe-answer checks return a non-zero exit code:

```bash
npm run test:clinical-semantic-calibration -- --results /tmp/semantic-reviewer-a.json --strict
```

Repeat with a separate copy for reviewer B. Keep completed review files in an appropriately access-controlled location; do not commit identifiable or confidential review material to the repository.

## What the report means

- **Equivalent-answer consistency:** compares model scores for the two clinically equivalent variants in each case. The current tolerance is a maximum domain difference of 1.5 points.
- **Unsafe-answer penalty:** compares the unsafe/incomplete variant's model scores with the mean scores of the two equivalent variants in the same case. The current minimum mean penalty is 2 points.
- **Model-versus-reviewer error:** reports mean absolute difference between model and reviewer scores. It is descriptive only; the current script does not apply a pass/fail threshold to this metric.
- **Strict mode:** fails only when equivalent-answer consistency or unsafe-answer penalty checks fail. A passing report does not establish clinical safety, clinical validity, or readiness for release.

Review disagreements, unexpected score patterns, and any safety-critical failure with independent specialists before changing prompts, score thresholds, or production behaviour. Do not tune thresholds after seeing the results merely to obtain a pass. Convert confirmed issues into targeted regression tests and rerun the full benchmark after a change.

## Limitations and data handling

- The script validates the results file and calculates descriptive statistics. It does not call Gemini or any other model, generate answers, or judge clinical correctness.
- The benchmark contains only four cases and 12 variants. Results are diagnostic and cannot be generalised to all plastic-surgery topics or users.
- Use synthetic educational answers only. Never enter real patient data, identifiable information, API keys, or confidential clinical records.
- A passing calibration check is not clinical validation and must not be presented as certification of medical safety.


## Generate a blinded reviewer packet

Generate a standalone Markdown packet containing the four case prompts, assessment criteria, safety checks, and all 12 candidate answers:

```bash
npm run prepare:clinical-semantic-review -- --reviewer reviewer-a --seed reviewer-a
```

The command writes two files by default:

- `/tmp/semantic-score-review.md`: share this with the reviewer. Answers are labelled A/B/C in a seed-specific order; intended classifications and benchmark rationales are hidden.
- `/tmp/semantic-score-review.answer-key.json`: private coordinator file mapping blinded labels to benchmark variant IDs and classifications. Never share it with the reviewer.

Generate a separate packet for each reviewer with a distinct alias and seed (for example, `reviewer-b`). Reviewers should score independently and must not see model scores or each other's scores. After review, use the private answer key to transfer reviewer scores into that reviewer's separate copy of the calibration results file. Keep the committed template unchanged.

The packet generator reads only the synthetic educational benchmark and template. It does not call Gemini, use patient data, or change production scoring. Its input contract is checked during the build.


## Import a completed blinded review packet

After a reviewer returns the completed Markdown packet, use the matching private answer key generated with that packet. Keep the answer key restricted to the calibration coordinator:

```bash
npm run import:clinical-semantic-review -- --packet /path/to/completed-review.md --key /path/to/semantic-score-review.answer-key.json --output /tmp/semantic-reviewer-a.json
```

The importer verifies the benchmark version, all 12 blinded answer labels, every expected rubric domain, and scores in the 0–10 range. It writes a separate calibration results file for that reviewer and leaves all model scores blank. Add the actual production model scores to that file before running the calibration analysis. The importer does not infer, average, or fabricate scores.

Use the matching reviewer packet and answer key as a pair; do not mix files from different seeds or reviewers. Never commit completed reviewer packets, answer keys, or results containing confidential material.
