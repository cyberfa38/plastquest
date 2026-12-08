PRAGMA foreign_keys = ON;
CREATE TABLE IF NOT EXISTS friend_challenge_attempts (
  id TEXT PRIMARY KEY,
  challenge_id TEXT NOT NULL,
  user_id TEXT NOT NULL,
  world_id TEXT NOT NULL,
  session_json TEXT NOT NULL,
  answer_key_json TEXT NOT NULL,
  answers_json TEXT NOT NULL DEFAULT '[]',
  next_index INTEGER NOT NULL DEFAULT 0,
  status TEXT NOT NULL DEFAULT 'started' CHECK(status IN ('started','submitted','expired')),
  expires_at TEXT NOT NULL,
  submitted_at TEXT,
  created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,
  UNIQUE(challenge_id,user_id),
  FOREIGN KEY(challenge_id) REFERENCES friend_challenges(id) ON DELETE CASCADE,
  FOREIGN KEY(user_id) REFERENCES member_profiles(user_id) ON DELETE CASCADE
);
CREATE INDEX IF NOT EXISTS idx_friend_challenge_attempts_user_status
  ON friend_challenge_attempts(user_id,status,expires_at);
