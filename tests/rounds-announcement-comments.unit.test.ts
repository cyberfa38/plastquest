import { describe, expect, it, vi } from "vitest";
import { handleRoundsAnnouncementCommentsRoute } from "../worker/routes/rounds-announcement-comments";

const session = vi.fn(async () => ({ ok: true, user: { id: "user-1" } }));
const isRecord = (value: unknown): value is Record<string, unknown> =>
  !!value && typeof value === "object" && !Array.isArray(value);
const noPatientWarnings = vi.fn(() => []);
const noContentWarnings = vi.fn(() => []);
const uuid = vi.fn(() => "comment-1");
const json = (body: unknown, status = 200) => Response.json(body, { status });

describe("PLAST Rounds announcement comments route", () => {
  it("does not claim unrelated paths or methods", async () => {
    const prepare = vi.fn();
    const env = { DB: { prepare } };
    const unrelatedUrl = new URL("https://app.test/api/rounds/announcements");
    const commentsUrl = new URL("https://app.test/api/rounds/announcements/a1/comments");
    expect(await handleRoundsAnnouncementCommentsRoute(new Request(unrelatedUrl), env, unrelatedUrl, json, session, isRecord, noPatientWarnings, noContentWarnings, uuid)).toBeNull();
    expect(await handleRoundsAnnouncementCommentsRoute(new Request(commentsUrl, { method: "PUT" }), env, commentsUrl, json, session, isRecord, noPatientWarnings, noContentWarnings, uuid)).toBeNull();
    expect(prepare).not.toHaveBeenCalled();
  });

  it("requires a session before reading the announcement", async () => {
    const response = Response.json({ error: "unauthorized" }, { status: 401 });
    const requireSession = vi.fn(async () => ({ ok: false, response }));
    const prepare = vi.fn();
    const url = new URL("https://app.test/api/rounds/announcements/a1/comments");
    const result = await handleRoundsAnnouncementCommentsRoute(new Request(url), { DB: { prepare } }, url, json, requireSession, isRecord, noPatientWarnings, noContentWarnings, uuid);
    expect(result).toBe(response);
    expect(prepare).not.toHaveBeenCalled();
  });

  it("returns comments using the existing query and binding", async () => {
    const comments = [{ id: "c1", body: "Hello", displayName: "Surgeon" }];
    const first = vi.fn().mockResolvedValue({ id: 1 });
    const all = vi.fn().mockResolvedValue({ results: comments });
    const prepare = vi.fn()
      .mockReturnValueOnce({ bind: vi.fn().mockReturnValue({ first }) })
      .mockReturnValueOnce({ bind: vi.fn().mockReturnValue({ all }) });
    const url = new URL("https://app.test/api/rounds/announcements/a1/comments");
    const result = await handleRoundsAnnouncementCommentsRoute(new Request(url), { DB: { prepare } }, url, json, session, isRecord, noPatientWarnings, noContentWarnings, uuid);
    expect(prepare.mock.calls.map(call => call[0])).toEqual([
      "SELECT 1 FROM rounds_announcements WHERE id=? AND deleted_at IS NULL",
      "SELECT c.id,c.body,c.created_at AS createdAt,COALESCE(NULLIF(mp.display_name,''),u.name,'Surgeon') AS displayName,mp.avatar_json AS avatarJson FROM rounds_announcement_comments c LEFT JOIN member_profiles mp ON mp.user_id=c.author_id LEFT JOIN user u ON u.id=c.author_id WHERE c.announcement_id=? AND c.deleted_at IS NULL ORDER BY c.created_at ASC LIMIT 100",
    ]);
    expect(prepare.mock.results[0].value.bind).toHaveBeenCalledWith("a1");
    expect(result?.status).toBe(200);
    expect(await result?.json()).toEqual({ comments });
  });

  it("creates a validated comment with the original insert and read-back queries", async () => {
    const insertedComment = { id: "comment-1", body: "Useful update", displayName: "Surgeon" };
    const firstExists = vi.fn().mockResolvedValue({ id: "a1" });
    const run = vi.fn().mockResolvedValue({ meta: { changes: 1 } });
    const firstComment = vi.fn().mockResolvedValue(insertedComment);
    const prepare = vi.fn()
      .mockReturnValueOnce({ bind: vi.fn().mockReturnValue({ first: firstExists }) })
      .mockReturnValueOnce({ bind: vi.fn().mockReturnValue({ run }) })
      .mockReturnValueOnce({ bind: vi.fn().mockReturnValue({ first: firstComment }) });
    const url = new URL("https://app.test/api/rounds/announcements/a1/comments");
    const request = new Request(url, { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify({ body: "  Useful update  " }) });
    const result = await handleRoundsAnnouncementCommentsRoute(request, { DB: { prepare } }, url, json, session, isRecord, noPatientWarnings, noContentWarnings, uuid);
    expect(prepare.mock.calls.map(call => call[0])).toEqual([
      "SELECT 1 FROM rounds_announcements WHERE id=? AND deleted_at IS NULL",
      "INSERT INTO rounds_announcement_comments(id,announcement_id,author_id,body) VALUES(?,?,?,?)",
      "SELECT c.id,c.body,c.created_at AS createdAt,COALESCE(NULLIF(mp.display_name,''),u.name,'Surgeon') AS displayName,mp.avatar_json AS avatarJson FROM rounds_announcement_comments c LEFT JOIN member_profiles mp ON mp.user_id=c.author_id LEFT JOIN user u ON u.id=c.author_id WHERE c.id=?",
    ]);
    expect(prepare.mock.results[1].value.bind).toHaveBeenCalledWith("comment-1", "a1", "user-1", "Useful update");
    expect(result?.status).toBe(201);
    expect(await result?.json()).toEqual({ created: true, comment: insertedComment });
  });

  it("blocks patient identifiers and disallowed content before insertion", async () => {
    const first = vi.fn().mockResolvedValue({ id: "a1" });
    const prepare = vi.fn().mockReturnValue({ bind: vi.fn().mockReturnValue({ first }) });
    const url = new URL("https://app.test/api/rounds/announcements/a1/comments");
    const patientWarnings = vi.fn(() => ["possible_identifier"]);
    const request = new Request(url, { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify({ body: "Patient details" }) });
    const result = await handleRoundsAnnouncementCommentsRoute(request, { DB: { prepare } }, url, json, session, isRecord, patientWarnings, noContentWarnings, uuid);
    expect(result?.status).toBe(422);
    expect(await result?.json()).toEqual({ error: "possible_patient_identifiers" });
    expect(prepare).toHaveBeenCalledOnce();
  });
});
