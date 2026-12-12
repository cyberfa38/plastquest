-- Aggregate-only global AI capacity accounting. Never store user IDs, prompts or clinical text.
CREATE TABLE IF NOT EXISTS ai_global_usage_daily (
  day TEXT PRIMARY KEY,
  generations INTEGER NOT NULL DEFAULT 0 CHECK (generations >= 0),
  reserved INTEGER NOT NULL DEFAULT 0 CHECK (reserved >= 0),
  updated_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS ai_global_usage_reservations (
  id TEXT PRIMARY KEY,
  day TEXT NOT NULL,
  feature TEXT NOT NULL CHECK (feature IN ('ai_oral_exam', 'ai_evaluator', 'ai_tutor')),
  status TEXT NOT NULL DEFAULT 'reserved' CHECK (status IN ('reserved', 'committed', 'released', 'expired')),
  expires_at TEXT NOT NULL,
  created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP
);

CREATE INDEX IF NOT EXISTS idx_ai_global_usage_reservations_day_status_expiry
  ON ai_global_usage_reservations(day, status, expires_at);
