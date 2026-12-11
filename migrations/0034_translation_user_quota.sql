-- Per-account provider translation allowance. Rows cascade with account deletion.
CREATE TABLE IF NOT EXISTS translation_user_usage_daily (
  user_id TEXT NOT NULL,
  day TEXT NOT NULL,
  provider_chunks INTEGER NOT NULL DEFAULT 0 CHECK(provider_chunks >= 0),
  updated_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY(user_id, day),
  FOREIGN KEY(user_id) REFERENCES user(id) ON DELETE CASCADE
);
CREATE INDEX IF NOT EXISTS idx_translation_user_usage_daily_day
  ON translation_user_usage_daily(day);
