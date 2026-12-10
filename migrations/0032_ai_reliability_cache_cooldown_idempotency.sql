-- Zero-cost AI reliability primitives: shared-content cache, per-model cooldown,
-- user-scoped idempotency and versioned static case references.
CREATE TABLE IF NOT EXISTS ai_cache (
  cache_key TEXT PRIMARY KEY,
  feature TEXT NOT NULL,
  model TEXT NOT NULL,
  response_json TEXT NOT NULL,
  created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,
  expires_at TEXT NOT NULL
);
CREATE INDEX IF NOT EXISTS idx_ai_cache_expires_at ON ai_cache(expires_at);

CREATE TABLE IF NOT EXISTS ai_model_cooldown (
  model TEXT PRIMARY KEY,
  cooldown_until TEXT NOT NULL,
  last_status INTEGER,
  last_error TEXT,
  updated_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP
);
CREATE INDEX IF NOT EXISTS idx_ai_model_cooldown_until ON ai_model_cooldown(cooldown_until);

CREATE TABLE IF NOT EXISTS ai_request_idempotency (
  user_id TEXT NOT NULL,
  feature TEXT NOT NULL,
  idempotency_key TEXT NOT NULL,
  request_hash TEXT NOT NULL,
  status TEXT NOT NULL CHECK(status IN ('in_progress','completed')),
  response_json TEXT,
  created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,
  expires_at TEXT NOT NULL,
  PRIMARY KEY(user_id, feature, idempotency_key)
);
CREATE INDEX IF NOT EXISTS idx_ai_request_idempotency_expires ON ai_request_idempotency(expires_at);

CREATE TABLE IF NOT EXISTS case_static_reference (
  case_id TEXT PRIMARY KEY,
  title TEXT NOT NULL,
  reference_version TEXT NOT NULL,
  reference_json TEXT NOT NULL,
  updated_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP
);
CREATE INDEX IF NOT EXISTS idx_case_static_reference_title ON case_static_reference(title);

-- Static case references are populated only from reviewed, versioned source material.
