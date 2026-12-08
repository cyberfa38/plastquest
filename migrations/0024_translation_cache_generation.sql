CREATE TABLE IF NOT EXISTS translation_cache_generation (
  cache_scope TEXT PRIMARY KEY,
  generation INTEGER NOT NULL DEFAULT 1,
  updated_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP
);
INSERT OR IGNORE INTO translation_cache_generation (cache_scope, generation) VALUES ('*', 1);
