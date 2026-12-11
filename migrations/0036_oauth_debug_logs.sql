-- OAuth callback diagnostics are provisioned once by D1 migrations, not on live requests.
CREATE TABLE IF NOT EXISTS oauth_debug_logs (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  event TEXT NOT NULL,
  method TEXT NOT NULL,
  path TEXT NOT NULL,
  has_code INTEGER NOT NULL DEFAULT 0,
  has_state INTEGER NOT NULL DEFAULT 0,
  provider_error TEXT,
  status INTEGER,
  redirect_path TEXT,
  has_set_cookie INTEGER NOT NULL DEFAULT 0,
  cookie_names TEXT,
  created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP
);

CREATE INDEX IF NOT EXISTS idx_oauth_debug_logs_created_at
  ON oauth_debug_logs(created_at DESC);
