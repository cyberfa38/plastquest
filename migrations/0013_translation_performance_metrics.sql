-- Aggregated translation performance metrics only.
-- Never store user IDs, content IDs, source text, or translated text here.
CREATE TABLE IF NOT EXISTS translation_performance_daily (
  day TEXT NOT NULL,
  content_type TEXT NOT NULL CHECK (content_type IN ('lesson', 'flashcard', 'case')),
  target_lang TEXT NOT NULL CHECK (target_lang IN ('tr', 'es', 'de', 'fr')),
  cache_status TEXT NOT NULL CHECK (cache_status IN ('hit', 'miss')),
  result_status TEXT NOT NULL,
  model TEXT NOT NULL,
  request_count INTEGER NOT NULL DEFAULT 0,
  total_ms_sum INTEGER NOT NULL DEFAULT 0,
  provider_ms_sum INTEGER NOT NULL DEFAULT 0,
  cache_lookup_ms_sum INTEGER NOT NULL DEFAULT 0,
  max_total_ms INTEGER NOT NULL DEFAULT 0,
  max_provider_ms INTEGER NOT NULL DEFAULT 0,
  source_chars_sum INTEGER NOT NULL DEFAULT 0,
  PRIMARY KEY (day, content_type, target_lang, cache_status, result_status, model)
);

CREATE INDEX IF NOT EXISTS idx_translation_performance_daily_day
  ON translation_performance_daily (day);
