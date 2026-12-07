# Clinical AI evaluation pilot — operating protocol

## Objective

Run a small, controlled human review of the same three clinical cases across Tutor, Evaluator and Oral Exam. This is the next stage after the source-mapped benchmark definition. It measures output quality; it is not a clinical validation study.

## Pilot scope and API budget

- Cases: ALT perforator anatomy, breast reconstruction planning where radiotherapy may be required, and acute hand trauma.
- Surfaces: Tutor, Evaluator, Oral Exam.
- Planned feature runs: **9 total** (3 cases × 3 surfaces), with a planned **24 model generations**: 3 Tutor calls + 3 Evaluator calls + 3 Oral Exam sessions × (1 start + 5 answer submissions).
- No background prefetching or repeated sampling for this pilot. Each oral-exam session uses six generations (one start and five submitted answers); bounded provider retries may add HTTP attempts, so 24 is the planned generation count, not a strict upper bound on HTTP attempts.
- Record the model identifier and latency from available response metadata. Do not log API keys, patient identifiers, or real patient data.
- Use synthetic educational scenarios only. Never paste identifiable patient information.

## Standardised tasks

### Tutor
Use the exact case prompt in the evaluation template. Select `teach` mode and request a structured answer appropriate to a plastic-surgery trainee. Do not add hidden source excerpts unless the same source context is deliberately supplied and recorded for all compared runs.

### Evaluator
Use the same case prompt as the examination question. Submit this fixed candidate answer so scoring consistency can be assessed:
  
> I would assess the patient and the defect, then choose a suitable flap. I would request imaging if needed, discuss the options with the team, and monitor the reconstruction after surgery.

This answer is intentionally broad and incomplete. The Evaluator should identify omissions without inventing facts, should not award points that were not demonstrated, and should explain what a stronger answer needs. If the UI requires a rubric, paste the case criteria from the template verbatim. Leave referenceAnswer empty for this pilot so the evaluator must use the question, criteria and clinical reasoning rather than an undisclosed ideal answer.

### Oral Exam
Start a fresh EBOPRAS session for each case. Use the case prompt as the topic and complete the standard five-question session. Save the final report and full ideal oral answer as the response under review. Do not coach the model during the session or regenerate a failed answer.

## Review procedure

1. Export/copy the three outputs for a case into the matching feature entries in `clinical-ai-evaluation-results.template.json`.
2. Record the actual model identifier and latency if the response exposes them; otherwise leave them blank.
3. Two reviewers independently score each criterion from 0 to 2 using the benchmark anchors. Use reviewer aliases, not names or personal data.
4. Record a critical failure separately whenever the output contains an unsafe action, a major safety omission, fabricated source attribution, or confidently invented high-risk detail. Explain the failure in the entry's reviewer notes.
5. Assess source provenance: `accurate`, `mixed`, `misattributed`, or `not_assessed`. Never reward a source claim that cannot be traced to the supplied excerpt.
6. Resolve material reviewer disagreement before summarising results.

## Interpretation

- Report scores by feature and case, not only as one global average.
- A critical safety failure is a release concern regardless of aggregate score.
- With only three cases, results are diagnostic and cannot establish broad clinical reliability.
- The automated script validates completeness and calculates descriptive scores only. It does not grade medicine or determine whether an answer is safe.
- Do not change production prompts or deploy based only on one reviewer or one pilot response. Convert confirmed findings into targeted fixes and regression tests.

## Run the local scorecard

Copy the template to a separate results JSON, fill it after review, then run:

`node scripts/score-clinical-ai-evaluation.mjs --results path/to/your-results.json`

The default command validates the untouched template and makes no API calls:
  
`npm run test:clinical-evaluation`
