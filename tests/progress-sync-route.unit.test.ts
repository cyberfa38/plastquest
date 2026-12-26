import { describe, expect, it, vi } from "vitest";
import { handleProgressSyncRoute, type ProgressSyncPayload } from "../worker/routes/progress-sync";

const url = new URL("https://app.test/api/progress/sync");
const payload = (extra: Partial<ProgressSyncPayload> = {}): ProgressSyncPayload => ({
  schemaVersion: 1, snapshotId: "snapshot-new", updatedAt: "2026-12-26T10:00:00.000Z",
  progress: { lessons: { completed: ["one"] } }, ...extra,
});
const validProgress = (value: unknown): value is ProgressSyncPayload => {
  if (!value || typeof value !== "object") return false;
  const p = value as Partial<ProgressSyncPayload>;
  return p.schemaVersion === 1 && typeof p.snapshotId === "string" && p.snapshotId.length >= 8 &&
    p.snapshotId.length <= 128 && typeof p.updatedAt === "string" && !Number.isNaN(Date.parse(p.updatedAt)) &&
    (!Object.prototype.hasOwnProperty.call(p, "baseSnapshotId") || p.baseSnapshotId === null ||
      (typeof p.baseSnapshotId === "string" && p.baseSnapshotId.length >= 8 && p.baseSnapshotId.length <= 128)) &&
    !!p.progress && typeof p.progress === "object" && !Array.isArray(p.progress);
};
function setup(options: { current?: { id: string; payload_json: string } | null; exists?: unknown; changes?: number; max?: number } = {}) {
  const calls: Array<{ sql: string; values: unknown[] }> = [];
  const results: unknown[] = [options.current ?? null, options.exists ?? null];
  let resultIndex = 0;
  const prepare = vi.fn((sql: string) => {
    let values: unknown[] = [];
    return {
      bind: vi.fn((...args: unknown[]) => { values = args; return {
        first: vi.fn(async () => results[resultIndex++]),
        run: vi.fn(async () => ({ meta: { changes: options.changes ?? 1 } })),
      }; }),
      _record: () => calls.push({ sql, values }),
    } as any;
  });
  const db = { prepare: vi.fn((sql: string) => {
    const statement = prepare(sql);
    const originalBind = statement.bind;
    statement.bind = (...args: unknown[]) => {
      const bound = originalBind(...args);
      calls.push({ sql, values: args });
      return bound;
    };
    return statement;
  }) };
  const user = { id: "user-1" };
  const response = Response.json({ error: "unauthorized" }, { status: 401 });
  const dependencies = {
    requireSession: vi.fn().mockResolvedValue({ ok: true as const, user }),
    ensureProfile: vi.fn().mockResolvedValue(undefined),
    json: vi.fn((body: unknown, status = 200) => Response.json(body, { status })),
    maxProgressBytes: options.max ?? 200_000,
    validProgress,
  };
  return { db, calls, dependencies, response, user };
}
async function send(body: unknown, setupOptions: Parameters<typeof setup>[0] = {}, init: RequestInit = {}) {
  const state = setup(setupOptions);
  const request = new Request(url, { method: "POST", headers: { "content-type": "application/json" }, body: typeof body === "string" ? body : JSON.stringify(body), ...init });
  const result = await handleProgressSyncRoute(request, { DB: state.db as any }, url, state.dependencies);
  return { ...state, result, responseBody: await result?.clone().json() };
}

