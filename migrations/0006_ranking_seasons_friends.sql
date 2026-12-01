-- PLASTQUEST competitive ranking: public leaderboard opt-in, friendship graph and season-safe XP ledger.
PRAGMA foreign_keys = ON;
ALTER TABLE member_profiles ADD COLUMN ranking_public INTEGER NOT NULL DEFAULT 1 CHECK(ranking_public IN (0,1));
CREATE TABLE IF NOT EXISTS member_friends (
  user_id TEXT NOT NULL,
  friend_user_id TEXT NOT NULL,
  status TEXT NOT NULL CHECK(status IN ('pending','accepted','blocked')),
  requested_by TEXT NOT NULL,
  created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,
  updated_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY(user_id,friend_user_id),
  CHECK(user_id <> friend_user_id),
  FOREIGN KEY(user_id) REFERENCES member_profiles(user_id) ON DELETE CASCADE,
  FOREIGN KEY(friend_user_id) REFERENCES member_profiles(user_id) ON DELETE CASCADE
);
CREATE INDEX IF NOT EXISTS idx_member_friends_user_status ON member_friends(user_id,status);
CREATE TABLE IF NOT EXISTS ranking_seasons (
  id TEXT PRIMARY KEY,
  season_type TEXT NOT NULL CHECK(season_type IN ('weekly','monthly')),
  starts_at TEXT NOT NULL,
  ends_at TEXT NOT NULL,
  created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP
);
CREATE INDEX IF NOT EXISTS idx_ranking_seasons_type_dates ON ranking_seasons(season_type,starts_at,ends_at);
