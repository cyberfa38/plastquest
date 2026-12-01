PRAGMA foreign_keys = ON;
CREATE TABLE IF NOT EXISTS friend_challenges (
  id TEXT PRIMARY KEY,
  challenger_id TEXT NOT NULL,
  challenged_id TEXT NOT NULL,
  challenge_type TEXT NOT NULL CHECK(challenge_type IN ('case','boss')),
  title TEXT NOT NULL,
  case_id TEXT,
  status TEXT NOT NULL DEFAULT 'pending' CHECK(status IN ('pending','active','completed','expired')),
  expires_at TEXT NOT NULL,
  accepted_at TEXT,
  challenger_score INTEGER,
  challenger_max INTEGER,
  challenged_score INTEGER,
  challenged_max INTEGER,
  created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,
  CHECK(challenger_id <> challenged_id),
  FOREIGN KEY(challenger_id) REFERENCES member_profiles(user_id) ON DELETE CASCADE,
  FOREIGN KEY(challenged_id) REFERENCES member_profiles(user_id) ON DELETE CASCADE
);
CREATE INDEX IF NOT EXISTS idx_friend_challenges_users ON friend_challenges(challenger_id,challenged_id,status);
