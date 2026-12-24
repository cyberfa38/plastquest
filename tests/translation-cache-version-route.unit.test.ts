import { describe, expect, it, vi } from "vitest";
import { handleTranslationCacheVersionRoute } from "../worker/routes/translation-cache-version";

describe("translation cache version route", () => {
  it("does not claim unrelated paths or methods", async () => {
    const json = vi.fn((body: unknown, status = 200) => Response.json(body, { status }));
    const metaUrl = new URL("https://app.test/api/meta");
    const routeUrl = new URL("https://app.test/api/translate/cache-version");
    expect(await handleTranslationCacheVersionRoute(new Request(metaUrl), {}, metaUrl, { json })).toBeNull();
    expect(await handleTranslationCacheVersionRoute(
      new Request(routeUrl, { method: "POST" }), {}, routeUrl, { json },
    )).toBeNull();
    expect(json).not.toHaveBeenCalled();
  });

  it("returns a service-unavailable response when D1 is not configured", async () => {
    const json = vi.fn((body: unknown, status = 200) => Response.json(body, { status }));
    const url = new URL("https://app.test/api/translate/cache-version?contentType=lesson&contentId=one&targetLang=tr");
    const response = await handleTranslationCacheVersionRoute(new Request(url), {}, url, { json });
    expect(response?.status).toBe(503);
    expect(await response?.json()).toEqual({ error: "database_not_configured" });
  });

  it("rejects invalid translation cache scope parameters without querying D1", async () => {
    const prepare = vi.fn();
    const json = vi.fn((body: unknown, status = 200) => Response.json(body, { status }));
    const env = { DB: { prepare } };
    const url = new URL("https://app.test/api/translate/cache-version?contentType=unknown&contentId=one&targetLang=en");
    const response = await handleTranslationCacheVersionRoute(new Request(url), env, url, { json });
    expect(response?.status).toBe(400);
    expect(await response?.json()).toEqual({ error: "invalid_translation_request" });
    expect(prepare).not.toHaveBeenCalled();
  });

  it("reads global and scoped generations and preserves default generation values", async () => {
    const globalFirst = vi.fn().mockResolvedValue({ generation: 7 });
    const scopedFirst = vi.fn().mockResolvedValue(null);
    const prepare = vi.fn((query: string) => ({
      bind: vi.fn(() => ({ first: scopedFirst })),
      first: globalFirst,
    }));
    const json = vi.fn((body: unknown, status = 200) => Response.json(body, { status }));
    const env = { DB: { prepare } };
    const url = new URL("https://app.test/api/translate/cache-version?contentType=lesson&contentId=chapter-1&targetLang=TR");

    const response = await handleTranslationCacheVersionRoute(new Request(url), env, url, { json });

    expect(prepare).toHaveBeenNthCalledWith(1,
      "SELECT generation FROM translation_cache_generation WHERE cache_scope='*'");
    expect(prepare).toHaveBeenNthCalledWith(2,
      "SELECT generation FROM translation_cache_generation WHERE cache_scope=?");
    expect(prepare.mock.results[1].value.bind).toHaveBeenCalledWith("lesson:chapter-1:tr");
    expect(globalFirst).toHaveBeenCalledTimes(1);
    expect(scopedFirst).toHaveBeenCalledTimes(1);
    expect(response?.status).toBe(200);
    expect(await response?.json()).toEqual({ generation: "7-1" });
  });
});
