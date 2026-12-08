-- Privacy-safe operational telemetry for AI Tutor, Evaluator and Oral Exam.
-- Deliberately excludes user IDs, prompts, answers, source excerpts and other learner content.
CREATE TABLE IF NOT EXISTS ai_provider_metrics (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  day TEXT NOT NULL,
  feature TEXT NOT NULL CHECK(feature IN ('ai_tutor','ai_evaluator','ai_oral_exam')),
  model TEXT NOT NULL,
  outcome TEXT NOT NULL CHECK(outcome IN ('success','failure')),
  category TEXT NOT NULL,
  fallback_reason TEXT,
  fallback_from_model TEXT,
  status_code INTEGER,
  provider_ms INTEGER NOT NULL DEFAULT 0,
  attempt_count INTEGER NOT NULL DEFAULT 0,
  fallback_used INTEGER NOT NULL DEFAULT 0 CHECK(fallback_used IN (0,1)),
  created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP
);
CREATE INDEX IF NOT EXISTS idx_ai_provider_metrics_day_feature
  ON ai_provider_metrics(day, feature);
CREATE INDEX IF NOT EXISTS idx_ai_provider_metrics_recent_failures
  ON ai_provider_metrics(outcome, id DESC);
