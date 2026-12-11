-- Cross-module, server-verified UTC learning activity days and lifetime streak milestones.
PRAGMA foreign_keys = ON;

CREATE TABLE IF NOT EXISTS verified_activity_days (
  user_id TEXT NOT NULL REFERENCES member_profiles(user_id) ON DELETE CASCADE,
  activity_day TEXT NOT NULL,
  first_source TEXT NOT NULL CHECK(first_source IN ('study','flashcard','boss','rematch','oral','challenge','flap_drill')),
  created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY(user_id, activity_day)
);

CREATE INDEX IF NOT EXISTS idx_verified_activity_days_user_day
  ON verified_activity_days(user_id, activity_day DESC);

-- Preserve existing verified activity history. All dates are normalized to UTC days.
INSERT OR IGNORE INTO verified_activity_days(user_id,activity_day,first_source)
SELECT user_id,date(completed_at),'study' FROM verified_study_sessions
WHERE status='completed' AND completed_at IS NOT NULL AND date(completed_at) IS NOT NULL;

INSERT OR IGNORE INTO verified_activity_days(user_id,activity_day,first_source)
SELECT user_id,date(reviewed_at),'flashcard' FROM verified_flashcard_reviews
WHERE reviewed_at IS NOT NULL AND date(reviewed_at) IS NOT NULL;

INSERT OR IGNORE INTO verified_activity_days(user_id,activity_day,first_source)
SELECT user_id,date(submitted_at),'boss' FROM verified_boss_exam_attempts
WHERE status='submitted' AND submitted_at IS NOT NULL AND date(submitted_at) IS NOT NULL;

INSERT OR IGNORE INTO verified_activity_days(user_id,activity_day,first_source)
SELECT user_id,date(last_answered_at),'rematch' FROM verified_rematch_questions
WHERE last_answered_at IS NOT NULL AND date(last_answered_at) IS NOT NULL;

INSERT OR IGNORE INTO verified_activity_days(user_id,activity_day,first_source)
SELECT user_id,date(completed_at),'oral' FROM ai_oral_exam_sessions
WHERE status='completed' AND completed_at IS NOT NULL AND date(completed_at) IS NOT NULL;

INSERT OR IGNORE INTO verified_activity_days(user_id,activity_day,first_source)
SELECT user_id,date(submitted_at),'challenge' FROM friend_challenge_attempts
WHERE status='submitted' AND submitted_at IS NOT NULL AND date(submitted_at) IS NOT NULL;

INSERT OR IGNORE INTO verified_activity_days(user_id,activity_day,first_source)
SELECT user_id,date(last_activity_at),'flap_drill' FROM verified_flap_drill_sessions
WHERE next_index > 0 AND last_activity_at IS NOT NULL AND date(last_activity_at) IS NOT NULL;
