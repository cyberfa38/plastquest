import { describe, expect, it, vi } from "vitest";
import { handleRoundsCommentsWriteRoute } from "../worker/routes/rounds-comments-write";

const json = (body: unknown, status = 200) => Response.json(body, { status });
const user = { id: "commenter-1" };
const isRoundsRecord = (value: unknown): value is Record<string, unknown> =>
  typeof value === "object" && value !== null && !Array.isArray(value);
const req = (path: string, method = "GET", body?: unknown) => new Request("https://app.test" + path, {
  method,
  headers: body === undefined ? undefined : { "content-type": "application/json" },
  body: body === undefined ? undefined : JSON.stringify(body),
});

function harness(firstValues: unknown[] = []) {
  const first = vi.fn();
  for (const value of firstValues) first.mockResolvedValueOnce(value);
  const statement: any = { bind: vi.fn(), first, all: vi.fn().mockResolvedValue({ results: [] }), run: vi.fn().mockResolvedValue({ meta: { changes: 1 } }) };
  statement.bind.mockReturnValue(statement);
  const prepare = vi.fn().mockReturnValue(statement);
  const auth = vi.fn().mockResolvedValue({ ok: true, user });
  const env: any = { DB: { prepare } };
  const profile = vi.fn().mockResolvedValue({ account_status: "active" });
  const run = (request: Request, url = new URL(request.url)) => handleRoundsCommentsWriteRoute(
    request, env, url, json, auth, isRoundsRecord, profile, () => [], () => [],
    "v1", () => "generated-id",
  );
  return { run, auth, prepare, first, profile, env };
}

describe("rounds comments write route", () => {
  it("ignores unrelated paths and methods", async () => {
    const h = harness();
    expect(await h.run(req("/api/rounds/members"))).toBeNull();
    expect(await h.run(req("/api/rounds/comments/c1", "GET"))).toBeNull();
    expect(h.auth).not.toHaveBeenCalled();
    expect(h.prepare).not.toHaveBeenCalled();
  });

  it("returns authentication denial before database access", async () => {
    const h = harness();
    const denied = Response.json({ error: "unauthorized" }, { status: 401 });
    h.auth.mockResolvedValue({ ok: false, response: denied });
    expect(await h.run(req("/api/rounds/posts/p1/comments"))).toBe(denied);
    expect(h.prepare).not.toHaveBeenCalled();
  });

  it("hides comments when the parent post is unavailable", async () => {
    const h = harness([null]);
    const response = await h.run(req("/api/rounds/posts/p1/comments"));
    expect(response?.status).toBe(404);
    expect(await response?.json()).toEqual({ error: "post_not_found" });
    expect(h.prepare).toHaveBeenCalledOnce();
  });

  it("requires privacy attestation before creating a comment", async () => {
    const h = harness([{ author_id: "post-author" }]);
    const response = await h.run(req("/api/rounds/posts/p1/comments", "POST", { body: "A de-identified comment" }));
    expect(response?.status).toBe(400);
    expect(await response?.json()).toEqual({ error: "privacy_attestation_required", version: "v1" });
    expect(h.profile).toHaveBeenCalledOnce();
    expect(h.prepare).toHaveBeenCalledOnce();
  });
});
