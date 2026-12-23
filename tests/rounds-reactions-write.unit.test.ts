import { describe, expect, it, vi } from "vitest";
import { handleRoundsReactionsWriteRoute } from "../worker/routes/rounds-reactions-write";

const json = (body: unknown, status = 200) => Response.json(body, { status });
const url = () => new URL("https://app.test/api/rounds/reactions");
const request = (body?: unknown, method = "POST") => new Request(url(), {
  method,
  headers: body === undefined || method === "GET" || method === "HEAD" ? undefined : { "content-type": "application/json" },
  body: body === undefined || method === "GET" || method === "HEAD" ? undefined : JSON.stringify(body),
});
const user = { id: "viewer-1" };
const isRoundsRecord = (value: unknown): value is Record<string, unknown> =>
  typeof value === "object" && value !== null && !Array.isArray(value);

describe("rounds reactions write route", () => {
  it("ignores unrelated paths and non-POST requests", async () => {
    const auth = vi.fn(), prepare = vi.fn();
    const env = { DB: { prepare } };
    expect(await handleRoundsReactionsWriteRoute(request({ targetId: "post-1", reactionType: "like" }), env, new URL("https://app.test/api/rounds/members"), json, auth, isRoundsRecord)).toBeNull();
    expect(await handleRoundsReactionsWriteRoute(request({ targetId: "post-1", reactionType: "like" }, "GET"), env, url(), json, auth, isRoundsRecord)).toBeNull();
    expect(auth).not.toHaveBeenCalled();
    expect(prepare).not.toHaveBeenCalled();
  });

  it("returns authentication denial without database work", async () => {
    const denied = Response.json({ error: "unauthorized" }, { status: 401 });
    const auth = vi.fn().mockResolvedValue({ ok: false, response: denied });
    const prepare = vi.fn();
    const response = await handleRoundsReactionsWriteRoute(request({ targetId: "post-1", reactionType: "like" }), { DB: { prepare } }, url(), json, auth, isRoundsRecord);
    expect(response).toBe(denied);
    expect(prepare).not.toHaveBeenCalled();
  });

  it("validates malformed JSON, non-record bodies, missing targets and unsupported reactions", async () => {
    const auth = vi.fn().mockResolvedValue({ ok: true, user });
    const prepare = vi.fn();
    const env = { DB: { prepare } };
    const run = (req: Request) => handleRoundsReactionsWriteRoute(req, env, url(), json, auth, isRoundsRecord);
    expect((await run(new Request(url(), { method: "POST", body: "{" })))?.status).toBe(400);
    expect((await run(request(null)))?.status).toBe(400);
    expect((await run(request({ reactionType: "like" })))?.status).toBe(400);
    expect((await run(request({ targetId: "post-1", reactionType: "love" })))?.status).toBe(400);
    expect(prepare).not.toHaveBeenCalled();
  });

  it("reacts to a visible post and notifies its author only for a changed reaction", async () => {
    const target = { author_id: "author-1", previousReaction: null };
    const first = vi.fn().mockResolvedValue(target);
    const run = vi.fn().mockResolvedValue({});
    const bind = vi.fn().mockReturnValue({ first, run });
    const prepare = vi.fn().mockReturnValue({ bind });
    const auth = vi.fn().mockResolvedValue({ ok: true, user });
    const response = await handleRoundsReactionsWriteRoute(request({ targetType: "post", targetId: "post-1", reactionType: "insightful" }), { DB: { prepare } }, url(), json, auth, isRoundsRecord);
    expect(prepare).toHaveBeenCalledTimes(3);
    expect(prepare.mock.calls[0][0]).toContain("FROM social_posts p JOIN social_profiles sp");
    expect(bind).toHaveBeenNthCalledWith(1, "viewer-1", "post-1", "viewer-1", "viewer-1");
    expect(prepare.mock.calls[1][0]).toContain("INSERT INTO post_reactions");
    expect(bind).toHaveBeenNthCalledWith(2, "post-1", "viewer-1", "insightful");
    expect(prepare.mock.calls[2][0]).toContain("INSERT INTO notifications");
    expect(prepare.mock.calls[2][0]).toContain("post_id");
    expect(bind).toHaveBeenNthCalledWith(3, "author-1", "viewer-1", "post-1");
    expect(await response?.json()).toEqual({ updated: true });
  });

  it("does not notify when the same post reaction is selected again or the viewer reacts to their own post", async () => {
    const first = vi.fn().mockResolvedValue({ author_id: "author-1", previousReaction: "like" });
    const run = vi.fn().mockResolvedValue({});
    const bind = vi.fn().mockReturnValue({ first, run });
    const prepare = vi.fn().mockReturnValue({ bind });
    const auth = vi.fn().mockResolvedValue({ ok: true, user });
    await handleRoundsReactionsWriteRoute(request({ targetId: "post-1", reactionType: "like" }), { DB: { prepare } }, url(), json, auth, isRoundsRecord);
    expect(prepare).toHaveBeenCalledTimes(2);

    first.mockResolvedValue({ author_id: "viewer-1", previousReaction: null });
    prepare.mockClear();
    await handleRoundsReactionsWriteRoute(request({ targetId: "post-1", reactionType: "like" }), { DB: { prepare } }, url(), json, auth, isRoundsRecord);
    expect(prepare).toHaveBeenCalledTimes(2);
  });

  it("reacts to a comment using the original comment query, mutation and notification", async () => {
    const first = vi.fn().mockResolvedValue({ author_id: "comment-author", previousReaction: null });
    const run = vi.fn().mockResolvedValue({});
    const bind = vi.fn().mockReturnValue({ first, run });
    const prepare = vi.fn().mockReturnValue({ bind });
    const auth = vi.fn().mockResolvedValue({ ok: true, user });
    const response = await handleRoundsReactionsWriteRoute(request({ targetType: "comment", targetId: "comment-1", reactionType: "clinical_pearl" }), { DB: { prepare } }, url(), json, auth, isRoundsRecord);
    expect(prepare).toHaveBeenCalledTimes(3);
    expect(prepare.mock.calls[0][0]).toContain("FROM post_comments c JOIN social_profiles sp");
    expect(prepare.mock.calls[1][0]).toContain("INSERT INTO comment_reactions");
    expect(prepare.mock.calls[2][0]).toContain("comment_id");
    expect(bind).toHaveBeenNthCalledWith(1, "viewer-1", "comment-1", "viewer-1", "viewer-1");
    expect(await response?.json()).toEqual({ updated: true });
  });

  it("returns the matching not-found response and performs no mutation for invisible targets", async () => {
    const first = vi.fn().mockResolvedValue(null);
    const bind = vi.fn().mockReturnValue({ first });
    const prepare = vi.fn().mockReturnValue({ bind });
    const auth = vi.fn().mockResolvedValue({ ok: true, user });
    const postResponse = await handleRoundsReactionsWriteRoute(request({ targetId: "missing-post", reactionType: "like" }), { DB: { prepare } }, url(), json, auth, isRoundsRecord);
    expect(postResponse?.status).toBe(404);
    expect(await postResponse?.json()).toEqual({ error: "post_not_found" });
    prepare.mockClear();
    const commentResponse = await handleRoundsReactionsWriteRoute(request({ targetType: "comment", targetId: "missing-comment", reactionType: "like" }), { DB: { prepare } }, url(), json, auth, isRoundsRecord);
    expect(commentResponse?.status).toBe(404);
    expect(await commentResponse?.json()).toEqual({ error: "comment_not_found" });
    expect(prepare).toHaveBeenCalledTimes(1);
  });
});
