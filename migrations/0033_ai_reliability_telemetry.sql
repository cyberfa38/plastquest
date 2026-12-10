-- Aggregate-only AI reliability telemetry. No user identifiers, prompts, or response payloads.
CREATE TABLE IF NOT EXISTS ai_reliability_metrics_daily (
  day TEXT NOT NULL,
  feature TEXT NOT NULL,
  event TEXT NOT NULL,
  model TEXT NOT NULL DEFAULT '',
  count INTEGER NOT NULL DEFAULT 0 CHECK(count >= 0),
  PRIMARY KEY(day, feature, event, model)
);
CREATE INDEX IF NOT EXISTS idx_ai_reliability_metrics_daily_day
  ON ai_reliability_metrics_daily(day);
