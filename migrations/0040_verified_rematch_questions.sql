-- Rematch questions backed by server-verified Boss Exam answer keys.
PRAGMA foreign_keys = ON;

CREATE TABLE IF NOT EXISTS verified_rematch_questions (
  user_id TEXT NOT NULL REFERENCES member_profiles(user_id) ON DELETE CASCADE,
  weak_point_key TEXT NOT NULL,
  case_id TEXT NOT NULL,
  question_id TEXT NOT NULL,
  question_json TEXT NOT NULL,
  correct_index INTEGER NOT NULL CHECK(correct_index >= 0),
  source_attempt_id TEXT NOT NULL REFERENCES verified_boss_exam_attempts(id) ON DELETE CASCADE,
  misses INTEGER NOT NULL DEFAULT 1 CHECK(misses >= 1),
  rematch_attempts INTEGER NOT NULL DEFAULT 0 CHECK(rematch_attempts >= 0),
  correct_streak INTEGER NOT NULL DEFAULT 0 CHECK(correct_streak BETWEEN 0 AND 2),
  mastered INTEGER NOT NULL DEFAULT 0 CHECK(mastered IN (0,1)),
  last_missed_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,
  last_answered_at TEXT,
  updated_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY(user_id, weak_point_key)
);

CREATE INDEX IF NOT EXISTS idx_verified_rematch_user_mastery
  ON verified_rematch_questions(user_id, mastered, updated_at DESC);
