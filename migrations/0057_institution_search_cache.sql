-- Cache external institution source lookups to reduce upstream traffic and keep typeahead responsive.
CREATE TABLE IF NOT EXISTS institution_search_cache (
  cache_key TEXT PRIMARY KEY,
  expires_at TEXT NOT NULL,
  updated_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP
);
CREATE INDEX IF NOT EXISTS idx_institution_search_cache_expiry ON institution_search_cache(expires_at);
