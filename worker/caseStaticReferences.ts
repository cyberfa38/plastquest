import catalog from "./caseStaticReferences.json";

export type StaticCaseReference = {
  caseSummary: string;
  prioritizedAssessment: string[];
  focusedHistoryAndExamination: string[];
  investigations: { test: string; purpose: string; expectedFinding: string }[];
  likelyDiagnosisAndClassification: string;
  stepByStepManagement: { step: string; action: string; rationale: string }[];
  biologicalOptimization: string[];
  perioperativePlan: string[];
  complicationsAndMonitoring: { complication: string; monitoring: string; action: string }[];
  rehabilitationAndFollowUp: string[];
  idealOralAnswer: string;
};

export type StaticCaseEditorialEntry = {
  caseId: string;
  title: string;
  aliases: string[];
  referenceVersion: string;
  reviewStatus: "source_audited";
  sourceAuditRef: string;
  lastAuditedAt: string;
  reference: Omit<StaticCaseReference, "idealOralAnswer"> & { idealOralAnswer?: string };
};

const entries = catalog as StaticCaseEditorialEntry[];

function cleanPoint(value: string): string {
  return value.trim().replace(/[.!?]+$/, "");
}

export function buildStaticIdealOralAnswer(reference: StaticCaseEditorialEntry["reference"]): string {
  const parts = [
    cleanPoint(reference.caseSummary) + ".",
    "My immediate priorities are: " + reference.prioritizedAssessment.slice(0, 2).map(cleanPoint).join("; ") + ".",
    "Focused history includes: " + cleanPoint(reference.focusedHistoryAndExamination[0]) + ".",
    "Examination includes: " + reference.focusedHistoryAndExamination.slice(1, 3).map(cleanPoint).join("; ") + ".",
    "Investigations include: " + reference.investigations.slice(0, 1).map(item => cleanPoint(item.test) + " to " + cleanPoint(item.purpose).toLowerCase()).join("; ") + ".",
    "The likely diagnosis is " + cleanPoint(reference.likelyDiagnosisAndClassification) + ".",
    "Management includes: " + reference.stepByStepManagement.slice(0, 2).map(item => cleanPoint(item.action)).join("; ") + ".",
    "Biological optimisation includes: " + cleanPoint(reference.biologicalOptimization[0]) + ".",
    "Perioperative planning includes: " + cleanPoint(reference.perioperativePlan[0]) + ".",
    "Monitoring includes: " + cleanPoint(reference.complicationsAndMonitoring[0].complication) + " — " + cleanPoint(reference.complicationsAndMonitoring[0].monitoring) + ".",
    "Rehabilitation and follow-up include: " + cleanPoint(reference.rehabilitationAndFollowUp[0]) + ".",
    "I would explain the options, expected recovery, relevant risks and rehabilitation plan, and reassess function at follow-up."
  ];
  const countWords = () => parts.join(" ").split(/\s+/).filter(Boolean).length;
  const extras = [
    reference.stepByStepManagement[2] ? "Further management: " + cleanPoint(reference.stepByStepManagement[2].action) + "." : "",
    reference.investigations[1] ? "Additional investigation: " + cleanPoint(reference.investigations[1].test) + " to " + cleanPoint(reference.investigations[1].purpose).toLowerCase() + "." : "",
    reference.prioritizedAssessment[2] ? "I would also: " + cleanPoint(reference.prioritizedAssessment[2]) + "." : "",
    reference.complicationsAndMonitoring[1] ? "I would also monitor: " + cleanPoint(reference.complicationsAndMonitoring[1].complication) + " — " + cleanPoint(reference.complicationsAndMonitoring[1].monitoring) + "." : "",
    reference.rehabilitationAndFollowUp[1] ? "Further follow-up: " + cleanPoint(reference.rehabilitationAndFollowUp[1]) + "." : ""
  ].filter(Boolean);
  for (const extra of extras) {
    if (countWords() >= 180) break;
    const nextCount = (parts.join(" ") + " " + extra).split(/\s+/).filter(Boolean).length;
    if (nextCount <= 220) parts.push(extra);
  }
  while (countWords() > 220 && parts.length > 10) parts.pop();
  return parts.join(" ");
}
export const caseStaticReferences = entries.map(entry => ({
  ...entry,
  reference: {
    ...entry.reference,
    idealOralAnswer: entry.reference.idealOralAnswer || buildStaticIdealOralAnswer(entry.reference),
  } as StaticCaseReference,
}));


export function buildStaticClinicalAnchor(reference: StaticCaseReference): string {
  const parts = [
    "Diagnosis and classification: " + reference.likelyDiagnosisAndClassification,
    "Prioritised assessment: " + reference.prioritizedAssessment.slice(0, 4).join("; "),
    "Key management: " + reference.stepByStepManagement.slice(0, 4).map(item => item.step + ": " + item.action).join("; "),
    "Critical safety and complications: " + reference.complicationsAndMonitoring.slice(0, 3).map(item => item.complication + " — monitor " + item.monitoring + "; action: " + item.action).join("; "),
    "Focused checks: " + reference.focusedHistoryAndExamination.slice(0, 2).join("; "),
  ];
  const words: string[] = [];
  for (const part of parts) {
    const next = part.split(/\s+/).filter(Boolean);
    if (words.length + next.length <= 220) words.push(...next);
    else if (words.length < 150) words.push(...next.slice(0, 150 - words.length));
    if (words.length >= 150) break;
  }
  return words.join(" ");
}

function normalise(value: string): string {
  return value.normalize("NFKD").replace(/[\u0300-\u036f]/g, "").toLowerCase()
    .replace(/&/g, " and ").replace(/[^a-z0-9]+/g, " ").trim().replace(/\s+/g, " ");
}

export function resolveStaticCaseReferenceId(requestedCaseId?: unknown, topic?: unknown): string | null {
  const candidates = [requestedCaseId, topic]
    .filter((value): value is string => typeof value === "string" && value.trim().length > 0)
    .map(normalise);
  if (!candidates.length) return null;
  for (const entry of caseStaticReferences) {
    const keys = [entry.caseId, entry.title, ...entry.aliases].map(normalise);
    if (candidates.some(candidate => keys.includes(candidate))) return entry.caseId;
  }
  return null;
}

export function getStaticCaseReference(caseId: string): StaticCaseReference | null {
  return caseStaticReferences.find(entry => entry.caseId === caseId)?.reference || null;
}
