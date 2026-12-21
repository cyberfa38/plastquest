import { describe, expect, it } from "vitest";
import { handleMetaRoute } from "../worker/routes/meta";

describe("public metadata route", () => {
  it("does not claim unrelated paths or methods", () => {
    const env = { DB: {}, BETTER_AUTH_SECRET: "secret" };
    const healthUrl = new URL("https://app.test/api/health");
    expect(handleMetaRoute(new Request(healthUrl), env, healthUrl)).toBeNull();

    const metaUrl = new URL("https://app.test/api/meta");
    expect(handleMetaRoute(new Request(metaUrl, { method: "POST" }), env, metaUrl)).toBeNull();
  });

  it("preserves configured metadata", async () => {
    const env = { DB: {}, BETTER_AUTH_SECRET: "secret" };
    const url = new URL("https://app.test/api/meta");
    const response = handleMetaRoute(new Request(url), env, url);

    expect(response?.status).toBe(200);
    expect(await response?.json()).toEqual({
      name: "PLASTQUEST",
      stage: "private-beta-prototype",
      membership: "preview",
      authentication: "configured",
      cloudProgress: "v1",
    });
  });

  it("preserves missing-configuration metadata", async () => {
    const env = {};
    const url = new URL("https://app.test/api/meta");
    const response = handleMetaRoute(new Request(url), env, url);

    expect(response?.status).toBe(200);
    expect(await response?.json()).toEqual({
      name: "PLASTQUEST",
      stage: "private-beta-prototype",
      membership: "preview",
      authentication: "not_configured",
      cloudProgress: "not_configured",
    });
  });
});
