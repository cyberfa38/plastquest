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

function sentence(value: string): string {
  return value.trim().replace(/[.!?]+$/, "") + ".";
}

export function buildStaticIdealOralAnswer(reference: StaticCaseEditorialEntry["reference"]): string {
  const parts = [
    sentence(reference.caseSummary),
    "I would prioritise " + reference.prioritizedAssessment.slice(0, 4).map(x => x.replace(/[.!?]+$/, "")).join("; ") + ".",
    "My focused history and examination would include " + reference.focusedHistoryAndExamination.slice(0, 3).map(x => x.replace(/[.!?]+$/, "")).join("; ") + ".",
    "I would request " + reference.investigations.slice(0, 3).map(x => x.test + " to " + x.purpose.toLowerCase()).join("; ") + ".",
    "The likely diagnosis is " + reference.likelyDiagnosisAndClassification,
    "Management would include " + reference.stepByStepManagement.slice(0, 4).map(x => x.action.replace(/[.!?]+$/, "")).join("; ") + ".",
    "I would optimise " + reference.biologicalOptimization.slice(0, 2).map(x => x.replace(/[.!?]+$/, "")).join("; ") + ".",
    "The perioperative plan is " + reference.perioperativePlan.slice(0, 2).map(x => x.replace(/[.!?]+$/, "")).join("; ") + ".",
    "I would monitor " + reference.complicationsAndMonitoring.slice(0, 3).map(x => x.complication.toLowerCase() + " by " + x.monitoring.toLowerCase()).join("; ") + ".",
    "Follow-up includes " + reference.rehabilitationAndFollowUp.slice(0, 2).map(x => x.replace(/[.!?]+$/, "")).join("; ") + ".",
    "I would explain the treatment options, expected recovery, relevant risks and need for rehabilitation, and document the baseline findings and response to treatment."
  ];
  const words: string[] = [];
  for (const part of parts) {
    const next = part.split(/\s+/).filter(Boolean);
    if (words.length + next.length <= 215) words.push(...next);
    else if (words.length < 180) words.push(...next.slice(0, 180 - words.length));
    if (words.length >= 180) break;
  }
  while (words.length < 180) words.push(...("I would reassess clinical progress and adapt the plan to the patient’s functional goals.".split(/\s+/)));
  return words.slice(0, 215).join(" ");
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
    const next = part.split(/\\s+/).filter(Boolean);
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
