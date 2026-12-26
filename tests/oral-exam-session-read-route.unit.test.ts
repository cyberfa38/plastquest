import { describe, expect, it, vi } from "vitest";
import { handleOralExamSessionReadRoute } from "../worker/routes/oral-exam-session-read";

const url = new URL("https://app.test/api/ai/oral-exam/session?id=session-123");
const row = (overrides: Record<string, unknown> = {}) => ({
  id: "session-123", topic: "Hand trauma", exam_profile: "EBOPRAS", status: "active",
  turns_json: '[{"question":"Q1","answer":"A1"}]', current_question: "Next question",
  feedback: "Good", pending_question: "", pending_answer: "", result_json: null,
  started_at: "2026-12-25 08:00:00", updated_at: "2026-12-26 08:00:00", completed_at: null,
  ...overrides,
});
function setup(dbRow: unknown = row(), legacy: unknown = null) {
  const first = vi.fn().mockResolvedValueOnce(dbRow).mockResolvedValueOnce(legacy);
  const bind = vi.fn().mockReturnValue({ first });
  const prepare = vi.fn().mockReturnValue({ bind });
  const dependencies = {
    requireSession: vi.fn().mockResolvedValue({ ok: true as const, user: { id: "user-1" } }),
    json: vi.fn((body: unknown, status = 200) => Response.json(body, { status })),
  };
  return { db: { prepare }, dependencies, first, bind, prepare };
}
describe("oral exam session read route", () => {
  it("does not claim unrelated paths or methods", async () => {
    const s = setup();
    expect(await handleOralExamSessionReadRoute(new Request("https://app.test/api/meta"), {}, new URL("https://app.test/api/meta"), s.dependencies)).toBeNull();
    expect(await handleOralExamSessionReadRoute(new Request(url, { method: "POST" }), {}, url, s.dependencies)).toBeNull();
    expect(s.dependencies.requireSession).not.toHaveBeenCalled();
  });
  it("preserves authentication failure", async () => {
    const s = setup();
    const response = Response.json({ error: "unauthorized" }, { status: 401 });
    s.dependencies.requireSession.mockResolvedValue({ ok: false, response });
    expect(await handleOralExamSessionReadRoute(new Request(url), { DB: s.db }, url, s.dependencies)).toBe(response);
  });
  it("returns database-not-configured when D1 is absent", async () => {
    const s = setup();
    const result = await handleOralExamSessionReadRoute(new Request(url), {}, url, s.dependencies);
    expect(result?.status).toBe(503);
  });
  it("validates the session ID before querying D1", async () => {
    const s = setup();
    const invalidUrl = new URL("https://app.test/api/ai/oral-exam/session?id=");
    const result = await handleOralExamSessionReadRoute(new Request(invalidUrl), { DB: s.db }, invalidUrl, s.dependencies);
    expect(result?.status).toBe(400);
    expect(s.prepare).not.toHaveBeenCalled();
  });
  it("returns 404 when the session does not belong to the member or does not exist", async () => {
    const s = setup(null);
    const result = await handleOralExamSessionReadRoute(new Request(url), { DB: s.db }, url, s.dependencies);
    expect(result?.status).toBe(404);
    expect(await result?.json()).toEqual({ error: "oral_exam_session_not_found" });
  });
  it("returns the saved session using the established response field mapping", async () => {
    const s = setup(row());
    const result = await handleOralExamSessionReadRoute(new Request(url), { DB: s.db }, url, s.dependencies);
    expect(s.prepare).toHaveBeenCalledWith("SELECT id,topic,exam_profile,status,turns_json,current_question,feedback,pending_question,pending_answer,result_json,started_at,updated_at,completed_at FROM ai_oral_exam_sessions WHERE id=? AND user_id=?");
    expect(s.bind).toHaveBeenCalledWith("session-123", "user-1");
    expect(await result?.json()).toEqual({ session: {
      id: "session-123", topic: "Hand trauma", examProfile: "EBOPRAS", status: "active",
      turns: [{ question: "Q1", answer: "A1" }], currentQuestion: "Next question",
      feedback: "Good", pendingQuestion: "", pendingAnswer: "", result: null,
      startedAt: "2026-12-25 08:00:00", updatedAt: "2026-12-26 08:00:00", completedAt: null,
    } });
    expect(s.prepare).toHaveBeenCalledTimes(1);
  });
  it("keeps safe defaults when stored JSON is malformed", async () => {
    const s = setup(row({ turns_json: "bad-json", result_json: "bad-json" }));
    const result = await handleOralExamSessionReadRoute(new Request(url), { DB: s.db }, url, s.dependencies);
    expect(await result?.json()).toMatchObject({ session: { turns: [], result: null } });
  });
  it("recovers a legacy completed report and normalizes its fields", async () => {
    const turns = Array.from({ length: 5 }, (_, i) => ({ question: "Q" + i, answer: "A" + i }));
    const legacyResult = { overall: "Passed", missingPoints: ["ultrasound"], improvedAnswer: "Ideal answer" };
    const s = setup(row({ status: "completed", turns_json: JSON.stringify(turns) }), { evaluation_json: JSON.stringify(legacyResult) });
    const result = await handleOralExamSessionReadRoute(new Request(url), { DB: s.db }, url, s.dependencies);
    const body = await result?.json() as any;
    expect(body.session.result).toEqual({ ...legacyResult, finished: true, summary: "Passed", criticalOmissions: ["ultrasound"], idealOralAnswer: "Ideal answer" });
    expect(s.prepare).toHaveBeenCalledTimes(2);
    expect(s.bind.mock.calls[1]).toEqual(["user-1", "Live Oral Exam: Hand trauma", "Interactive five-question oral exam",
      turns.map(t => "Examiner: " + t.question + "\nCandidate: " + t.answer).join("\n\n"),
      turns.map(t => "Examiner: " + t.question + "Candidate: " + t.answer).join("")]);
  });
  it("does not run legacy recovery when a completed session already has a result", async () => {
    const s = setup(row({ status: "completed", result_json: JSON.stringify({ score: 8 }) }));
    const result = await handleOralExamSessionReadRoute(new Request(url), { DB: s.db }, url, s.dependencies);
    expect(await result?.json()).toMatchObject({ session: { result: { score: 8 } } });
    expect(s.prepare).toHaveBeenCalledTimes(1);
  });
});
