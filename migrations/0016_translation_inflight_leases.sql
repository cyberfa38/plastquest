-- D1-backed per-chunk translation leases prevent duplicate Gemini calls
-- across concurrent requests and Worker isolates.
CREATE TABLE IF NOT EXISTS translation_inflight (
  content_type TEXT NOT NULL,
  content_id TEXT NOT NULL,
  source_hash TEXT NOT NULL,
  target_lang TEXT NOT NULL,
  prompt_version TEXT NOT NULL,
  owner_token TEXT NOT NULL,
  lease_expires_at INTEGER NOT NULL,
  PRIMARY KEY (content_type, content_id, source_hash, target_lang, prompt_version)
);
CREATE INDEX IF NOT EXISTS idx_translation_inflight_expiry
  ON translation_inflight (lease_expires_at);
