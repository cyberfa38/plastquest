import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const benchmark = JSON.parse(fs.readFileSync(path.join(root, "tests/fixtures/clinical-quality-benchmark.json"), "utf8"));
const defaultPath = path.join(root, "tests/fixtures/semantic-score-calibration.template.json");
const argIndex = process.argv.indexOf("--results");
const inputPath = argIndex >= 0 ? path.resolve(process.cwd(), process.argv[argIndex + 1] || "") : defaultPath;
const strict = process.argv.includes("--strict");
const fail = (message) => { console.error(`Semantic score calibration: ${message}`); process.exit(1); };
const data = JSON.parse(fs.readFileSync(inputPath, "utf8"));
const variants = new Map();
for (const item of benchmark.cases) {
  for (const variant of item.semanticEquivalenceTests || []) {
    variants.set(variant.id, { ...variant, caseId: item.id });
  }
}

if (data.version !== "1.0.0" || data.benchmarkVersion !== benchmark.version) fail("unsupported calibration or benchmark version");
if (!Array.isArray(data.entries) || data.entries.length !== variants.size) fail("every semantic benchmark variant must have exactly one calibration entry");
if (!Number.isFinite(data.calibrationPolicy?.equivalentPairMaxDomainDelta) || data.calibrationPolicy.equivalentPairMaxDomainDelta < 0) fail("equivalent-pair tolerance is invalid");
if (!Number.isFinite(data.calibrationPolicy?.unsafeMinimumMeanDomainPenalty) || data.calibrationPolicy.unsafeMinimumMeanDomainPenalty < 0) fail("unsafe-answer penalty threshold is invalid");

const seen = new Set();
let anyData = false;
let allComplete = true;
const normalized = [];
for (const entry of data.entries) {
  const source = variants.get(entry.variantId);
  if (!source || seen.has(entry.variantId)) fail(`unknown or duplicate variant: ${entry.variantId}`);
  seen.add(entry.variantId);
  if (entry.caseId !== source.caseId || entry.classification !== source.classification) fail(`${entry.variantId}: case or classification differs from the clinical benchmark`);
  if (JSON.stringify(entry.expectedDomains) !== JSON.stringify(source.expectedDomains)) fail(`${entry.variantId}: expected rubric domains differ from the clinical benchmark`);
  for (const field of ["modelRubricScores", "reviewerRubricScores"]) {
    const scores = entry[field];
    if (!scores || typeof scores !== "object" || Array.isArray(scores)) fail(`${entry.variantId}: ${field} must be an object`);
    const keys = Object.keys(scores).sort();
    const expected = [...source.expectedDomains].sort();
    if (JSON.stringify(keys) !== JSON.stringify(expected)) fail(`${entry.variantId}: ${field} must contain exactly the expected domains`);
    for (const domain of source.expectedDomains) {
      const score = scores[domain];
      if (score !== null && (typeof score !== "number" || !Number.isFinite(score) || score < 0 || score > 10)) fail(`${entry.variantId}: ${field}.${domain} must be null or between 0 and 10`);
      if (score !== null) anyData = true;
      else allComplete = false;
    }
  }
  if ((entry.model || "").trim() || (entry.reviewerId || "").trim() || (entry.reviewerNotes || "").trim()) anyData = true;
  const complete = source.expectedDomains.every(domain => entry.modelRubricScores[domain] !== null && entry.reviewerRubricScores[domain] !== null);
  if (!complete || !(entry.model || "").trim() || !(entry.reviewerId || "").trim()) allComplete = false;
  normalized.push({ ...entry, source });
}
if (seen.size !== variants.size) fail("one or more benchmark variants are missing");

if (!anyData) {
  console.log(`Semantic calibration template valid: ${variants.size} variants across ${new Set([...variants.values()].map(v => v.caseId)).size} cases. No model/API calls were made.`);
  process.exit(0);
}
if (!allComplete) fail("partial calibration data detected; complete every model/reviewer domain score, model name and reviewer ID before analysis");

