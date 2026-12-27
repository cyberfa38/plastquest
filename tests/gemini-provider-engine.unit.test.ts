import { describe, expect, it } from "vitest";
import { resolveGeminiModels, AI_PROVIDER_OPTIONS } from "../worker/gemini-provider-engine";

describe("Gemini provider engine routing", () => {
  it("uses configured primary followed by the stable fallback chain", () => {
    expect(resolveGeminiModels("custom-primary")).toEqual([
      "custom-primary",
      "gemini-3.8-flash",
      "gemini-3.6-flash",
      "gemini-3.5-flash-lite",
    ]);
  });

  it("treats an explicit feature model list as authoritative", () => {
    expect(resolveGeminiModels("configured-primary", ["gemini-3.1-flash-lite", "gemini-3.5-flash-lite"]))
      .toEqual(["gemini-3.1-flash-lite", "gemini-3.5-flash-lite"]);
  });

  it("deduplicates model entries without changing their order", () => {
    expect(resolveGeminiModels("primary", ["fallback", "fallback", "primary"]))
      .toEqual(["fallback", "primary"]);
  });

  it("keeps the existing bounded provider defaults", () => {
    expect(AI_PROVIDER_OPTIONS).toEqual({ maxAttempts: 1, retryDelayMs: 400, timeoutMs: 20000 });
  });
});
