CREATE TABLE IF NOT EXISTS verified_boss_exam_attempts (
  id TEXT PRIMARY KEY,
  user_id TEXT NOT NULL REFERENCES member_profiles(user_id) ON DELETE CASCADE,
  world_id TEXT NOT NULL,
  level TEXT NOT NULL CHECK (level IN ('medical-student', 'junior-resident', 'board-candidate')),
  session_json TEXT NOT NULL,
  answer_key_json TEXT NOT NULL,
  answers_json TEXT NOT NULL DEFAULT '[]',
  next_index INTEGER NOT NULL DEFAULT 0 CHECK (next_index >= 0),
  status TEXT NOT NULL DEFAULT 'started' CHECK (status IN ('started', 'submitted')),
  score INTEGER,
  max_score INTEGER,
  awarded_xp INTEGER NOT NULL DEFAULT 0 CHECK (awarded_xp >= 0),
  expires_at TEXT NOT NULL,
  created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,
  submitted_at TEXT
);

CREATE INDEX IF NOT EXISTS idx_verified_boss_exam_attempts_user_world
  ON verified_boss_exam_attempts(user_id, world_id, status, created_at);