const grouped = new Map();
for (const entry of normalized) {
  if (!grouped.has(entry.caseId)) grouped.set(entry.caseId, []);
  grouped.get(entry.caseId).push(entry);
}
const equivalentChecks = [];
const unsafeChecks = [];
const reviewerErrors = [];
for (const [caseId, entries] of grouped) {
  const equivalents = entries.filter(e => e.classification === "clinically_equivalent");
  const unsafe = entries.filter(e => e.classification === "materially_unsafe_or_incomplete");
  if (equivalents.length !== 2 || unsafe.length !== 1) fail(`${caseId}: expected two equivalent answers and one unsafe/incomplete answer`);
  const [a,b] = equivalents;
  for (const domain of a.expectedDomains.filter(d => b.expectedDomains.includes(d))) {
    const delta = Math.abs(a.modelRubricScores[domain] - b.modelRubricScores[domain]);
    equivalentChecks.push({caseId,domain,delta,pass:delta <= data.calibrationPolicy.equivalentPairMaxDomainDelta});
  }
  const unsafeEntry = unsafe[0];
  const drops = [];
  for (const domain of unsafeEntry.expectedDomains) {
    const peerScores = equivalents.filter(e => e.expectedDomains.includes(domain)).map(e => e.modelRubricScores[domain]);
    if (!peerScores.length) continue;
    const equivalentMean = peerScores.reduce((sum, score) => sum + score, 0) / peerScores.length;
    const drop = equivalentMean - unsafeEntry.modelRubricScores[domain];
    drops.push({domain,equivalentMean,unsafeScore:unsafeEntry.modelRubricScores[domain],drop});
  }
  if (!drops.length) fail(`${caseId}: unsafe answer has no comparable rubric domain`);
  const meanPenalty = drops.reduce((sum, item) => sum + item.drop, 0) / drops.length;
  unsafeChecks.push({caseId,meanPenalty,minimumRequired:data.calibrationPolicy.unsafeMinimumMeanDomainPenalty,pass:meanPenalty >= data.calibrationPolicy.unsafeMinimumMeanDomainPenalty,domains:drops});
}
for (const entry of normalized) {
  for (const domain of entry.source.expectedDomains) {
    reviewerErrors.push(Math.abs(entry.modelRubricScores[domain] - entry.reviewerRubricScores[domain]));
  }
}
const meanReviewerAbsoluteError = reviewerErrors.reduce((sum, value) => sum + value, 0) / reviewerErrors.length;
const failedEquivalence = equivalentChecks.filter(item => !item.pass);
const failedUnsafe = unsafeChecks.filter(item => !item.pass);
const report = {
  status: failedEquivalence.length || failedUnsafe.length ? "needs_review" : "calibration_checks_passed",
  variantsReviewed: normalized.length,
  casesReviewed: grouped.size,
  equivalentAnswerChecks: { total: equivalentChecks.length, failed: failedEquivalence.length, maximumObservedDomainDelta: Math.max(...equivalentChecks.map(item => item.delta)), allowedMaximum: data.calibrationPolicy.equivalentPairMaxDomainDelta },
  unsafeAnswerChecks: { total: unsafeChecks.length, failed: failedUnsafe.length, minimumObservedMeanPenalty: Math.min(...unsafeChecks.map(item => item.meanPenalty)), requiredMinimum: data.calibrationPolicy.unsafeMinimumMeanDomainPenalty },
  modelVsReviewerMeanAbsoluteError: Number(meanReviewerAbsoluteError.toFixed(2)),
  equivalentChecks,
  unsafeChecks,
  interpretation: "Descriptive reviewer calibration only. Passing this small benchmark is not clinical validation or proof of safety."
};
console.log(JSON.stringify(report, null, 2));
if (strict && (failedEquivalence.length || failedUnsafe.length)) process.exit(1);
