import { describe, expect, it, vi } from "vitest";
import { handleRoundsPostCreateRoute } from "../worker/routes/rounds-post-create";

const json = (body: unknown, status = 200) => Response.json(body, { status });
const user = { id: "author-1", email: "author@example.test" };
const isRecord = (value: unknown): value is Record<string, unknown> =>
  typeof value === "object" && value !== null && !Array.isArray(value);
const request = (body?: unknown) => new Request("https://app.test/api/rounds/posts", {
  method: "POST",
  headers: body === undefined ? undefined : { "content-type": "application/json" },
  body: body === undefined ? undefined : JSON.stringify(body),
});
const validBody = {
  privacyAttested: true,
  privacyAttestationVersion: "v1",
  postType: "case",
  title: "Complex hand reconstruction",
  clinicalSummary: "A sufficiently detailed de-identified clinical summary.",
  anatomicalRegion: "Hand",
};

function harness(options: { auth?: any; profile?: any; first?: any } = {}) {
  const first = vi.fn().mockResolvedValue(options.first ?? { count: 0 });
  const run = vi.fn().mockResolvedValue({ meta: { changes: 1 } });
  const statement: any = { bind: vi.fn(), first, run };
  statement.bind.mockReturnValue(statement);
  const prepare = vi.fn().mockReturnValue(statement);
  const batch = vi.fn().mockResolvedValue([]);
  const env: any = { DB: { prepare, batch }, TRANSLATION_METRICS_ADMIN_EMAILS: "" };
  const auth = vi.fn().mockResolvedValue(options.auth ?? { ok: true, user });
  const ensureProfile = vi.fn().mockResolvedValue(options.profile ?? { account_status: "active" });
  const patientWarnings = vi.fn().mockReturnValue([]);
  const contentWarnings = vi.fn().mockReturnValue([]);
  const runRoute = (body?: unknown) => handleRoundsPostCreateRoute(
    request(body), env, new URL("https://app.test/api/rounds/posts"), json, auth,
    isRecord, ensureProfile, patientWarnings, contentWarnings, "v1", () => "generated-id",
  );
  return { runRoute, env, auth, ensureProfile, patientWarnings, contentWarnings, prepare, batch };
}

describe("rounds post creation route", () => {
  it("ignores unrelated paths and methods", async () => {
    const h = harness();
    expect(await handleRoundsPostCreateRoute(
      new Request("https://app.test/api/rounds/posts", { method: "GET" }), h.env,
      new URL("https://app.test/api/rounds/posts"), json, h.auth, isRecord,
      h.ensureProfile, h.patientWarnings, h.contentWarnings, "v1", () => "id",
    )).toBeNull();
    expect(h.auth).not.toHaveBeenCalled();
  });

  it("returns authentication denial before profile or database access", async () => {
    const denied = Response.json({ error: "unauthorized" }, { status: 401 });
    const h = harness({ auth: { ok: false, response: denied } });
    expect(await h.runRoute(validBody)).toBe(denied);
    expect(h.ensureProfile).not.toHaveBeenCalled();
    expect(h.prepare).not.toHaveBeenCalled();
  });

  it("requires an active social profile", async () => {
    const h = harness({ profile: { account_status: "suspended" } });
    const response = await h.runRoute(validBody);
    expect(response?.status).toBe(403);
    expect(await response?.json()).toEqual({ error: "posting_restricted" });
    expect(h.prepare).not.toHaveBeenCalled();
  });

  it("requires the current privacy attestation", async () => {
    const h = harness();
    const response = await h.runRoute({ ...validBody, privacyAttested: false });
    expect(response?.status).toBe(400);
    expect(await response?.json()).toEqual({ error: "privacy_attestation_required", version: "v1" });
    expect(h.batch).not.toHaveBeenCalled();
  });

  it("rejects patient-identifying content before writing", async () => {
    const h = harness();
    h.patientWarnings.mockReturnValue(["possible_identifier"]);
    const response = await h.runRoute(validBody);
    expect(response?.status).toBe(422);
    expect(await response?.json()).toMatchObject({ error: "possible_patient_identifiers" });
    expect(h.batch).not.toHaveBeenCalled();
  });

  it("creates a valid post and writes through a single batch", async () => {
    const h = harness();
    const response = await h.runRoute(validBody);
    expect(response?.status).toBe(201);
    expect(await response?.json()).toEqual({ created: true, id: "generated-id", privacyAttestationVersion: "v1" });
    expect(h.batch).toHaveBeenCalledOnce();
  });
});
