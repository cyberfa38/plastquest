-- Persist live oral-exam sessions so submitted answers survive refreshes and can be resumed.
PRAGMA foreign_keys = ON;
CREATE TABLE IF NOT EXISTS ai_oral_exam_sessions (
  id TEXT PRIMARY KEY,
  user_id TEXT NOT NULL,
  topic TEXT NOT NULL,
  exam_profile TEXT NOT NULL CHECK(exam_profile IN ('EBOPRAS','ABPS')),
  status TEXT NOT NULL DEFAULT 'active' CHECK(status IN ('active','completed')),
  turns_json TEXT NOT NULL DEFAULT '[]',
  current_question TEXT NOT NULL DEFAULT '',
  feedback TEXT NOT NULL DEFAULT '',
  pending_question TEXT NOT NULL DEFAULT '',
  pending_answer TEXT NOT NULL DEFAULT '',
  result_json TEXT,
  started_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,
  updated_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,
  completed_at TEXT,
  FOREIGN KEY(user_id) REFERENCES member_profiles(user_id) ON DELETE CASCADE
);
CREATE INDEX IF NOT EXISTS idx_ai_oral_exam_sessions_user_updated
  ON ai_oral_exam_sessions(user_id, updated_at DESC);
