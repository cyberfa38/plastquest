CREATE TABLE IF NOT EXISTS tts_usage_monthly (
  month_key TEXT PRIMARY KEY,
  chars_used INTEGER NOT NULL DEFAULT 0 CHECK(chars_used >= 0)
);

CREATE TABLE IF NOT EXISTS tts_usage_daily (
  user_id TEXT NOT NULL REFERENCES user(id) ON DELETE CASCADE,
  usage_day TEXT NOT NULL,
  chars_used INTEGER NOT NULL DEFAULT 0 CHECK(chars_used >= 0),
  PRIMARY KEY (user_id, usage_day)
);

CREATE INDEX IF NOT EXISTS idx_tts_usage_daily_day ON tts_usage_daily(usage_day);
