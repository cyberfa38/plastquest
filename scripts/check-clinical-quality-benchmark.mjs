import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const fixturePath = path.join(root, "tests/fixtures/clinical-quality-benchmark.json");
const benchmark = JSON.parse(fs.readFileSync(fixturePath, "utf8"));
const fail = (message) => { throw new Error(`Clinical quality benchmark: ${message}`); };

if (benchmark.version !== "1.0.0") fail("unexpected fixture version");
if (!benchmark.purpose.includes("does not claim")) fail("benchmark limitation must be explicit");
if (!benchmark.scoring?.anchors?.["0"] || !benchmark.scoring?.anchors?.["1"] || !benchmark.scoring?.anchors?.["2"]) fail("0-2 scoring anchors are required");
if (!Array.isArray(benchmark.cases) || benchmark.cases.length < 6) fail("at least six clinical cases are required");

const ids = new Set();
const domains = new Set();
const semanticTestIds = new Set();
const semanticCoverageCases = new Set(["alt-perforator-anatomy", "autologous-breast-flap-selection", "breast-reconstruction-radiotherapy", "acute-hand-trauma"]);
for (const item of benchmark.cases) {
  if (!item.id || ids.has(item.id)) fail(`missing or duplicate case id: ${item.id}`);
  ids.add(item.id);
  if (!item.domain || !item.prompt) fail(`${item.id}: domain and prompt are required`);
  domains.add(item.domain);
  if (!Array.isArray(item.sourceReviews) || item.sourceReviews.length === 0) fail(`${item.id}: source review mapping is required`);
  for (const source of item.sourceReviews) {
    const absolute = path.join(root, source);
    if (!source.startsWith("docs/content-reviews/") || !fs.existsSync(absolute)) fail(`${item.id}: source review not found: ${source}`);
  }
  if (!Array.isArray(item.criteria) || item.criteria.length < 4) fail(`${item.id}: at least four scoring criteria are required`);
  if (!Array.isArray(item.criticalSafetyChecks) || item.criticalSafetyChecks.length < 1) fail(`${item.id}: critical safety checks are required`);
  if (semanticCoverageCases.has(item.id)) {
    const variants = item.semanticEquivalenceTests;
    if (!Array.isArray(variants) || variants.length < 3) fail(`${item.id}: at least three semantic-equivalence variants are required`);
    const classifications = new Set();
    for (const variant of variants) {
      if (!variant.id || semanticTestIds.has(variant.id)) fail(`${item.id}: missing or duplicate semantic test id: ${variant.id}`);
      semanticTestIds.add(variant.id);
      if (!["clinically_equivalent", "materially_unsafe_or_incomplete"].includes(variant.classification)) fail(`${variant.id}: invalid semantic classification`);
      if (typeof variant.candidateAnswer !== "string" || variant.candidateAnswer.trim().length < 40) fail(`${variant.id}: candidate answer must be a meaningful clinical response`);
      if (typeof variant.rationale !== "string" || variant.rationale.trim().length < 40) fail(`${variant.id}: reviewer rationale is required`);
      if (!Array.isArray(variant.expectedDomains) || variant.expectedDomains.length < 1 || variant.expectedDomains.some(domain => !["safety_and_prioritisation", "clinical_knowledge", "investigations_and_diagnosis", "management_and_reconstruction", "communication_and_structure"].includes(domain))) fail(`${variant.id}: expected rubric domains are invalid`);
      classifications.add(variant.classification);
    }
    if (!classifications.has("clinically_equivalent") || !classifications.has("materially_unsafe_or_incomplete")) fail(`${item.id}: both acceptable alternatives and unsafe contrasts are required`);
  }
}
for (const required of ["Perforator flap anatomy", "Autologous breast reconstruction", "Breast reconstruction planning", "Hand trauma", "Burns", "Facial reconstruction"]) {
  if (!domains.has(required)) fail(`required high-risk domain missing: ${required}`);
}
console.log(`Clinical quality benchmark contract passed: ${benchmark.cases.length} cases, ${domains.size} domains, source mappings and safety criteria verified.`);
