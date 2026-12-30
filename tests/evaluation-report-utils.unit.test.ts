import { describe, expect, it } from "vitest";
import {
  isValidEvaluationReport,
  normalizeEvaluationWeakPointTags,
  normalizeOralWeakPointTags
} from "../worker/evaluation-report-utils";

const validReport = () => ({
  score: 8,
  maxScore: 10,
  overall: "Good clinical approach.",
  strengths: ["Clear assessment"],
  missingPoints: ["Ultrasound"],
  criticalOmissions: [],
  clinicalReasoning: "The plan is reasonable.",
  communication: "Structured presentation.",
  improvedAnswer: "I would assess the patient systematically.",
  nextDrill: "Practise investigation selection.",
  weakPointTags: ["investigations"]
});

describe("evaluation report helpers", () => {
  it("normalizes known oral tags, removes duplicates and limits to five", () => {
    expect(normalizeOralWeakPointTags([
      "Safety", "ABCDe", "imaging", "surgical anatomy", "follow-up", "communication", "unknown", 7
    ])).toEqual(["clinical-assessment", "investigations", "anatomy", "perioperative-care", "communication"]);
  });

  it("normalizes evaluator tags while preserving valid unknown concepts", () => {
    expect(normalizeEvaluationWeakPointTags([
      "Investigation Selection", "ultrasound / imaging", "  Clinical Reasoning  ", "!!!", 4, "Investigation Selection"
    ])).toEqual(["investigations", "ultrasound-imaging", "clinical-reasoning"]);
  });

  it("returns an empty list for non-array tag input", () => {
    expect(normalizeOralWeakPointTags("anatomy")).toEqual([]);
    expect(normalizeEvaluationWeakPointTags(null)).toEqual([]);
  });

  it("accepts a complete evaluation report", () => {
    expect(isValidEvaluationReport(validReport())).toBe(true);
  });

  it("rejects malformed reports and out-of-range scores", () => {
    expect(isValidEvaluationReport(null)).toBe(false);
    expect(isValidEvaluationReport([])).toBe(false);
    expect(isValidEvaluationReport({ ...validReport(), score: 10.1 })).toBe(false);
    expect(isValidEvaluationReport({ ...validReport(), maxScore: 9 })).toBe(false);
    expect(isValidEvaluationReport({ ...validReport(), criticalOmissions: Array(21).fill("omission") })).toBe(false);
    expect(isValidEvaluationReport({ ...validReport(), improvedAnswer: "" })).toBe(false);
  });
});
