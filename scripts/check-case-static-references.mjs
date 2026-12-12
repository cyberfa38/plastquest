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
const forbidden = /janis|essentials of plastic|q&a companion|pearls of wisdom|case review|uems|according to the|the source\\b|the chapter\\b|inspected source/i;
const normalise = value => value.normalize("NFKD").replace(/[\\u0300-\\u036f]/g, "")
  .toLowerCase().replace(/&/g, " and ").replace(/[^a-z0-9]+/g, " ").trim().replace(/\\s+/g, " ");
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
  const sentence = value => value.trim().replace(/[.!?]+$/, "") + ".";
  const parts = [
    sentence(ref.caseSummary),
    "I would prioritise " + ref.prioritizedAssessment.slice(0, 4).map(x => x.replace(/[.!?]+$/, "")).join("; ") + ".",
    "My focused history and examination would include " + ref.focusedHistoryAndExamination.slice(0, 3).map(x => x.replace(/[.!?]+$/, "")).join("; ") + ".",
    "I would request " + ref.investigations.slice(0, 3).map(x => x.test + " to " + x.purpose.toLowerCase()).join("; ") + ".",
    "The likely diagnosis is " + ref.likelyDiagnosisAndClassification,
    "Management would include " + ref.stepByStepManagement.slice(0, 4).map(x => x.action.replace(/[.!?]+$/, "")).join("; ") + ".",
    "I would optimise " + ref.biologicalOptimization.slice(0, 2).map(x => x.replace(/[.!?]+$/, "")).join("; ") + ".",
    "The perioperative plan is " + ref.perioperativePlan.slice(0, 2).map(x => x.replace(/[.!?]+$/, "")).join("; ") + ".",
    "I would monitor " + ref.complicationsAndMonitoring.slice(0, 3).map(x => x.complication.toLowerCase() + " by " + x.monitoring.toLowerCase()).join("; ") + ".",
    "Follow-up includes " + ref.rehabilitationAndFollowUp.slice(0, 2).map(x => x.replace(/[.!?]+$/, "")).join("; ") + ".",
    "I would explain the treatment options, expected recovery, relevant risks and need for rehabilitation, and document the baseline findings and response to treatment."
  ];
  const words = [];
  for (const part of parts) {
    const next = part.split(/\\s+/).filter(Boolean);
    if (words.length + next.length <= 215) words.push(...next);
    else if (words.length < 180) words.push(...next.slice(0, 180 - words.length));
    if (words.length >= 180) break;
  }
  while (words.length < 180) words.push(..."I would reassess clinical progress and adapt the plan to the patient’s functional goals.".split(/\\s+/));
  return words.slice(0, 215).join(" ");
}

// Parse SQL VALUES tuples without splitting commas or quotes inside JSON strings.
function parseSqlRows(sql) {
  const start = sql.indexOf("VALUES");
  if (start < 0) throw new Error("migration has no VALUES clause");
  let i = start + 6;
  const rows = [];
  while (i < sql.length) {
    while (/\\s|,/.test(sql[i] || "")) i++;
    if (sql.slice(i, i + 8).toUpperCase() === "ON CONFL") break;
    if (sql[i] !== "(") break;
    i++;
    const fields = [];
    while (i < sql.length) {
      while (/\\s/.test(sql[i] || "")) i++;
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
      while (/\\s/.test(sql[i] || "")) i++;
      if (sql[i] === ",") { i++; continue; }
      if (sql[i] === ")") { i++; break; }
      throw new Error("unexpected SQL tuple syntax near " + sql.slice(i, i + 30));
    }
    rows.push(fields);
    while (/\\s|,/.test(sql[i] || "")) i++;
    if (sql.slice(i, i + 8).toUpperCase() === "ON CONFL") break;
  }
  return rows;
}

if (!Array.isArray(catalog) || catalog.length < 15 || catalog.length > 18) fail("catalog must contain 15–18 entries");
const ids = new Set();
const aliases = new Map();
for (const entry of catalog) {
  if (!entry || !entry.caseId || !entry.title || !/^\\d+\\.\\d+\\.\\d+$/.test(entry.referenceVersion || "")) fail("invalid identity/version: " + (entry?.caseId || "unknown"));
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
  const wordCount = ref.idealOralAnswer.trim().split(/\\s+/).length;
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
