import { describe, expect, it } from "vitest";
import {
  ORAL_EXAM_DYNAMIC_RESPONSE_SCHEMA,
  ORAL_EXAM_FULL_RESPONSE_SCHEMA,
  ORAL_EXAM_RUBRIC_KEYS,
  isValidOralExamDynamicReport,
  isValidOralExamFinalReport,
} from "../worker/oral-exam-validation";

const history = Array.from({ length: 5 }, (_, index) => ({
  question: `Question ${index + 1}`,
  answer: `Candidate answer ${index + 1}`,
}));

const rubricScores = Object.fromEntries(ORAL_EXAM_RUBRIC_KEYS.map(key => [key, 7]));

function dynamicReport() {
  return {
    summary: "A safe and structured candidate performance.",
    strengths: ["Prioritised immediate safety"],
    criticalOmissions: [],
    weakPointTags: ["investigations"],
    rubricScores: { ...rubricScores },
    questionReviews: history.map(() => ({
      idealAnswer: "A concise model answer.",
      missingPoints: [],
      expectedPoints: ["A relevant clinical point"],
      whyItMatters: "This supports safe decision-making.",
    })),
  };
}

function fullReport() {
  return {
    ...dynamicReport(),
    caseSummary: "A patient with a clinically relevant presentation.",
    prioritizedAssessment: ["Assess immediate safety"],
    focusedHistoryAndExamination: ["Take a focused history"],
    investigations: [{ test: "Ultrasound", purpose: "Assess the relevant structure", expectedFinding: "Define the pathology" }],
    likelyDiagnosisAndClassification: "The most likely diagnosis with an appropriate classification.",
    stepByStepManagement: [{ step: "Initial management", action: "Stabilise the patient", rationale: "Address immediate risk" }],
    biologicalOptimization: ["Optimise relevant risk factors"],
    perioperativePlan: ["Plan appropriate perioperative care"],
    complicationsAndMonitoring: [{ complication: "Infection", monitoring: "Clinical review", action: "Treat if identified" }],
    rehabilitationAndFollowUp: ["Arrange follow-up"],
    idealOralAnswer: "A complete and concise exam-ready answer.",
    questionReviews: history.map(turn => ({
      question: turn.question,
      candidateAnswer: turn.answer,
      idealAnswer: "A concise model answer.",
      missingPoints: [],
      expectedPoints: ["A relevant clinical point"],
      whyItMatters: "This supports safe decision-making.",
    })),
  };
}

describe("Oral Exam report validation", () => {
  it("accepts a complete dynamic assessment with exactly five question reviews", () => {
    expect(isValidOralExamDynamicReport(dynamicReport(), history)).toBe(true);
  });

  it("rejects invalid rubric scores and incomplete dynamic reviews", () => {
    const invalidScore = dynamicReport();
    invalidScore.rubricScores.clinical_knowledge = 10.1;
    expect(isValidOralExamDynamicReport(invalidScore, history)).toBe(false);

    const incompleteReviews = dynamicReport();
    incompleteReviews.questionReviews.pop();
    expect(isValidOralExamDynamicReport(incompleteReviews, history)).toBe(false);
  });

  it("accepts a complete final report and ignores no required clinical section", () => {
    expect(isValidOralExamFinalReport(fullReport(), history)).toBe(true);
  });

  it("rejects a final report missing investigations or exact five-turn transcript", () => {
    const missingInvestigation = fullReport();
    missingInvestigation.investigations[0].expectedFinding = "";
    expect(isValidOralExamFinalReport(missingInvestigation, history)).toBe(false);
    expect(isValidOralExamFinalReport(fullReport(), history.slice(0, 4))).toBe(false);
  });

  it("keeps the model response schemas aligned with the five-domain rubric", () => {
    expect(ORAL_EXAM_DYNAMIC_RESPONSE_SCHEMA.required).toContain("rubricScores");
    expect(ORAL_EXAM_FULL_RESPONSE_SCHEMA.required).toContain("investigations");
    expect(ORAL_EXAM_DYNAMIC_RESPONSE_SCHEMA.properties.rubricScores.required).toEqual([...ORAL_EXAM_RUBRIC_KEYS]);
  });
});
