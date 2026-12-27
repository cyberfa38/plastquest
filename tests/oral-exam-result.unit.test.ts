import { describe, expect, it, vi } from "vitest";
import { finalizeOralExamResult, prepareOralExamResult } from "../worker/oral-exam-result";

const history = [
  { question: "Question 1", answer: "Answer 1" },
  { question: "Question 2", answer: "Answer 2" },
];

describe("oral exam result finalization", () => {
  it("preserves the opening response when no final report is being prepared", () => {
    const result = { nextQuestion: "Opening question" };
    expect(prepareOralExamResult(result, {
      isFinal: false,
      staticReference: { caseSummary: "Approved content" },
      history,
      normalizeWeakPointTags: vi.fn(),
    })).toEqual(result);
  });

  it("keeps approved static teaching content and only merges candidate-specific fields", () => {
    const normalize = vi.fn((value: unknown) => Array.isArray(value) ? ["investigations"] : []);
    const result = prepareOralExamResult({
      summary: "Candidate summary",
      strengths: ["Safe plan"],
      criticalOmissions: [],
      weakPointTags: ["imaging"],
      rubricScores: { clinical_knowledge: 8 },
      questionReviews: [{ idealAnswer: "Expected answer" }],
      caseSummary: "Model supplied content must not win",
    }, {
      isFinal: true,
      staticReference: { caseSummary: "Server-approved case summary", investigations: ["X-ray"] },
      history,
      normalizeWeakPointTags: normalize,
    });
    expect(result.caseSummary).toBe("Server-approved case summary");
    expect(result.investigations).toEqual(["X-ray"]);
    expect(result.summary).toBe("Candidate summary");
    expect(result.weakPointTags).toEqual(["investigations"]);
    expect(result.questionReviews[0]).toMatchObject({
      question: "Question 1",
      candidateAnswer: "Answer 1",
      idealAnswer: "Expected answer",
    });
    expect(normalize).toHaveBeenCalledWith(["imaging"]);
  });

  it("adds the deterministic aggregate score only after validation", () => {
    const calculate = vi.fn(() => 7.6);
    const result = finalizeOralExamResult({ rubricScores: { safety_and_prioritisation: 8 } }, calculate);
    expect(calculate).toHaveBeenCalledWith({ safety_and_prioritisation: 8 });
    expect(result).toMatchObject({ finished: true, score: 7.6, maxScore: 10 });
  });
});
