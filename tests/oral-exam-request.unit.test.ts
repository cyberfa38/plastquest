import { describe, expect, it } from "vitest";
import { normalizeOralExamRequest } from "../worker/oral-exam-request";

describe("oral exam request normalization", () => {
  it("applies the existing defaults and EBOPRAS board style", () => {
    const request = normalizeOralExamRequest({}, null);
    expect(request).toMatchObject({
      topic: "Plastic surgery",
      examProfile: "EBOPRAS",
      stage: "continue",
      sessionId: "",
      idempotencyKey: null,
      history: [],
      historyError: true,
    });
    expect(request.boardStyle).toContain("European Board/UEMS-oriented");
  });

  it("normalizes ABPS, stage, topic, session and idempotency header", () => {
    const request = normalizeOralExamRequest({
      topic: "  Hand trauma  ",
      examProfile: "ABPS",
      stage: "recover",
      sessionId: "session-1",
      history: [],
    }, "header-key");
    expect(request).toMatchObject({
      topic: "Hand trauma",
      examProfile: "ABPS",
      stage: "recover",
      sessionId: "session-1",
      idempotencyKey: "header-key",
      historyError: false,
    });
    expect(request.boardStyle).toContain("American Board of Plastic Surgery");
  });

  it("prefers the body idempotency key and preserves transcript truncation rules", () => {
    const request = normalizeOralExamRequest({
      stage: "continue",
      idempotency_key: "body-key",
      history: [
        { question: "old", answer: "Candidate answer one" },
        { question: "Q".repeat(1300), answer: "A".repeat(3100) },
      ],
    }, "header-key");
    expect(request.idempotencyKey).toBe("body-key");
    expect(request.history).toHaveLength(2);
    expect(request.history[0]).toEqual({ question: "old", answer: "Candidate answer one" });
    expect(request.history[1].question).toHaveLength(1200);
    expect(request.history[1].answer).toHaveLength(3000);
    expect(request.historyError).toBe(false);
  });

  it("marks incomplete continuation history but does not reject recover history here", () => {
    expect(normalizeOralExamRequest({ stage: "continue", history: [{ question: "", answer: "short" }] }, null).historyError).toBe(true);
    expect(normalizeOralExamRequest({ stage: "recover", history: [] }, null).historyError).toBe(false);
  });

  it("keeps only the latest five turns", () => {
    const history = Array.from({ length: 7 }, (_, index) => ({ question: `Q${index}`, answer: "A".repeat(20) }));
    expect(normalizeOralExamRequest({ stage: "continue", history }, null).history.map(turn => turn.question))
      .toEqual(["Q2", "Q3", "Q4", "Q5", "Q6"]);
  });
});
