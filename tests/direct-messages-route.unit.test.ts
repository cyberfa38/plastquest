import { describe, expect, it, vi } from "vitest";
import { handleDirectMessagesRoute } from "../worker/routes/direct-messages";

function setup(options: { first?: unknown[]; all?: unknown[] } = {}) {
  const firstQueue = [...(options.first || [])];
  const allQueue = [...(options.all || [])];
  const first = vi.fn(async () => firstQueue.shift() ?? null);
  const all = vi.fn(async () => ({ results: allQueue.shift() as any[] || [] }));
  const run = vi.fn().mockResolvedValue({});
  const statement = { bind: vi.fn(() => statement), first, all, run };
  const prepare = vi.fn(() => statement);
  const json = vi.fn((body: unknown, status = 200) => Response.json(body, { status }));
  const readAvatarConfig = vi.fn((raw: string | null | undefined) => raw ? JSON.parse(raw) : null);
  return { env: { DB: { prepare } }, prepare, first, all, run, json, readAvatarConfig, dependencies: { json, readAvatarConfig } };
}

describe("direct messages routes", () => {
  it("does not claim unrelated paths", async () => {
    const deps = setup();
    const url = new URL("https://app.test/api/meta");
    expect(await handleDirectMessagesRoute(new Request(url), deps.env, url, { id: "u1" }, deps.dependencies)).toBeNull();
    expect(deps.prepare).not.toHaveBeenCalled();
  });

  it("lists conversations with the original single D1 read", async () => {
    const deps = setup({ all: [[{ id: "c1", otherUserId: "u2", unreadCount: 1 }]] });
    const url = new URL("https://app.test/api/messages/conversations");
    const response = await handleDirectMessagesRoute(new Request(url), deps.env, url, { id: "u1" }, deps.dependencies);
    expect(await response?.json()).toEqual({ conversations: [{ id: "c1", otherUserId: "u2", unreadCount: 1 }] });
    expect(deps.prepare).toHaveBeenCalledTimes(1);
    expect(deps.all).toHaveBeenCalledTimes(1);
  });

  it("requires an accepted, unblocked connection before starting a conversation", async () => {
    const deps = setup({ first: [null] });
    const url = new URL("https://app.test/api/messages/start");
    const response = await handleDirectMessagesRoute(
      new Request(url, { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify({ userId: "u2" }) }),
      deps.env, url, { id: "u1" }, deps.dependencies,
    );
    expect(response?.status).toBe(403);
    expect(await response?.json()).toEqual({ error: "connection_required", message: "Connect with this colleague before sending a message." });
    expect(deps.prepare).toHaveBeenCalledTimes(2);
  });

  it("marks messages read before returning the conversation and reverses newest-first rows", async () => {
    const deps = setup({
      first: [
        { id: "c1", user_low: "u1", user_high: "u2" },
        null,
        { display_name: "Colleague", avatar_json: '{"hair":"short"}' },
      ],
      all: [[{ id: "m2" }, { id: "m1" }]],
    });
    const url = new URL("https://app.test/api/messages/123e4567-e89b-12d3-a456-426614174000");
    const response = await handleDirectMessagesRoute(new Request(url), deps.env, url, { id: "u1" }, deps.dependencies);
    expect(await response?.json()).toEqual({
      conversation: { id: "123e4567-e89b-12d3-a456-426614174000", otherUserId: "u2", otherDisplayName: "Colleague", otherAvatar: { hair: "short" } },
      messages: [{ id: "m1" }, { id: "m2" }],
    });
    expect(deps.prepare).toHaveBeenCalledTimes(5);
    expect(deps.run).toHaveBeenCalledTimes(1);
    expect(deps.readAvatarConfig).toHaveBeenCalledWith('{"hair":"short"}');
  });

  it("rejects overlong or empty messages before the rate-limit read", async () => {
    const deps = setup({ first: [
      { id: "c1", user_low: "u1", user_high: "u2" },
      null,
      { accepted: 1 },
    ] });
    const url = new URL("https://app.test/api/messages/123e4567-e89b-12d3-a456-426614174000");
    const response = await handleDirectMessagesRoute(
      new Request(url, { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify({ body: " " }) }),
      deps.env, url, { id: "u1" }, deps.dependencies,
    );
    expect(response?.status).toBe(400);
    expect(await response?.json()).toMatchObject({ error: "invalid_message" });
    expect(deps.prepare).toHaveBeenCalledTimes(3);
  });
});
