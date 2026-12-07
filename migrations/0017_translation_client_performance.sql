-- Aggregate client-side translation timings only; no user, content or text identifiers.
CREATE TABLE IF NOT EXISTS translation_client_performance_daily (
  day TEXT NOT NULL,
  content_type TEXT NOT NULL CHECK (content_type IN ('lesson', 'flashcard', 'case')),
  target_lang TEXT NOT NULL CHECK (target_lang IN ('tr', 'es', 'de', 'fr')),
  first_chunk_cache_status TEXT NOT NULL CHECK (first_chunk_cache_status IN ('hit', 'miss', 'unknown')),
  result_status TEXT NOT NULL CHECK (result_status IN ('success', 'partial', 'error')),
  request_count INTEGER NOT NULL DEFAULT 0,
  first_visible_ms_sum INTEGER NOT NULL DEFAULT 0,
  first_visible_samples INTEGER NOT NULL DEFAULT 0,
  max_first_visible_ms INTEGER NOT NULL DEFAULT 0,
  total_ms_sum INTEGER NOT NULL DEFAULT 0,
  total_ms_samples INTEGER NOT NULL DEFAULT 0,
  max_total_ms INTEGER NOT NULL DEFAULT 0,
  PRIMARY KEY (day, content_type, target_lang, first_chunk_cache_status, result_status)
);
CREATE INDEX IF NOT EXISTS idx_translation_client_performance_day
  ON translation_client_performance_daily (day);
