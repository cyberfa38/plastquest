-- Content translations are cached independently from source content.
-- Existing migrations 0001-0010 are intentionally immutable.
CREATE TABLE IF NOT EXISTS translation_cache (
  content_type TEXT NOT NULL CHECK (content_type IN ('lesson', 'flashcard', 'case')),
  content_id TEXT NOT NULL,
  source_hash TEXT NOT NULL,
  target_lang TEXT NOT NULL CHECK (target_lang IN ('en', 'tr', 'es', 'de', 'fr')),
  prompt_version TEXT NOT NULL,
  translated_text TEXT NOT NULL,
  created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,
  updated_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (content_type, content_id, source_hash, target_lang, prompt_version)
);

CREATE INDEX IF NOT EXISTS idx_translation_cache_target_lang
  ON translation_cache (target_lang, updated_at);
