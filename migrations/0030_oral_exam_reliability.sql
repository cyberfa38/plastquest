-- Harden live oral-exam session writes and make evaluation history idempotent.
ALTER TABLE ai_oral_exam_sessions ADD COLUMN version INTEGER NOT NULL DEFAULT 0;
ALTER TABLE ai_oral_exam_sessions ADD COLUMN in_flight_token TEXT;
ALTER TABLE ai_oral_exam_sessions ADD COLUMN in_flight_expires_at TEXT;

ALTER TABLE ai_evaluations ADD COLUMN oral_session_id TEXT;
CREATE UNIQUE INDEX IF NOT EXISTS idx_ai_evaluations_oral_session
  ON ai_evaluations(oral_session_id)
  WHERE oral_session_id IS NOT NULL;
