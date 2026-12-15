CREATE TABLE IF NOT EXISTS tts_usage_user_monthly (
  user_id TEXT NOT NULL REFERENCES user(id) ON DELETE CASCADE,
  month_key TEXT NOT NULL,
  chars_used INTEGER NOT NULL DEFAULT 0 CHECK(chars_used >= 0),
  PRIMARY KEY (user_id, month_key)
);

CREATE INDEX IF NOT EXISTS idx_tts_usage_user_monthly_period
  ON tts_usage_user_monthly(month_key);
