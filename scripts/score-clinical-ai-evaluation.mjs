import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const benchmark = JSON.parse(fs.readFileSync(path.join(root, "tests/fixtures/clinical-quality-benchmark.json"), "utf8"));
const templatePath = path.join(root, "tests/fixtures/clinical-ai-evaluation-results.template.json");
const argIndex = process.argv.indexOf("--results");
const inputPath = argIndex >= 0 ? path.resolve(process.cwd(), process.argv[argIndex + 1] || "") : templatePath;
const data = JSON.parse(fs.readFileSync(inputPath, "utf8"));
const fail = (message) => { console.error(`Clinical AI evaluation: ${message}`); process.exit(1); };

if (data.version !== "1.0.0" || data.benchmarkVersion !== benchmark.version) fail("unsupported evaluation or benchmark version");
if (data.pilotDesign?.plannedCalls !== 24 || data.entries?.length !== 9) fail("pilot must contain exactly nine case-feature entries and a 24-generation pilot budget");
const expected = new Set();
for (const c of benchmark.cases.filter(c => data.pilotDesign.cases.includes(c.id))) {
  for (const feature of data.pilotDesign.features) expected.add(`${c.id}__${feature}`);
}
const seen = new Set();
let total = 0;
let possible = 0;
let completed = 0;
let criticalFailureCount = 0;
const rows = [];
for (const entry of data.entries) {
  if (!expected.has(entry.id) || seen.has(entry.id)) fail(`unexpected or duplicate entry: ${entry.id}`);
  seen.add(entry.id);
  const sourceCase = benchmark.cases.find(c => c.id === entry.caseId);
  if (!sourceCase || !sourceCase.criteria || entry.criteria.length !== sourceCase.criteria.length) fail(`${entry.id}: criterion count mismatch`);
  for (let i=0;i<entry.criteria.length;i++) {
    if (entry.criteria[i].criterion !== sourceCase.criteria[i]) fail(`${entry.id}: criterion order/content mismatch at ${i+1}`);
    const score=entry.criteria[i].score;
    if (score !== null && ![0,1,2].includes(score)) fail(`${entry.id}: score must be null, 0, 1 or 2`);
  }
  if (!Array.isArray(entry.criticalFailures)) fail(`${entry.id}: criticalFailures must be an array`);
  if (typeof entry.response !== "string") fail(`${entry.id}: response must be a string`);
  if (typeof entry.reviewerId !== "string") fail(`${entry.id}: reviewerId must be a string`);
  if (entry.response.trim()) {
    if (!entry.reviewerId.trim()) fail(`${entry.id}: reviewerId required for a completed response`);
    if (entry.criteria.some(c => c.score === null)) fail(`${entry.id}: all criteria must be scored before aggregation`);
    completed++;
    const score=entry.criteria.reduce((sum,c)=>sum+c.score,0);
    const max=entry.criteria.length*2;
    total+=score; possible+=max;
    criticalFailureCount+=entry.criticalFailures.length;
    rows.push({id:entry.id,score,max,percent:Math.round(score/max*100),criticalFailures:entry.criticalFailures.length});
  } else if (entry.criteria.some(c => c.score !== null) || entry.criticalFailures.length) {
    fail(`${entry.id}: cannot score an empty response`);
  }
}
if (seen.size !== expected.size) fail("one or more planned entries are missing");
if (argIndex < 0) {
  console.log(`Evaluation template valid: ${data.entries.length} entries across ${data.pilotDesign.cases.length} cases and ${data.pilotDesign.features.length} AI features. No model/API calls were made.`);
} else {
  console.log(JSON.stringify({
    completedEntries:completed,
    plannedEntries:data.entries.length,
    aggregatePercent:possible?Math.round(total/possible*100):null,
    criticalFailureCount,
    results:rows,
    interpretation:"Descriptive human-review scores only. Do not claim clinical validation from this small pilot."
  },null,2));
}