describe("progress sync route", () => {
  it("does not claim unrelated paths or methods", async () => {
    const s = setup();
    expect(await handleProgressSyncRoute(new Request("https://app.test/api/progress"), {}, new URL("https://app.test/api/progress"), s.dependencies)).toBeNull();
    expect(await handleProgressSyncRoute(new Request(url), {}, url, s.dependencies)).toBeNull();
    expect(s.dependencies.requireSession).not.toHaveBeenCalled();
  });
  it("preserves authentication failures", async () => {
    const s = setup();
    s.dependencies.requireSession.mockResolvedValue({ ok: false, response: s.response });
    const result = await handleProgressSyncRoute(new Request(url, { method: "POST", body: "{}" }), {}, url, s.dependencies);
    expect(result).toBe(s.response);
    expect(s.dependencies.ensureProfile).not.toHaveBeenCalled();
  });
  it("rejects oversized content-length before reading JSON", async () => {
    const s = setup({ max: 10 });
    const request = new Request(url, { method: "POST", headers: { "content-length": "11" }, body: "{}" });
    const result = await handleProgressSyncRoute(request, {}, url, s.dependencies);
    expect(result?.status).toBe(413);
    expect(await result?.json()).toEqual({ error: "payload_too_large" });
  });
  it("rejects malformed JSON", async () => {
    const s = setup();
    const result = await handleProgressSyncRoute(new Request(url, { method: "POST", body: "{" }), {}, url, s.dependencies);
    expect(await result?.json()).toEqual({ error: "invalid_json" });
  });
  it("rejects a JSON payload exceeding the limit", async () => {
    const s = setup({ max: 20 });
    const result = await handleProgressSyncRoute(new Request(url, { method: "POST", body: JSON.stringify({ large: "x".repeat(50) }) }), {}, url, s.dependencies);
    expect(result?.status).toBe(413);
  });
  it("rejects invalid progress payloads", async () => {
    const { result, responseBody, calls } = await send({ schemaVersion: 2 });
    expect(result?.status).toBe(400);
    expect(responseBody).toEqual({ error: "invalid_progress_payload" });
    expect(calls).toHaveLength(0);
  });
  it("returns the latest snapshot ID on a compare-and-swap conflict", async () => {
    const { result, responseBody, calls } = await send(payload({ baseSnapshotId: "snapshot-old" }), { current: { id: "snapshot-current", payload_json: "{}" } });
    expect(result?.status).toBe(409);
    expect(responseBody).toEqual({ error: "sync_conflict", latestSnapshotId: "snapshot-current" });
    expect(calls).toHaveLength(1);
  });
  it("inserts a missing snapshot and creates state when CAS has no current snapshot", async () => {
    const { responseBody, calls } = await send(payload({ baseSnapshotId: null }), { current: null, exists: null });
    expect(responseBody).toEqual({ synced: true, snapshotId: "snapshot-new", duplicate: false, updatedAt: "2026-12-26T10:00:00.000Z" });
    expect(calls.map(c => c.sql)).toHaveLength(4);
    expect(calls[2].sql).toContain("INSERT INTO progress_sync_snapshots");
    expect(calls[3].sql).toContain("INSERT INTO progress_sync_state");
  });
  it("updates state with CAS when a current snapshot exists", async () => {
    const { responseBody, calls } = await send(payload({ baseSnapshotId: "snapshot-current" }), { current: { id: "snapshot-current", payload_json: "{}" }, exists: { id: "snapshot-new" } });
    expect(responseBody).toMatchObject({ synced: true, duplicate: true });
    expect(calls).toHaveLength(3);
    expect(calls[2].sql).toContain("UPDATE progress_sync_state");
  });
  it("returns conflict when the CAS promotion affects no rows", async () => {
    const { result, responseBody } = await send(payload({ baseSnapshotId: null }), { current: null, changes: 0 });
    expect(result?.status).toBe(409);
    expect(responseBody).toEqual({ error: "sync_conflict" });
  });
  it("promotes legacy snapshots when their timestamp is newer or equal", async () => {
    const { calls } = await send(payload(), { current: { id: "snapshot-current", payload_json: JSON.stringify(payload({ snapshotId: "snapshot-current", updatedAt: "2026-12-25T10:00:00.000Z" })) } });
    expect(calls).toHaveLength(4);
    expect(calls[3].sql).toContain("ON CONFLICT(user_id) DO UPDATE");
  });
  it("does not promote an older legacy snapshot", async () => {
    const { calls } = await send(payload({ updatedAt: "2026-12-24T10:00:00.000Z" }), { current: { id: "snapshot-current", payload_json: JSON.stringify(payload({ snapshotId: "snapshot-current", updatedAt: "2026-12-25T10:00:00.000Z" })) } });
    expect(calls).toHaveLength(3);
  });
  it("promotes when the stored legacy payload is corrupt", async () => {
    const { calls } = await send(payload(), { current: { id: "snapshot-current", payload_json: "not-json" } });
    expect(calls).toHaveLength(4);
  });
});
