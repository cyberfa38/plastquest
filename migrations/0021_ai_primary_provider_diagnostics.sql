-- Store structured, non-content diagnostics for the primary Gemini model attempt.
-- Never store provider message text, prompts, answers, source excerpts or user identifiers.
ALTER TABLE ai_provider_metrics ADD COLUMN primary_status_code INTEGER;
ALTER TABLE ai_provider_metrics ADD COLUMN primary_provider_status TEXT;
ALTER TABLE ai_provider_metrics ADD COLUMN primary_provider_reason TEXT;
ALTER TABLE ai_provider_metrics ADD COLUMN primary_quota_metric TEXT;
ALTER TABLE ai_provider_metrics ADD COLUMN primary_quota_limit TEXT;
ALTER TABLE ai_provider_metrics ADD COLUMN primary_retry_after_seconds REAL;
