import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const benchmarkPath = path.join(root, "tests/fixtures/clinical-quality-benchmark.json");
const templatePath = path.join(root, "tests/fixtures/semantic-score-calibration.template.json");

function option(name, fallback = "") {
  const index = process.argv.indexOf(name);
  return index >= 0 ? process.argv[index + 1] || fallback : fallback;
}
const checkOnly = process.argv.includes("--check");
const packetPath = option("--packet");
const keyPath = option("--key");
const outputPath = path.resolve(process.cwd(), option("--output", "/tmp/semantic-reviewer-results.json"));
const reviewerIdArg = option("--reviewer-id");
const fail = (message) => { console.error(`Import semantic review: ${message}`); process.exit(1); };

const benchmark = JSON.parse(fs.readFileSync(benchmarkPath, "utf8"));
const template = JSON.parse(fs.readFileSync(templatePath, "utf8"));
const expectedVariantIds = new Set(benchmark.cases.flatMap(item => item.semanticEquivalenceTests || []).map(item => item.id));
if (expectedVariantIds.size !== 12 || template.entries.length !== 12) fail("expected the current 12-variant benchmark and calibration template");
if (benchmark.version !== template.benchmarkVersion) fail("benchmark and calibration template versions differ");
if (checkOnly) {
  console.log("Blinded review importer inputs valid: 12 benchmark variants. No reviewer files or model/API calls were used.");
  process.exit(0);
}
if (!packetPath || !keyPath) fail("provide both --packet and --key paths");
if (!fs.existsSync(packetPath) || !fs.existsSync(keyPath)) fail("review packet or private answer key does not exist");

const packet = fs.readFileSync(path.resolve(packetPath), "utf8");
const key = JSON.parse(fs.readFileSync(path.resolve(keyPath), "utf8"));
if (key.benchmarkVersion !== benchmark.version) fail("answer key benchmark version does not match the current benchmark");
const reviewerId = (reviewerIdArg || key.reviewer || "").trim();
if (!reviewerId) fail("reviewer alias is missing; use --reviewer-id or generate the packet with a reviewer alias");
if (key.reviewer && reviewerId !== key.reviewer) fail("reviewer alias does not match the private answer key");
if (!Array.isArray(key.cases)) fail("private answer key has no case mapping");

const labelMap = new Map();
for (const item of key.cases) {
  if (!Array.isArray(item.answers)) fail(`${item.caseId}: answer mapping is invalid`);
  for (const answer of item.answers) {
    const mapKey = `${item.caseId}:${answer.label}`;
    if (labelMap.has(mapKey) || !answer.variantId || !expectedVariantIds.has(answer.variantId)) fail(`invalid or duplicate answer-key mapping: ${mapKey}`);
    labelMap.set(mapKey, answer.variantId);
  }
}
if (labelMap.size !== 12) fail("private answer key must map exactly 12 blinded answers");

const templateById = new Map(template.entries.map(entry => [entry.variantId, entry]));
const results = JSON.parse(JSON.stringify(template));
const resultById = new Map(results.entries.map(entry => [entry.variantId, entry]));
const seen = new Set();
const answerHeadings = [...packet.matchAll(/^### Answer ([A-Z])\\s*$/gm)];
if (answerHeadings.length !== 12) fail(`expected 12 answer sections in the completed packet, found ${answerHeadings.length}`);

for (let index = 0; index < answerHeadings.length; index += 1) {
  const match = answerHeadings[index];
  const label = match[1];
  const blockStart = match.index + match[0].length;
  const nextAnswerStart = answerHeadings[index + 1]?.index;
  const completionStart = packet.indexOf("## Completion check", blockStart);
  const nextStart = nextAnswerStart ?? (completionStart >= 0 ? completionStart : packet.length);
  const block = packet.slice(blockStart, nextStart);
  const before = packet.slice(0, match.index);
  const caseMatches = [...before.matchAll(/^## Case: (.+)$/gm)];
  const caseTitle = caseMatches.at(-1)?.[1];
  const caseEntry = key.cases.find(item => {
    const benchmarkCase = benchmark.cases.find(candidate => candidate.id === item.caseId);
    return benchmarkCase?.domain === caseTitle;
  });
  if (!caseEntry) fail(`cannot map Answer ${label} to a case; do not edit case headings`);
  const variantId = labelMap.get(`${caseEntry.caseId}:${label}`);
  if (!variantId || seen.has(variantId)) fail(`unknown or duplicate blinded answer: ${caseEntry.caseId} Answer ${label}`);
  const target = resultById.get(variantId);
  if (!target) fail(`${variantId}: no matching calibration template entry`);

  const scores = {};
  const scorePattern = /^\s*-\s*([a-z_]+)\s*:\s*(.*?)\s*\/\s*10\s*$/gm;
  for (const scoreMatch of block.matchAll(scorePattern)) {
    const domain = scoreMatch[1];
    const raw = scoreMatch[2].trim();
    if (!target.expectedDomains.includes(domain)) fail(`${variantId}: unexpected score domain ${domain}`);
    if (Object.hasOwn(scores, domain)) fail(`${variantId}: duplicate score for ${domain}`);
    if (!raw || !/^(?:10(?:\.0+)?|[0-9](?:\.\d+)?)$/.test(raw)) fail(`${variantId}: missing or invalid score for ${domain}; enter a number from 0 to 10`);
    const score = Number(raw);
    if (score < 0 || score > 10) fail(`${variantId}: score for ${domain} is outside 0–10`);
    scores[domain] = score;
  }
  const expected = [...target.expectedDomains].sort();
  if (JSON.stringify(Object.keys(scores).sort()) !== JSON.stringify(expected)) fail(`${variantId}: every expected domain must have exactly one completed score`);

  target.reviewerRubricScores = scores;
  target.reviewerId = reviewerId;
  const noteSection = block.split("**Reviewer note:**")[1];
  if (noteSection) {
    target.reviewerNotes = noteSection
      .split(/\n(?=### Answer [A-Z]|## Case:|## Completion check)/)[0]
      .split("\n")
      .map(line => line.replace(/^\s*\|?\s*/, "").trim())
      .filter(line => line && !/^_{4,}$/.test(line))
      .join(" ")
      .trim();
  }
  seen.add(variantId);
}

if (seen.size !== 12) fail("one or more blinded answers were not imported");
for (const entry of results.entries) {
  if (!seen.has(entry.variantId)) fail(`${entry.variantId}: missing reviewer score`);
  if (entry.modelRubricScores && Object.values(entry.modelRubricScores).some(value => value !== null)) {
    fail("calibration template unexpectedly contains model scores; use a clean template");
  }
}
fs.mkdirSync(path.dirname(outputPath), { recursive: true });
fs.writeFileSync(outputPath, JSON.stringify(results, null, 2) + "\n", "utf8");
console.log(`Imported 12 blinded answers for reviewer ${reviewerId} into ${outputPath}`);
console.log("Model scores remain blank. Add actual production model scores before running calibration analysis.");
