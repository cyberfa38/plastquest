-- Atomic daily AI feature quotas and short-lived reservations.
PRAGMA foreign_keys = ON;
CREATE TABLE IF NOT EXISTS ai_feature_usage (
 user_id TEXT NOT NULL,
 feature TEXT NOT NULL CHECK(feature IN ('ai_oral_exam','ai_evaluator','ai_tutor')),
 usage_date TEXT NOT NULL,
 used INTEGER NOT NULL DEFAULT 0 CHECK(used>=0),
 reserved INTEGER NOT NULL DEFAULT 0 CHECK(reserved>=0),
 updated_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,
 PRIMARY KEY(user_id,feature,usage_date),
 FOREIGN KEY(user_id) REFERENCES member_profiles(user_id) ON DELETE CASCADE
);
CREATE INDEX IF NOT EXISTS idx_ai_feature_usage_date ON ai_feature_usage(usage_date,feature);
CREATE TABLE IF NOT EXISTS ai_usage_reservations (
 id TEXT PRIMARY KEY,
 user_id TEXT NOT NULL,
 feature TEXT NOT NULL CHECK(feature IN ('ai_oral_exam','ai_evaluator','ai_tutor')),
 usage_date TEXT NOT NULL,
 status TEXT NOT NULL DEFAULT 'reserved' CHECK(status IN ('reserved','committed','released','expired')),
 expires_at TEXT NOT NULL,
 created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,
 FOREIGN KEY(user_id) REFERENCES member_profiles(user_id) ON DELETE CASCADE
);
CREATE INDEX IF NOT EXISTS idx_ai_usage_reservations_expiry ON ai_usage_reservations(user_id,feature,usage_date,status,expires_at);
