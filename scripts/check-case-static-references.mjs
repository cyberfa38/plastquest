import fs from "node:fs";
import path from "node:path";

const root = process.cwd();
const catalogPath = path.join(root, "worker/caseStaticReferences.json");
const migrationPath = path.join(root, "migrations/0044_seed_case_static_references.sql");
const catalog = JSON.parse(fs.readFileSync(catalogPath, "utf8"));
const migration = fs.readFileSync(migrationPath, "utf8");
const required = [
  "caseSummary", "prioritizedAssessment", "focusedHistoryAndExamination",
  "investigations", "likelyDiagnosisAndClassification", "stepByStepManagement",
  "biologicalOptimization", "perioperativePlan", "complicationsAndMonitoring",
  "rehabilitationAndFollowUp", "idealOralAnswer",
];
const forbidden = /janis|essentials of plastic|q&a companion|pearls of wisdom|case review|uems|according to the|the source\b|the chapter\b|inspected source/i;
const normalise = value => value.normalize("NFKD").replace(/[\u0300-\u036f]/g, "")
  .toLowerCase().replace(/&/g, " and ").replace(/[^a-z0-9]+/g, " ").trim().replace(/\s+/g, " ");
const fail = message => { console.error("case-static-reference check failed:", message); process.exitCode = 1; };

function strings(value) {
  return Array.isArray(value) && value.every(item => typeof item === "string" && item.trim());
}
function walkStrings(value, visit) {
  if (typeof value === "string") visit(value);
  else if (Array.isArray(value)) value.forEach(item => walkStrings(item, visit));
  else if (value && typeof value === "object") Object.values(value).forEach(item => walkStrings(item, visit));
}
function buildIdealOralAnswer(ref) {
  const clean = value => value.trim().replace(/[.!?]+$/, "");
  const parts = [
    clean(ref.caseSummary) + ".",
    "My immediate priorities are: " + ref.prioritizedAssessment.slice(0, 2).map(clean).join("; ") + ".",
    "Focused history includes: " + clean(ref.focusedHistoryAndExamination[0]) + ".",
    "Examination includes: " + ref.focusedHistoryAndExamination.slice(1, 3).map(clean).join("; ") + ".",
    "Investigations include: " + ref.investigations.slice(0, 1).map(item => clean(item.test) + " to " + clean(item.purpose).toLowerCase()).join("; ") + ".",
    "The likely diagnosis is " + clean(ref.likelyDiagnosisAndClassification) + ".",
    "Management includes: " + ref.stepByStepManagement.slice(0, 2).map(item => clean(item.action)).join("; ") + ".",
    "Biological optimisation includes: " + clean(ref.biologicalOptimization[0]) + ".",
    "Perioperative planning includes: " + clean(ref.perioperativePlan[0]) + ".",
    "Monitoring includes: " + clean(ref.complicationsAndMonitoring[0].complication) + " — " + clean(ref.complicationsAndMonitoring[0].monitoring) + ".",
    "Rehabilitation and follow-up include: " + clean(ref.rehabilitationAndFollowUp[0]) + ".",
    "I would explain the options, expected recovery, relevant risks and rehabilitation plan, and reassess function at follow-up."
  ];
  const countWords = () => parts.join(" ").split(/\s+/).filter(Boolean).length;
  const extras = [
    ref.stepByStepManagement[2] ? "Further management: " + clean(ref.stepByStepManagement[2].action) + "." : "",
    ref.investigations[1] ? "Additional investigation: " + clean(ref.investigations[1].test) + " to " + clean(ref.investigations[1].purpose).toLowerCase() + "." : "",
    ref.prioritizedAssessment[2] ? "I would also: " + clean(ref.prioritizedAssessment[2]) + "." : "",
    ref.complicationsAndMonitoring[1] ? "I would also monitor: " + clean(ref.complicationsAndMonitoring[1].complication) + " — " + clean(ref.complicationsAndMonitoring[1].monitoring) + "." : "",
    ref.rehabilitationAndFollowUp[1] ? "Further follow-up: " + clean(ref.rehabilitationAndFollowUp[1]) + "." : ""
  ].filter(Boolean);
  for (const extra of extras) {
    if (countWords() >= 180) break;
    const nextCount = (parts.join(" ") + " " + extra).split(/\s+/).filter(Boolean).length;
    if (nextCount <= 220) parts.push(extra);
  }
  while (countWords() > 220 && parts.length > 10) parts.pop();
  return parts.join(" ");
}

// Parse SQL VALUES tuples without splitting commas or quotes inside JSON strings.
function parseSqlRows(sql) {
  const start = sql.indexOf("VALUES");
  if (start < 0) throw new Error("migration has no VALUES clause");
  let i = start + 6;
  const rows = [];
  while (i < sql.length) {
    while (/\s|,/.test(sql[i] || "")) i++;
    if (sql.slice(i, i + 8).toUpperCase() === "ON CONFL") break;
    if (sql[i] !== "(") break;
    i++;
    const fields = [];
    while (i < sql.length) {
      while (/\s/.test(sql[i] || "")) i++;
      if (sql[i] === "'") {
        i++;
        let value = "";
        while (i < sql.length) {
          if (sql[i] === "'" && sql[i + 1] === "'") { value += "'"; i += 2; continue; }
          if (sql[i] === "'") { i++; break; }
          value += sql[i++];
        }
        fields.push(value);
      } else {
        const end = sql.indexOf(",", i);
        const close = sql.indexOf(")", i);
        const stop = end < 0 ? close : close < 0 ? end : Math.min(end, close);
        fields.push(sql.slice(i, stop).trim());
        i = stop;
      }
      while (/\s/.test(sql[i] || "")) i++;
      if (sql[i] === ",") { i++; continue; }
      if (sql[i] === ")") { i++; break; }
      throw new Error("unexpected SQL tuple syntax near " + sql.slice(i, i + 30));
    }
    rows.push(fields);
    while (/\s|,/.test(sql[i] || "")) i++;
    if (sql.slice(i, i + 8).toUpperCase() === "ON CONFL") break;
  }
  return rows;
}

