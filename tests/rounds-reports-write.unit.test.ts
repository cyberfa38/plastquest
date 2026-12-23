import { describe, expect, it, vi } from "vitest";
import { handleRoundsReportsWriteRoute } from "../worker/routes/rounds-reports-write";

const json = (body: unknown, status = 200) => Response.json(body, { status });
const url = () => new URL("https://app.test/api/rounds/reports");
const request = (body?: unknown, method = "POST") => new Request(url(), {
  method,
  headers: body === undefined || method === "GET" || method === "HEAD" ? undefined : { "content-type": "application/json" },
  body: body === undefined || method === "GET" || method === "HEAD" ? undefined : JSON.stringify(body),
});
const user = { id: "reporter-1" };
const isRoundsRecord = (value: unknown): value is Record<string, unknown> =>
  typeof value === "object" && value !== null && !Array.isArray(value);
const noWarnings = () => [];
const reportId = () => "report-id-1";

function createHarness(firstValues: unknown[] = [{ count: 0 }, { id: "post-1", author_id: "author-1" }], batchResult: unknown = []) {
  const first = vi.fn();
  for (const value of firstValues) first.mockResolvedValueOnce(value);
  const statement: { bind: ReturnType<typeof vi.fn>; first: ReturnType<typeof vi.fn> } = {
    bind: vi.fn(),
    first,
  };
  statement.bind.mockReturnValue(statement);
  const prepare = vi.fn().mockReturnValue(statement);
  const batch = vi.fn().mockResolvedValue(batchResult);
  const auth = vi.fn().mockResolvedValue({ ok: true, user });
  const env = { DB: { prepare, batch } };
  const run = (req: Request, patientWarnings = noWarnings, contentWarnings = noWarnings) =>
    handleRoundsReportsWriteRoute(req, env, url(), json, auth, isRoundsRecord, patientWarnings, contentWarnings, reportId);
  return { run, auth, prepare, batch, first, env };
}

