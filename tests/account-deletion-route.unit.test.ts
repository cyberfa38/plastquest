import { describe, expect, it, vi } from "vitest";
import { handleAccountDeletionRoute } from "../worker/routes/account-deletion";

const json = (body: unknown, status = 200) => Response.json(body, { status });
const url = new URL("https://app.test/api/account");
const user = { id: "member-1", email: " member@example.test " };

describe("account deletion route", () => {
  const makeDb = () => {
    const statement = { bind: vi.fn().mockReturnThis() };
    const prepare = vi.fn().mockReturnValue(statement);
    const batch = vi.fn().mockResolvedValue([]);
    return { DB: { prepare, batch }, prepare, batch, statement };
  };

  it("ignores unrelated paths and methods without authenticating", async () => {
    const requireSession = vi.fn();
    expect(await handleAccountDeletionRoute(new Request("https://app.test/api/me", { method: "DELETE" }), {}, new URL("https://app.test/api/me"), { requireSession, json })).toBeNull();
    expect(await handleAccountDeletionRoute(new Request(url, { method: "POST" }), {}, url, { requireSession, json })).toBeNull();
    expect(requireSession).not.toHaveBeenCalled();
  });

  it("preserves the authentication failure response", async () => {
    const denied = Response.json({ error: "unauthorized" }, { status: 401 });
    const requireSession = vi.fn().mockResolvedValue({ ok: false as const, response: denied });
    const response = await handleAccountDeletionRoute(new Request(url, { method: "DELETE" }), {}, url, { requireSession, json });
    expect(response).toBe(denied);
  });

  it("returns database_not_configured after authentication when D1 is absent", async () => {
    const requireSession = vi.fn().mockResolvedValue({ ok: true as const, user });
    const response = await handleAccountDeletionRoute(new Request(url, { method: "DELETE" }), {}, url, { requireSession, json });
    expect(response?.status).toBe(503);
    expect(await response?.json()).toEqual({ error: "database_not_configured" });
  });

  it("deletes associated records in one ordered batch and expires session cookies", async () => {
    const db = makeDb();
    const requireSession = vi.fn().mockResolvedValue({ ok: true as const, user });
    const request = new Request(url, {
      method: "DELETE",
      headers: { cookie: "session_token=abc; session_token.sig=xyz; other=value" },
    });
    const response = await handleAccountDeletionRoute(request, db.DB, url, { requireSession, json });

    expect(db.batch).toHaveBeenCalledOnce();
    const statements = db.batch.mock.calls[0][0];
    expect(statements).toHaveLength(37);
    expect(db.prepare.mock.calls[0][0]).toContain("DELETE FROM friend_challenge_attempts");
    expect(db.prepare.mock.calls[db.prepare.mock.calls.length - 1]?.[0]).toBe("DELETE FROM user WHERE id=?");
    expect(db.statement.bind).toHaveBeenNthCalledWith(1, "member-1", "member-1", "member-1");
    expect(db.statement.bind).toHaveBeenNthCalledWith(35, "member@example.test", "member@example.test", "member@example.test", "member@example.test", "member@example.test");
    expect(await response?.json()).toEqual({ deleted: true });
    expect(response?.headers.get("set-cookie")).toContain("session_token=;");
    expect(response?.headers.get("set-cookie")).toContain("session_token.sig=;");
    expect(response?.headers.get("set-cookie")).not.toContain("other=");
  });

  it("returns account_deletion_failed when the D1 batch fails", async () => {
    const db = makeDb();
    db.batch.mockRejectedValue(new Error("database failure"));
    const requireSession = vi.fn().mockResolvedValue({ ok: true as const, user });
    const log = vi.spyOn(console, "error").mockImplementation(() => undefined);
    const response = await handleAccountDeletionRoute(new Request(url, { method: "DELETE" }), db.DB, url, { requireSession, json });
    expect(response?.status).toBe(500);
    expect(await response?.json()).toEqual({ error: "account_deletion_failed" });
    expect(log).toHaveBeenCalledOnce();
    log.mockRestore();
  });
});
