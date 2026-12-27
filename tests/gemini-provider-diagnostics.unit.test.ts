import { describe, expect, it } from "vitest";
import { readGeminiProviderDiagnostics } from "../worker/gemini-provider-diagnostics";

describe("Gemini provider diagnostics", () => {
  it("normalizes provider status and quota metadata", () => {
    const result = readGeminiProviderDiagnostics({ error: { status: "RESOURCE_EXHAUSTED", details: [ { "@type": "type.googleapis.com/google.rpc.ErrorInfo", reason: "RATE_LIMIT_EXCEEDED", metadata: { quota_metric: "generativelanguage.googleapis.com/requests_per_day", quota_limit: "DailyLimit" } }, { "@type": "type.googleapis.com/google.rpc.QuotaFailure", violations: [{ quotaMetric: "requests_per_day", quotaId: "daily_limit" }] }, { "@type": "type.googleapis.com/google.rpc.RetryInfo", retryDelay: "12s" } ] } });
    expect(result).toEqual({ status: "RESOURCE_EXHAUSTED", reason: "RATE_LIMIT_EXCEEDED", quotaMetric: "generativelanguage.googleapis.com/requests_per_day", quotaLimit: "DailyLimit", retryAfterSeconds: 12 });
  });

  it("sanitizes unexpected values and caps retry delay", () => {
    const result = readGeminiProviderDiagnostics({ error: { status: "bad status!", details: [{ "@type": "type.googleapis.com/google.rpc.ErrorInfo", reason: "unsafe reason", metadata: { retry_delay: "9999s" } }] } });
    expect(result.status).toBe("BAD_STATUS_");
    expect(result.reason).toBe("unsafe_reason");
    expect(result.retryAfterSeconds).toBe(3600);
  });

  it("returns null diagnostics for an empty provider payload", () => {
    expect(readGeminiProviderDiagnostics({})).toEqual({ status: null, reason: null, quotaMetric: null, quotaLimit: null, retryAfterSeconds: null });
  });
});
