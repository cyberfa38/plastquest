-- Server-verified Free Flap Atlas drills and daily anti-farming rewards.
PRAGMA foreign_keys = ON;

CREATE TABLE IF NOT EXISTS verified_flap_drill_sessions (
  id TEXT PRIMARY KEY,
  user_id TEXT NOT NULL REFERENCES member_profiles(user_id) ON DELETE CASCADE,
  questions_json TEXT NOT NULL,
  answer_key_json TEXT NOT NULL,
  answers_json TEXT NOT NULL DEFAULT '[]',
  next_index INTEGER NOT NULL DEFAULT 0 CHECK(next_index >= 0),
  status TEXT NOT NULL DEFAULT 'started' CHECK(status IN ('started','completed','expired')),
  awarded_xp INTEGER NOT NULL DEFAULT 0 CHECK(awarded_xp >= 0),
  expires_at TEXT NOT NULL,
  created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,
  last_activity_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,
  completed_at TEXT
);

CREATE INDEX IF NOT EXISTS idx_verified_flap_drill_sessions_user_created
  ON verified_flap_drill_sessions(user_id, created_at DESC);
CREATE INDEX IF NOT EXISTS idx_verified_flap_drill_sessions_status_expiry
  ON verified_flap_drill_sessions(status, expires_at);

CREATE TABLE IF NOT EXISTS verified_flap_drill_daily_rewards (
  user_id TEXT NOT NULL REFERENCES member_profiles(user_id) ON DELETE CASCADE,
  drill_day TEXT NOT NULL,
  question_key TEXT NOT NULL,
  xp_amount INTEGER NOT NULL DEFAULT 10 CHECK(xp_amount >= 0),
  created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY(user_id, drill_day, question_key)
);

CREATE INDEX IF NOT EXISTS idx_verified_flap_drill_rewards_user_day
  ON verified_flap_drill_daily_rewards(user_id, drill_day);
