-- PLASTQUEST account-scoped learning records (D1 foundation)
-- Auth provider owns credential/session tables. This migration stores application profile and progress.
PRAGMA foreign_keys = ON;
CREATE TABLE IF NOT EXISTS member_profiles (
  user_id TEXT PRIMARY KEY,
  display_name TEXT NOT NULL DEFAULT 'Resident',
  role TEXT NOT NULL DEFAULT 'member' CHECK(role IN ('member','founder','admin')),
  created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,
  updated_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP
);
CREATE TABLE IF NOT EXISTS memberships (
  id TEXT PRIMARY KEY,
  user_id TEXT NOT NULL,
  tier TEXT NOT NULL DEFAULT 'free_beta' CHECK(tier IN ('free_beta','premium','founder')),
  status TEXT NOT NULL DEFAULT 'inactive' CHECK(status IN ('inactive','active','trialing','past_due','cancelled','expired')),
  provider TEXT,
  provider_customer_id TEXT,
  starts_at TEXT,
  expires_at TEXT,
  created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,
  updated_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY(user_id) REFERENCES member_profiles(user_id) ON DELETE CASCADE
);
CREATE INDEX IF NOT EXISTS idx_memberships_user ON memberships(user_id);
CREATE TABLE IF NOT EXISTS xp_transactions (
  id TEXT PRIMARY KEY,
  user_id TEXT NOT NULL,
  source TEXT NOT NULL,
  amount INTEGER NOT NULL,
  idempotency_key TEXT NOT NULL,
  metadata_json TEXT,
  created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,
  UNIQUE(user_id,idempotency_key),
  FOREIGN KEY(user_id) REFERENCES member_profiles(user_id) ON DELETE CASCADE
);
CREATE INDEX IF NOT EXISTS idx_xp_user_created ON xp_transactions(user_id,created_at);
CREATE TABLE IF NOT EXISTS topic_progress (
  user_id TEXT NOT NULL,
  topic_key TEXT NOT NULL,
  status TEXT NOT NULL DEFAULT 'not_started' CHECK(status IN ('not_started','in_progress','completed')),
  mastery INTEGER NOT NULL DEFAULT 0 CHECK(mastery BETWEEN 0 AND 100),
  updated_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY(user_id,topic_key),
  FOREIGN KEY(user_id) REFERENCES member_profiles(user_id) ON DELETE CASCADE
);
CREATE TABLE IF NOT EXISTS case_progress (
  user_id TEXT NOT NULL,
  case_id TEXT NOT NULL,
  attempts INTEGER NOT NULL DEFAULT 0,
  best_score REAL,
  latest_score REAL,
  completed_at TEXT,
  updated_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY(user_id,case_id),
  FOREIGN KEY(user_id) REFERENCES member_profiles(user_id) ON DELETE CASCADE
);
CREATE TABLE IF NOT EXISTS boss_exam_attempts (
  id TEXT PRIMARY KEY,
  user_id TEXT NOT NULL,
  exam_id TEXT NOT NULL,
  score REAL NOT NULL,
  max_score REAL NOT NULL,
  xp_awarded INTEGER NOT NULL DEFAULT 0,
  missed_questions_json TEXT NOT NULL DEFAULT '[]',
  created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY(user_id) REFERENCES member_profiles(user_id) ON DELETE CASCADE
);
CREATE INDEX IF NOT EXISTS idx_exam_attempts_user_exam ON boss_exam_attempts(user_id,exam_id,created_at);
CREATE TABLE IF NOT EXISTS weak_points (
  user_id TEXT NOT NULL,
  exam_id TEXT NOT NULL,
  question_id TEXT NOT NULL,
  miss_count INTEGER NOT NULL DEFAULT 0,
  correct_streak INTEGER NOT NULL DEFAULT 0,
  mastered_at TEXT,
  last_missed_at TEXT,
  updated_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY(user_id,exam_id,question_id),
  FOREIGN KEY(user_id) REFERENCES member_profiles(user_id) ON DELETE CASCADE
);
CREATE INDEX IF NOT EXISTS idx_weak_points_user_mastery ON weak_points(user_id,mastered_at);
