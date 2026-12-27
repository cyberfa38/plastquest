type OralExamHistoryTurn = { question: string; answer: string };

type PrepareOralExamResultInput = {
  isFinal: boolean;
  staticReference: any;
  history: OralExamHistoryTurn[];
  normalizeWeakPointTags(value: unknown): string[];
};

/** Applies server-owned reference data and transcript metadata without changing scoring. */
export function prepareOralExamResult(result: any, input: PrepareOralExamResultInput): any {
  if (input.isFinal && input.staticReference) {
    // Server-reviewed reference material is authoritative. Only the explicitly
    // dynamic assessment fields may come from Gemini.
    const dynamicFields = {
      summary: result.summary,
      strengths: result.strengths,
      criticalOmissions: result.criticalOmissions,
      weakPointTags: result.weakPointTags,
      rubricScores: result.rubricScores,
      questionReviews: result.questionReviews,
    };
    result = { ...dynamicFields, ...input.staticReference };
  }
  if (input.isFinal) result.weakPointTags = input.normalizeWeakPointTags(result.weakPointTags);
  if (input.isFinal && Array.isArray(result.questionReviews)) {
    result.questionReviews = result.questionReviews.map((review: any, index: number) => ({
      ...review,
      question: input.history[index].question,
      candidateAnswer: input.history[index].answer,
    }));
  }
  return result;
}

/** Adds the deterministic server-side aggregate score after report validation. */
export function finalizeOralExamResult(
  result: any,
  calculateScore: (rubricScores: Record<string, number>) => number
): any {
  result.finished = true;
  // The server is the scoring authority: Gemini supplies the five clinical
  // domain scores, and the overall score is always their arithmetic mean.
  result.score = calculateScore(result.rubricScores);
  result.maxScore = 10;
  return result;
}
