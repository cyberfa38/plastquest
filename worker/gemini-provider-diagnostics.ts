export type GeminiProviderDiagnostics = {
  status: string | null; reason: string | null; quotaMetric: string | null;
  quotaLimit: string | null; retryAfterSeconds: number | null;
};
export function readGeminiProviderDiagnostics(payload: any): GeminiProviderDiagnostics {
  const error = payload?.error || {};
  const details = Array.isArray(error.details) ? error.details : [];
  const errorInfo = details.find((item: any) => String(item?.["@type"] || "").endsWith("google.rpc.ErrorInfo"));
  const quotaFailure = details.find((item: any) => String(item?.["@type"] || "").endsWith("google.rpc.QuotaFailure"));
  const retryInfo = details.find((item: any) => String(item?.["@type"] || "").endsWith("google.rpc.RetryInfo"));
  const metadata = errorInfo?.metadata && typeof errorInfo.metadata === "object" ? errorInfo.metadata : {};
  const violation = Array.isArray(quotaFailure?.violations) ? quotaFailure.violations[0] : null;
  const retryText = String(retryInfo?.retryDelay || metadata.retry_delay || "");
  const retryMatch = retryText.match(/^(\d+(?:\.\d+)?)s$/);
  const safeToken = (value: unknown, max = 180): string | null => {
    if (typeof value !== "string") return null;
    const normalized = value.trim().replace(/[^a-zA-Z0-9_./:-]/g, "_").slice(0, max);
    return normalized || null;
  };
  return {
    status: safeToken(error.status, 80)?.toUpperCase() || null,
    reason: safeToken(errorInfo?.reason || metadata.reason, 120),
    quotaMetric: safeToken(metadata.quota_metric || violation?.quotaMetric || violation?.metric, 180),
    quotaLimit: safeToken(metadata.quota_limit || violation?.quotaId || violation?.quotaLimit, 180),
    retryAfterSeconds: retryMatch ? Math.min(3600, Number(retryMatch[1])) : null
  };
}
