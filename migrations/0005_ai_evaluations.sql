CREATE TABLE IF NOT EXISTS ai_evaluations (
  id TEXT PRIMARY KEY,
  user_id TEXT NOT NULL,
  topic TEXT NOT NULL,
  question TEXT NOT NULL,
  answer TEXT NOT NULL,
  score REAL NOT NULL,
  evaluation_json TEXT NOT NULL,
  weak_point_tags_json TEXT NOT NULL DEFAULT '[]',
  created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP
);
CREATE INDEX IF NOT EXISTS idx_ai_evaluations_user_created ON ai_evaluations(user_id, created_at DESC);
CREATE INDEX IF NOT EXISTS idx_ai_evaluations_user_topic ON ai_evaluations(user_id, topic);