describe("rounds reports write route", () => {
  it("ignores unrelated paths and non-POST requests", async () => {
    const h = createHarness();
    expect(await handleRoundsReportsWriteRoute(
      request({ targetType: "post", targetId: "post-1" }), h.env,
      new URL("https://app.test/api/rounds/members"), json, h.auth, isRoundsRecord,
      noWarnings, noWarnings, reportId,
    )).toBeNull();
    expect(await h.run(request({ targetType: "post", targetId: "post-1" }, "GET"))).toBeNull();
    expect(h.auth).not.toHaveBeenCalled();
    expect(h.prepare).not.toHaveBeenCalled();
  });

  it("returns authentication denial without database work", async () => {
    const h = createHarness();
    const denied = Response.json({ error: "unauthorized" }, { status: 401 });
    h.auth.mockResolvedValue({ ok: false, response: denied });
    const response = await h.run(request({ targetType: "post", targetId: "post-1" }));
    expect(response).toBe(denied);
    expect(h.prepare).not.toHaveBeenCalled();
    expect(h.batch).not.toHaveBeenCalled();
  });

  it("validates JSON, target type, patient identifiers and disallowed content before database work", async () => {
    const h = createHarness();
    expect((await h.run(new Request(url(), { method: "POST", body: "{" })))?.status).toBe(400);
    expect((await h.run(request(null)))?.status).toBe(400);
    expect((await h.run(request({ targetType: "invalid", targetId: "x" })))?.status).toBe(400);
    const patientWarning = await h.run(request({ targetType: "post", targetId: "post-1", details: "identifier" }), () => ["possible_identifier"]);
    expect(patientWarning?.status).toBe(422);
    expect(await patientWarning?.json()).toMatchObject({ error: "possible_patient_identifiers" });
    const contentWarning = await h.run(request({ targetType: "post", targetId: "post-1", details: "blocked" }), noWarnings, () => ["blocked"]);
    expect(contentWarning?.status).toBe(422);
    expect(await contentWarning?.json()).toEqual({ error: "content_not_allowed" });
    expect(h.prepare).not.toHaveBeenCalled();
    expect(h.batch).not.toHaveBeenCalled();
  });

  it("enforces the existing 20 reports per 24-hour rate limit", async () => {
    const h = createHarness([{ count: 20 }]);
    const response = await h.run(request({ targetType: "post", targetId: "post-1" }));
    expect(response?.status).toBe(429);
    expect(await response?.json()).toEqual({ error: "report_rate_limit", limit: 20, windowHours: 24 });
    expect(h.prepare).toHaveBeenCalledOnce();
    expect(h.batch).not.toHaveBeenCalled();
  });

  it("reports a post and keeps the original insert-plus-moderation D1 batch", async () => {
    const h = createHarness([{ count: 0 }, { id: "post-1", author_id: "author-1" }]);
    const response = await h.run(request({
      targetType: "post", targetId: "post-1", reason: "patient_information", details: "  de-identified concern  ",
    }));
    expect(response?.status).toBe(200);
    expect(await response?.json()).toEqual({ submitted: true, id: "report-id-1" });
    expect(h.prepare.mock.calls.map(call => call[0])).toEqual([
      "SELECT COUNT(*) AS count FROM post_reports WHERE reporter_id=? AND created_at>=datetime('now','-1 day')",
      "SELECT id,author_id FROM social_posts WHERE id=?",
      "INSERT INTO post_reports(id,reporter_id,post_id,comment_id,reported_user_id,reason,details) VALUES(?,?,?,?,?,?,?)",
      "UPDATE social_posts SET moderation_status='hidden',updated_at=CURRENT_TIMESTAMP WHERE id=? AND (SELECT COUNT(DISTINCT reporter_id) FROM post_reports WHERE post_id=? AND created_at>=datetime('now','-1 day'))>=3",
    ]);
    expect(h.prepare.mock.calls[2][0]).toBeDefined();
    expect(h.batch).toHaveBeenCalledOnce();
    const statements = h.batch.mock.calls[0][0];
    expect(statements).toHaveLength(2);
    expect(statements[0].bind).toHaveBeenCalledWith("report-id-1", "reporter-1", "post-1", null, null, "patient_information", "de-identified concern");
    expect(statements[1].bind).toHaveBeenCalledWith("post-1", "post-1");
  });

  it("reports a comment with the original comment moderation statement", async () => {
    const h = createHarness([{ count: 0 }, { id: "comment-1" }]);
    const response = await h.run(request({ targetType: "comment", targetId: "comment-1", reason: "other" }));
    expect(response?.status).toBe(200);
    const statements = h.batch.mock.calls[0][0];
    expect(statements).toHaveLength(2);
    expect(statements[0].bind).toHaveBeenCalledWith("report-id-1", "reporter-1", null, "comment-1", null, "other", "");
    expect(h.prepare.mock.calls[2][0]).toContain("INSERT INTO post_reports");
    expect(h.prepare.mock.calls[3][0]).toContain("UPDATE post_comments SET moderation_status='hidden'");
  });

  it("rejects self-reports and unknown targets without writing", async () => {
    const self = createHarness([{ count: 0 }]);
    const selfResponse = await self.run(request({ targetType: "user", targetId: "reporter-1" }));
    expect(selfResponse?.status).toBe(400);
    expect(await selfResponse?.json()).toEqual({ error: "cannot_report_self" });
    expect(self.batch).not.toHaveBeenCalled();

    const missingPost = createHarness([{ count: 0 }, null]);
    const missingResponse = await missingPost.run(request({ targetType: "post", targetId: "missing" }));
    expect(missingResponse?.status).toBe(404);
    expect(await missingResponse?.json()).toEqual({ error: "report_target_not_found" });
    expect(missingPost.batch).not.toHaveBeenCalled();
  });

  it("maps unique constraint failures to duplicate_report and rethrows other errors", async () => {
    const duplicate = createHarness([{ count: 0 }, { id: "post-1", author_id: "author-1" }]);
    duplicate.batch.mockRejectedValue(new Error("UNIQUE constraint failed"));
    const duplicateResponse = await duplicate.run(request({ targetType: "post", targetId: "post-1" }));
    expect(duplicateResponse?.status).toBe(409);
    expect(await duplicateResponse?.json()).toEqual({ error: "duplicate_report" });

    const unexpected = createHarness([{ count: 0 }, { id: "post-1", author_id: "author-1" }]);
    unexpected.batch.mockRejectedValue(new Error("database unavailable"));
    await expect(unexpected.run(request({ targetType: "post", targetId: "post-1" }))).rejects.toThrow("database unavailable");
  });
});
