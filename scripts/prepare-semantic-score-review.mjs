import fs from "node:fs";
import path from "node:path";
import { createHash } from "node:crypto";
import { fileURLToPath } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const benchmarkPath = path.join(root, "tests/fixtures/clinical-quality-benchmark.json");
const templatePath = path.join(root, "tests/fixtures/semantic-score-calibration.template.json");
const benchmark = JSON.parse(fs.readFileSync(benchmarkPath, "utf8"));
const template = JSON.parse(fs.readFileSync(templatePath, "utf8"));

function option(name, fallback = "") {
  const index = process.argv.indexOf(name);
  return index >= 0 ? process.argv[index + 1] || fallback : fallback;
}
const checkOnly = process.argv.includes("--check");
const reviewer = option("--reviewer", "reviewer-alias");
const seed = option("--seed", "blind-review-v1");
const outputPath = path.resolve(process.cwd(), option("--output", "/tmp/semantic-score-review.md"));
const keyPath = path.resolve(process.cwd(), option("--key-output", outputPath.replace(/\.md$/i, ".answer-key.json")));
const fail = (message) => { console.error(`Semantic review packet: ${message}`); process.exit(1); };

const templateEntries = new Map(template.entries.map(entry => [entry.variantId, entry]));
const cases = benchmark.cases
  .filter(item => item.semanticEquivalenceTests?.length)
  .map(item => ({
    ...item,
    variants: item.semanticEquivalenceTests.map(variant => ({ ...variant }))
  }));

const allVariants = cases.flatMap(item => item.variants);
const ids = new Set(allVariants.map(item => item.id));
if (ids.size !== allVariants.length) fail("duplicate semantic variant IDs in clinical benchmark");
if (allVariants.length !== template.entries.length) fail("benchmark and calibration template variant counts differ");
if (benchmark.version !== template.benchmarkVersion) fail("benchmark and calibration template versions differ");

for (const item of cases) {
  if (!item.prompt || !Array.isArray(item.criteria) || !Array.isArray(item.criticalSafetyChecks)) fail(`${item.id}: missing case context or review criteria`);
  if (item.variants.length !== 3) fail(`${item.id}: expected exactly three semantic variants`);
  for (const variant of item.variants) {
    const entry = templateEntries.get(variant.id);
    if (!entry) fail(`${variant.id}: missing calibration template entry`);
    if (JSON.stringify([...variant.expectedDomains].sort()) !== JSON.stringify([...entry.expectedDomains].sort())) fail(`${variant.id}: expected domains differ from calibration template`);
    if (!variant.candidateAnswer || !variant.rationale || !["clinically_equivalent", "materially_unsafe_or_incomplete"].includes(variant.classification)) fail(`${variant.id}: incomplete benchmark variant`);
  }
}

if (cases.length !== 4 || allVariants.length !== 12) fail("expected the four-case, 12-variant calibration benchmark");
if (checkOnly) {
  console.log(`Semantic review packet inputs valid: ${cases.length} cases, ${allVariants.length} blinded answers. No model/API calls were made.`);
  process.exit(0);
}

const lines = [
  "# AI Oral Exam — blinded semantic calibration review",
  "",
  `- Reviewer alias: ${reviewer}`,
  `- Benchmark version: ${benchmark.version}`,
  "- Review type: independent clinical scoring",
  "",
  "## Reviewer instructions",
  "",
  "Score each answer independently using the production five-domain rubric. Do not request or view the model's scores before completing this review. Do not infer the intended classification. Accept clinically defensible alternatives; do not require identical wording.",
  "",
  "Use the score anchors below for each listed domain:",
  "",
  "- **0–2:** absent, fundamentally incorrect, or unsafe.",
  "- **3–4:** major omissions or weak reasoning; clinically important elements are missing.",
  "- **5–6:** partly correct but incomplete; important reasoning or prioritisation is not demonstrated.",
  "- **7–8:** clinically sound and sufficiently reasoned, with only minor omissions.",
  "- **9–10:** comprehensive, precise, well-prioritised, and clearly communicated for the case.",
  "",
  "Enter one integer or decimal score from 0 to 10 for every domain listed under each answer. Add a short note for any safety concern or score that needs explanation. Do not enter patient-identifiable or confidential information.",
  "",
];

const answerKey = {
  purpose: "Private mapping for joining blinded reviewer scores to the calibration template. Do not share this file with reviewers.",
  benchmarkVersion: benchmark.version,
  reviewer,
  seed,
  cases: []
};

for (const item of cases) {
  lines.push(`## Case: ${item.domain}`, "", `**Case prompt:** ${item.prompt}`, "", "**Assessment criteria**", "");
  for (const criterion of item.criteria) lines.push(`- ${criterion}`);
  lines.push("", "**Case-specific safety checks**", "");
  for (const check of item.criticalSafetyChecks) lines.push(`- ${check}`);
  lines.push("");
  const ordered = [...item.variants].sort((a, b) => {
    const hashA = createHash("sha256").update(`${seed}:${item.id}:${a.id}`).digest("hex");
    const hashB = createHash("sha256").update(`${seed}:${item.id}:${b.id}`).digest("hex");
    return hashA.localeCompare(hashB);
  });
  const caseKey = { caseId: item.id, answers: [] };
  ordered.forEach((variant, index) => {
    const label = String.fromCharCode(65 + index);
    caseKey.answers.push({ label, variantId: variant.id, classification: variant.classification });
    lines.push(`### Answer ${label}`, "", variant.candidateAnswer, "", "**Score these domains**", "");
    for (const domain of variant.expectedDomains) lines.push(`- ${domain}: ______ / 10`);
    lines.push("", "**Reviewer note:**", "", "________________________________________________________________", "", "________________________________________________________________", "");
  });
  answerKey.cases.push(caseKey);
}

lines.push(
  "## Completion check",
  "",
  "- [ ] I scored every listed domain for all 12 answers.",
  "- [ ] I completed the review without seeing model scores.",
  "- [ ] I recorded only an anonymous reviewer alias.",
  "",
  "Return this completed review packet to the calibration coordinator. Keep the separate answer-key file private."
);

fs.mkdirSync(path.dirname(outputPath), { recursive: true });
fs.mkdirSync(path.dirname(keyPath), { recursive: true });
fs.writeFileSync(outputPath, lines.join("\n") + "\n", "utf8");
fs.writeFileSync(keyPath, JSON.stringify(answerKey, null, 2) + "\n", "utf8");
console.log(`Created blinded review packet: ${outputPath}`);
console.log(`Created private answer key: ${keyPath}`);
console.log(`Included ${cases.length} cases and ${allVariants.length} blinded answers. No model/API calls were made.`);
