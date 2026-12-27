export type OralExamStage = "start" | "continue" | "recover";
export type OralExamHistoryTurn = { question: string; answer: string };

export type OralExamRequest = {
  topic: string;
  examProfile: "ABPS" | "EBOPRAS";
  boardStyle: string;
  stage: OralExamStage;
  sessionId: string;
  idempotencyKey: string | null;
  history: OralExamHistoryTurn[];
  historyError: boolean;
};

/** Normalizes client-controlled Oral Exam fields without performing I/O. */
export function normalizeOralExamRequest(body: any, idempotencyHeader: string | null): OralExamRequest {
  const topic = typeof body.topic === "string" ? body.topic.trim().slice(0, 160) : "Plastic surgery";
  const examProfile = body.examProfile === "ABPS" ? "ABPS" : "EBOPRAS";
  const boardStyle = examProfile === "ABPS"
    ? "You are an American Board of Plastic Surgery (ABPS) oral examiner. Use a US board-style oral examination: emphasize patient safety, operative judgement, perioperative decision-making, informed consent, risk management, and clear defensible reasoning. Use terminology and practice framing appropriate to US plastic surgery training."
    : "You are an EBOPRAS oral examiner. Use a European Board/UEMS-oriented oral examination style: emphasize structured clinical assessment, broad plastic surgery knowledge, reconstructive principles, evidence-based alternatives, and clear concise viva communication.";
  const stage: OralExamStage = body.stage === "start" ? "start" : body.stage === "recover" ? "recover" : "continue";
  const sessionId = typeof body.sessionId === "string" ? body.sessionId : "";
  const idempotencyKey = typeof body.idempotency_key === "string" ? body.idempotency_key : idempotencyHeader;
  const history: OralExamHistoryTurn[] = Array.isArray(body.history)
    ? body.history.slice(-5).map((turn: any) => ({
      question: String(turn.question || "").slice(0, 1200),
      answer: String(turn.answer || "").slice(0, 3000),
    }))
    : [];
  const historyError = stage === "continue" && (!history.length || history.some(turn => !turn.question || turn.answer.length < 15));

  return { topic, examProfile, boardStyle, stage, sessionId, idempotencyKey, history, historyError };
}
