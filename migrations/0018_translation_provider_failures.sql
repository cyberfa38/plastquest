-- Provider failure diagnostics for translation troubleshooting.
-- Store technical metadata only: never user IDs, content IDs, prompts, or translation text.
CREATE TABLE IF NOT EXISTS translation_provider_failures (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  day TEXT NOT NULL,
  created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,
  model TEXT NOT NULL,
  category TEXT NOT NULL CHECK (category IN (
    'rate_limited', 'access_denied', 'model_not_found',
    'provider_unavailable', 'provider_error', 'timeout', 'network_error', 'other'
  )),
  status_code INTEGER,
  content_type TEXT NOT NULL CHECK (content_type IN ('lesson', 'flashcard', 'case')),
  target_lang TEXT NOT NULL CHECK (target_lang IN ('tr', 'es', 'de', 'fr')),
  chunk_index INTEGER NOT NULL,
  chunk_count INTEGER NOT NULL,
  source_chars INTEGER NOT NULL,
  provider_ms INTEGER NOT NULL DEFAULT 0
);
CREATE INDEX IF NOT EXISTS idx_translation_provider_failures_day
  ON translation_provider_failures (day, id DESC);
CREATE INDEX IF NOT EXISTS idx_translation_provider_failures_category
  ON translation_provider_failures (category, day);