if (!Array.isArray(catalog) || catalog.length < 15 || catalog.length > 18) fail("catalog must contain 15–18 entries");
const ids = new Set();
const aliases = new Map();
for (const entry of catalog) {
  if (!entry || !entry.caseId || !entry.title || !/^\d+\.\d+\.\d+$/.test(entry.referenceVersion || "")) fail("invalid identity/version: " + (entry?.caseId || "unknown"));
  if (ids.has(entry.caseId)) fail("duplicate caseId: " + entry.caseId);
  ids.add(entry.caseId);
  if (!Array.isArray(entry.aliases) || !entry.aliases.length) fail("aliases missing: " + entry.caseId);
  for (const alias of entry.aliases) {
    const key = normalise(alias);
    if (!key) fail("empty alias: " + entry.caseId);
    if (aliases.has(key)) fail("duplicate alias '" + alias + "' in " + entry.caseId + " and " + aliases.get(key));
    aliases.set(key, entry.caseId);
  }
  if (entry.reviewStatus !== "source_audited" || !entry.sourceAuditRef || !entry.lastAuditedAt) fail("honest editorial metadata missing: " + entry.caseId);
  if (entry.reviewStatus === "clinically_approved" && (!entry.clinicalReviewerId || !entry.clinicallyApprovedAt)) fail("clinical approval requires human reviewer metadata: " + entry.caseId);
  const ref = { ...entry.reference, idealOralAnswer: entry.reference?.idealOralAnswer || buildIdealOralAnswer(entry.reference) };
  for (const key of required) if (!(key in ref)) fail(entry.caseId + " missing " + key);
  if (!ref.caseSummary?.trim() || !ref.likelyDiagnosisAndClassification?.trim()) fail("required narrative fields empty: " + entry.caseId);
  if (!strings(ref.prioritizedAssessment) || ref.prioritizedAssessment.length > 5) fail("prioritizedAssessment invalid: " + entry.caseId);
  if (!strings(ref.focusedHistoryAndExamination) || ref.focusedHistoryAndExamination.length > 6) fail("focusedHistoryAndExamination invalid: " + entry.caseId);
  if (!Array.isArray(ref.investigations) || ref.investigations.length > 5 || !ref.investigations.every(x => x?.test?.trim() && x?.purpose?.trim() && x?.expectedFinding?.trim())) fail("investigations invalid: " + entry.caseId);
  if (!Array.isArray(ref.stepByStepManagement) || ref.stepByStepManagement.length > 6 || !ref.stepByStepManagement.every(x => x?.step?.trim() && x?.action?.trim() && x?.rationale?.trim())) fail("stepByStepManagement invalid: " + entry.caseId);
  if (!strings(ref.biologicalOptimization) || !strings(ref.perioperativePlan) || !strings(ref.rehabilitationAndFollowUp)) fail("list fields invalid: " + entry.caseId);
  if (!Array.isArray(ref.complicationsAndMonitoring) || ref.complicationsAndMonitoring.length > 5 || !ref.complicationsAndMonitoring.every(x => x?.complication?.trim() && x?.monitoring?.trim() && x?.action?.trim())) fail("complicationsAndMonitoring invalid: " + entry.caseId);
  const wordCount = ref.idealOralAnswer.trim().split(/\s+/).length;
  if (wordCount < 180 || wordCount > 220) fail(entry.caseId + " idealOralAnswer must be 180–220 words (got " + wordCount + ")");
  walkStrings(ref, value => { if (forbidden.test(value)) fail(entry.caseId + " contains learner-facing source narration: " + value); });
}

const sqlRows = parseSqlRows(migration);
if (sqlRows.length !== catalog.length) fail("migration row count " + sqlRows.length + " does not match catalog " + catalog.length);
const byId = new Map(sqlRows.map(row => [row[0], row]));
for (const entry of catalog) {
  const row = byId.get(entry.caseId);
  if (!row) { fail("migration missing case " + entry.caseId); continue; }
  if (row.length !== 5 || row[1] !== entry.title || row[2] !== entry.referenceVersion || row[4] !== "CURRENT_TIMESTAMP") fail("migration metadata drift for " + entry.caseId);
  let seeded;
  try { seeded = JSON.parse(row[3]); } catch { fail("invalid reference_json for " + entry.caseId); continue; }
  const expected = { ...entry.reference, idealOralAnswer: entry.reference.idealOralAnswer || buildIdealOralAnswer(entry.reference) };
  if (JSON.stringify(seeded) !== JSON.stringify(expected)) fail("migration reference_json drift for " + entry.caseId);
}
if (!process.exitCode) console.log("case-static-reference quality gate passed: " + catalog.length + " curated references, 11 fields, 180–220-word answers, SQL/catalog exact match");
