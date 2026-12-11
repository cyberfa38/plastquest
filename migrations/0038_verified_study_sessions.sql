-- Server-verified Study Room sessions and one-time learning XP.
PRAGMA foreign_keys = ON;

CREATE TABLE IF NOT EXISTS verified_study_sessions (
  id TEXT PRIMARY KEY,
  user_id TEXT NOT NULL REFERENCES member_profiles(user_id) ON DELETE CASCADE,
  topic_key TEXT NOT NULL,
  session_type TEXT NOT NULL CHECK(session_type IN ('framework','pilot')),
  completed_stage_mask INTEGER NOT NULL DEFAULT 0 CHECK(completed_stage_mask BETWEEN 0 AND 15),
  status TEXT NOT NULL DEFAULT 'started' CHECK(status IN ('started','completed','expired')),
  awarded_xp INTEGER NOT NULL DEFAULT 0 CHECK(awarded_xp >= 0),
  created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,
  last_activity_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,
  expires_at TEXT NOT NULL,
  completed_at TEXT
);

CREATE INDEX IF NOT EXISTS idx_verified_study_sessions_user_created
  ON verified_study_sessions(user_id, created_at DESC);
CREATE INDEX IF NOT EXISTS idx_verified_study_sessions_status_expiry
  ON verified_study_sessions(status, expires_at);
