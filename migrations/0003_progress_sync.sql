-- Cloud Progress v1: versioned, account-scoped snapshots with idempotent imports.
PRAGMA foreign_keys = ON;

CREATE TABLE IF NOT EXISTS progress_sync_snapshots (
  id TEXT PRIMARY KEY,
  user_id TEXT NOT NULL,
  schema_version INTEGER NOT NULL DEFAULT 1,
  payload_json TEXT NOT NULL,
  created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,
  UNIQUE(user_id, id),
  FOREIGN KEY(user_id) REFERENCES member_profiles(user_id) ON DELETE CASCADE
);

CREATE INDEX IF NOT EXISTS idx_progress_snapshots_user_created
ON progress_sync_snapshots(user_id, created_at DESC);

CREATE TABLE IF NOT EXISTS progress_sync_state (
  user_id TEXT PRIMARY KEY,
  latest_snapshot_id TEXT,
  schema_version INTEGER NOT NULL DEFAULT 1,
  updated_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY(user_id) REFERENCES member_profiles(user_id) ON DELETE CASCADE
);
