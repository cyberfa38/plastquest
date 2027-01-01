import { describe, expect, it } from "vitest";
import { json } from "../worker/http-response";

describe("json response helper", () => {
  it("serializes data with the default success status", async () => {
    const response = json({ ok: true, count: 2 });

    expect(response.status).toBe(200);
    expect(response.headers.get("content-type")).toBe("application/json; charset=utf-8");
    expect(response.headers.get("cache-control")).toBe("no-store");
    await expect(response.json()).resolves.toEqual({ ok: true, count: 2 });
  });

  it("preserves an explicitly supplied status", async () => {
    const response = json({ error: "not_found" }, 404);

    expect(response.status).toBe(404);
    await expect(response.json()).resolves.toEqual({ error: "not_found" });
  });

  it("serializes null values without changing response headers", async () => {
    const response = json(null);

    await expect(response.json()).resolves.toBeNull();
    expect(response.headers.get("cache-control")).toBe("no-store");
  });
});
