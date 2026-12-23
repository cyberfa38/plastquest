import { describe, expect, it, vi } from "vitest";
import { handleAccountAvatarRoute } from "../worker/routes/account-avatar";

const json = (body: unknown, status = 200) => Response.json(body, { status });
const url = () => new URL("https://app.test/api/account/avatar");
const user = { id: "u1", name: "Fallback Name" };
const validAvatar = {
  presentation: "masculine", characterId: 12, hairStyle: "short", hairColor: "#30231F",
  expression: "smile", beard: "stubble", accessory: "mask", outfit: "anything",
  skinTone: "#E8B995", clothingColor: "#2878B8"
};
const request = (method: "GET" | "POST" = "GET", body?: unknown) => new Request(url(), {
  method,
  ...(method === "POST" ? { headers: { "content-type": "application/json" }, body: typeof body === "string" ? body : JSON.stringify(body) } : {})
});

describe("account avatar route", () => {
  it("ignores unrelated paths and unsupported methods", async () => {
    const auth = vi.fn(), ensure = vi.fn(), prepare = vi.fn(), read = vi.fn();
    const env = { DB: { prepare } };
    const other = new URL("https://app.test/api/account/display-name");
    expect(await handleAccountAvatarRoute(new Request(other), env, other, json, auth, ensure, read)).toBeNull();
    expect(await handleAccountAvatarRoute(new Request(url(), { method: "PUT" }), env, url(), json, auth, ensure, read)).toBeNull();
    expect(auth).not.toHaveBeenCalled();
    expect(prepare).not.toHaveBeenCalled();
  });

  it("preserves authentication denial without profile or database work", async () => {
    const denied = Response.json({ error: "unauthorized" }, { status: 401 });
    const auth = vi.fn().mockResolvedValue({ ok: false, response: denied });
    const ensure = vi.fn(), prepare = vi.fn(), read = vi.fn();
    const response = await handleAccountAvatarRoute(request(), { DB: { prepare } }, url(), json, auth, ensure, read);
    expect(response).toBe(denied);
    expect(ensure).not.toHaveBeenCalled();
    expect(prepare).not.toHaveBeenCalled();
  });

  it("preserves database-not-configured response after authentication", async () => {
    const auth = vi.fn().mockResolvedValue({ ok: true, user });
    const ensure = vi.fn(), read = vi.fn();
    const response = await handleAccountAvatarRoute(request(), {}, url(), json, auth, ensure, read);
    expect(response?.status).toBe(503);
    expect(await response?.json()).toEqual({ error: "database_not_configured" });
    expect(ensure).not.toHaveBeenCalled();
  });

  it("preserves GET profile initialization, query and avatar parsing", async () => {
    const avatar = { presentation: "feminine", characterId: 7 };
    const first = vi.fn().mockResolvedValue({ avatar_json: JSON.stringify(avatar) });
    const bind = vi.fn().mockReturnValue({ first });
    const prepare = vi.fn().mockReturnValue({ bind });
    const auth = vi.fn().mockResolvedValue({ ok: true, user });
    const ensure = vi.fn().mockResolvedValue(undefined);
    const read = vi.fn(raw => JSON.parse(raw || "{}"));
    const response = await handleAccountAvatarRoute(request(), { DB: { prepare } }, url(), json, auth, ensure, read);
    expect(ensure).toHaveBeenCalledOnce();
    expect(ensure).toHaveBeenCalledWith({ DB: { prepare } }, user);
    expect(prepare).toHaveBeenCalledWith("SELECT avatar_json FROM member_profiles WHERE user_id=?");
    expect(bind).toHaveBeenCalledWith("u1");
    expect(read).toHaveBeenCalledWith(JSON.stringify(avatar));
    expect(await response?.json()).toEqual({ avatar });
  });

  it("returns null avatar when no saved configuration exists", async () => {
    const first = vi.fn().mockResolvedValue(null);
    const prepare = vi.fn().mockReturnValue({ bind: vi.fn().mockReturnValue({ first }) });
    const auth = vi.fn().mockResolvedValue({ ok: true, user });
    const response = await handleAccountAvatarRoute(request(), { DB: { prepare } }, url(), json, auth, vi.fn(), () => null);
    expect(await response?.json()).toEqual({ avatar: null });
  });

  it("preserves malformed JSON and invalid avatar responses without writes", async () => {
    const auth = vi.fn().mockResolvedValue({ ok: true, user });
    const ensure = vi.fn().mockResolvedValue(undefined);
    const prepare = vi.fn();
    const malformed = await handleAccountAvatarRoute(request("POST", "{"), { DB: { prepare } }, url(), json, auth, ensure, () => null);
    expect(malformed?.status).toBe(400);
    expect(await malformed?.json()).toEqual({ error: "invalid_request" });
    const invalid = await handleAccountAvatarRoute(request("POST", { avatar: { ...validAvatar, characterId: 0 } }), { DB: { prepare } }, url(), json, auth, ensure, () => null);
    expect(invalid?.status).toBe(400);
    expect(await invalid?.json()).toEqual({ error: "invalid_avatar" });
    expect(prepare).not.toHaveBeenCalled();
  });

  it("preserves avatar validation, forced scrubs outfit and the single D1 update", async () => {
    const run = vi.fn().mockResolvedValue({});
    const bind = vi.fn().mockReturnValue({ run });
    const prepare = vi.fn().mockReturnValue({ bind });
    const auth = vi.fn().mockResolvedValue({ ok: true, user });
    const ensure = vi.fn().mockResolvedValue(undefined);
    const response = await handleAccountAvatarRoute(request("POST", { avatar: validAvatar }), { DB: { prepare } }, url(), json, auth, ensure, () => null);
    const expected = { ...validAvatar, characterId: 12, outfit: "scrubs" };
    expect(prepare).toHaveBeenCalledWith("UPDATE member_profiles SET avatar_json=?,updated_at=CURRENT_TIMESTAMP WHERE user_id=?");
    expect(bind).toHaveBeenCalledWith(JSON.stringify(expected), "u1");
    expect(run).toHaveBeenCalledOnce();
    expect(await response?.json()).toEqual({ avatar: expected, saved: true });
  });
});
