PRAGMA foreign_keys = ON;
CREATE TABLE IF NOT EXISTS member_reports (
  id TEXT PRIMARY KEY,
  reporter_user_id TEXT NOT NULL,
  reported_user_id TEXT NOT NULL,
  reason TEXT NOT NULL CHECK(reason IN ('harassment','impersonation','inappropriate_name','spam','other')),
  details TEXT NOT NULL DEFAULT '',
  status TEXT NOT NULL DEFAULT 'open' CHECK(status IN ('open','reviewing','resolved','dismissed')),
  created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,
  reviewed_at TEXT,
  CHECK(reporter_user_id <> reported_user_id),
  FOREIGN KEY(reporter_user_id) REFERENCES member_profiles(user_id) ON DELETE CASCADE,
  FOREIGN KEY(reported_user_id) REFERENCES member_profiles(user_id) ON DELETE CASCADE
);
CREATE INDEX IF NOT EXISTS idx_member_reports_status_created ON member_reports(status,created_at);
CREATE INDEX IF NOT EXISTS idx_member_reports_target_created ON member_reports(reported_user_id,created_at);
