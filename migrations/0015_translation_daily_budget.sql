-- Global daily provider-usage guard for translation cache misses.
-- Counts only source characters submitted to Gemini; cached reads do not consume budget.
CREATE TABLE IF NOT EXISTS translation_usage_daily (
  day TEXT PRIMARY KEY,
  provider_chunks INTEGER NOT NULL DEFAULT 0,
  source_chars INTEGER NOT NULL DEFAULT 0,
  updated_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP
);
