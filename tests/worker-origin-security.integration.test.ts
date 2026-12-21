import { env, exports } from "cloudflare:workers";
import { describe, expect, it } from "vitest";

const worker = exports.default;

describe("Worker origin and CORS security", () => {
  it("rejects an untrusted browser origin before routing an API request", async () => {
    const response = await worker.fetch(new Request("https://example.com/api/health", {
      headers: { origin: "https://attacker.invalid" },
    }), env);
    expect(response.status).toBe(403);
    expect(await response.json()).toMatchObject({ error: "origin_not_allowed" });
    expect(response.headers.get("access-control-allow-origin")).toBeNull();
  });

  it("does not trust development localhost origins in the production defaults", async () => {
    const response = await worker.fetch(new Request("https://example.com/api/health", {
      headers: { origin: "http://localhost:5173" },
    }), env);
    expect(response.status).toBe(403);
  });

  it("answers credentialed preflight only for an explicit trusted origin", async () => {
    const response = await worker.fetch(new Request("https://example.com/api/account", {
      method: "OPTIONS",
      headers: {
        origin: "capacitor://localhost",
        "access-control-request-method": "DELETE",
        "access-control-request-headers": "content-type",
      },
    }), env);
    expect(response.status).toBe(204);
    expect(response.headers.get("access-control-allow-origin")).toBe("capacitor://localhost");
    expect(response.headers.get("access-control-allow-credentials")).toBe("true");
    expect(response.headers.get("vary")?.toLowerCase()).toContain("origin");
    expect(response.headers.get("vary")?.toLowerCase()).toContain("access-control-request-headers");
  });

  it("does not reflect an arbitrary origin on preflight", async () => {
    const response = await worker.fetch(new Request("https://example.com/api/account", {
      method: "OPTIONS",
      headers: { origin: "https://attacker.invalid" },
    }), env);
    expect(response.status).toBe(403);
    expect(response.headers.get("access-control-allow-origin")).toBeNull();
  });

  it("adds CORS headers to an allowed API response", async () => {
    const response = await worker.fetch(new Request("https://example.com/api/health", {
      headers: { origin: "https://example.com" },
    }), env);
    expect(response.headers.get("access-control-allow-origin")).toBe("https://example.com");
    expect(response.headers.get("access-control-allow-credentials")).toBe("true");
  });

  it("allows unauthenticated onboarding to search the verified institution directory", async () => {
    const response = await worker.fetch(new Request(
      "https://example.com/api/institutions/search?q=Zonguldak&type=university&country=TR",
      { headers: { origin: "https://example.com" } },
    ), env);
    expect(response.status).toBe(200);
    const payload = await response.json() as { institutions: Array<{ name: string; countryCode: string }> };
    expect(payload.institutions.some(item =>
      item.name === "Zonguldak Bülent Ecevit University" && item.countryCode === "TR"
    )).toBe(true);
  });

  it("finds Dokuz Eylül University and its university hospital by official and alias prefixes", async () => {
    const universityResponse = await worker.fetch(new Request(
      "https://example.com/api/institutions/search?q=Dokuz&type=university&country=TR",
      { headers: { origin: "https://example.com" } },
    ), env);
    expect(universityResponse.status).toBe(200);
    const universityPayload = await universityResponse.json() as { institutions: Array<{ name: string }> };
    expect(universityPayload.institutions.some(item => item.name === "Dokuz Eylül Üniversitesi")).toBe(true);

    const hospitalResponse = await worker.fetch(new Request(
      "https://example.com/api/institutions/search?q=DEÜ&type=hospital&country=TR",
      { headers: { origin: "https://example.com" } },
    ), env);
    expect(hospitalResponse.status).toBe(200);
    const hospitalPayload = await hospitalResponse.json() as { institutions: Array<{ name: string }> };
    expect(hospitalPayload.institutions.some(item => item.name === "Dokuz Eylül Üniversitesi Araştırma ve Uygulama Hastanesi")).toBe(true);
  });


  it("finds additional universities across different regions from the national directory", async () => {
    for (const [query, expected] of [
      ["Tarsus", "Tarsus Üniversitesi"],
      ["Medipol", "İstanbul Medipol Üniversitesi"],
      ["Katip", "İzmir Katip Çelebi Üniversitesi"],
      ["Karadeniz", "Karadeniz Teknik Üniversitesi"],
      ["Amasya", "Amasya Üniversitesi"],
    ]) {
      const response = await worker.fetch(new Request(
        `https://example.com/api/institutions/search?q=${encodeURIComponent(query)}&type=university&country=TR`,
        { headers: { origin: "https://example.com" } },
      ), env);
      expect(response.status).toBe(200);
      const payload = await response.json() as { institutions: Array<{ name: string }> };
      expect(payload.institutions.some(item => item.name === expected)).toBe(true);
    }
  });


  it("finds public hospitals from multiple provincial health directorate directories", async () => {
    for (const [query, expected] of [
      ["Bayburt", "Bayburt Devlet Hastanesi"],
      ["Nazilli", "Nazilli Devlet Hastanesi"],
      ["Gaziantep Şehir", "Gaziantep Şehir Hastanesi"],
      ["Siirt Eruh", "Siirt Eruh Devlet Hastanesi"],
    ]) {
      const response = await worker.fetch(new Request(
        `https://example.com/api/institutions/search?q=${encodeURIComponent(query)}&type=hospital&country=TR`,
        { headers: { origin: "https://example.com" } },
      ), env);
      expect(response.status).toBe(200);
      const payload = await response.json() as { institutions: Array<{ name: string }> };
      expect(payload.institutions.some(item => item.name === expected)).toBe(true);
    }
  });


  it("ranks official-name and alias prefix matches before substring matches", async () => {
    for (const [query, expected] of [
      ["Mer", "Mersin Üniversitesi"],
      ["Cer", "İstanbul Üniversitesi-Cerrahpaşa"],
      ["Dokuz", "Dokuz Eylül Üniversitesi"],
    ]) {
      const response = await worker.fetch(new Request(
        `https://example.com/api/institutions/search?q=${encodeURIComponent(query)}&type=university&country=TR`,
        { headers: { origin: "https://example.com" } },
      ), env);
      expect(response.status).toBe(200);
      const payload = await response.json() as { institutions: Array<{ name: string }> };
      expect(payload.institutions[0]?.name).toBe(expected);
    }
  });


  it("serves institution search without touching the D1 binding", async () => {
    let d1Touched = false;
    const guardedEnv = {
      ...env,
      DB: {
        prepare() {
          d1Touched = true;
          throw new Error("Institution search must not access D1");
        },
      } as unknown as NonNullable<typeof env.DB>,
    };

    const response = await worker.fetch(new Request(
      "https://example.com/api/institutions/search?q=Mersin&type=university&country=TR",
      { headers: { origin: "https://example.com" } },
    ), guardedEnv);

    expect(response.status).toBe(200);
    const payload = await response.json() as { institutions: Array<{ name: string }> };
    expect(payload.institutions[0]?.name).toBe("Mersin Üniversitesi");
    expect(d1Touched).toBe(false);
  });

});