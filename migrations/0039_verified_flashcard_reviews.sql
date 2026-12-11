-- Server-recorded flashcard reviews and one-time daily recall rewards.
PRAGMA foreign_keys = ON;

CREATE TABLE IF NOT EXISTS verified_flashcard_reviews (
  id TEXT PRIMARY KEY,
  user_id TEXT NOT NULL REFERENCES member_profiles(user_id) ON DELETE CASCADE,
  card_id TEXT NOT NULL,
  rating TEXT NOT NULL CHECK(rating IN ('again','hard','good','easy')),
  reviewed_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS verified_flashcard_daily_rewards (
  user_id TEXT NOT NULL REFERENCES member_profiles(user_id) ON DELETE CASCADE,
  card_id TEXT NOT NULL,
  review_day TEXT NOT NULL,
  xp_amount INTEGER NOT NULL DEFAULT 1 CHECK(xp_amount IN (0,1)),
  created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY(user_id,card_id,review_day)
);

CREATE INDEX IF NOT EXISTS idx_verified_flashcard_reviews_user_time
  ON verified_flashcard_reviews(user_id,reviewed_at DESC);
