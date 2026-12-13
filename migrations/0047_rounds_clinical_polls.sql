CREATE TABLE IF NOT EXISTS post_polls (
  id TEXT PRIMARY KEY NOT NULL,
  post_id TEXT NOT NULL UNIQUE,
  question TEXT NOT NULL CHECK(length(question) BETWEEN 8 AND 300),
  allows_multiple INTEGER NOT NULL DEFAULT 0 CHECK(allows_multiple IN (0,1)),
  closes_at TEXT,
  created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (post_id) REFERENCES social_posts(id) ON DELETE CASCADE
);

CREATE TABLE IF NOT EXISTS post_poll_options (
  id TEXT PRIMARY KEY NOT NULL,
  poll_id TEXT NOT NULL,
  option_text TEXT NOT NULL CHECK(length(option_text) BETWEEN 1 AND 100),
  position INTEGER NOT NULL CHECK(position BETWEEN 0 AND 5),
  created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,
  UNIQUE (poll_id,id),
  UNIQUE (poll_id,position),
  FOREIGN KEY (poll_id) REFERENCES post_polls(id) ON DELETE CASCADE
);

CREATE TABLE IF NOT EXISTS post_poll_votes (
  poll_id TEXT NOT NULL,
  option_id TEXT NOT NULL,
  user_id TEXT NOT NULL,
  created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (poll_id,user_id,option_id),
  FOREIGN KEY (poll_id,option_id) REFERENCES post_poll_options(poll_id,id) ON DELETE CASCADE,
  FOREIGN KEY (user_id) REFERENCES user(id) ON DELETE CASCADE
);

CREATE INDEX IF NOT EXISTS idx_post_poll_options_order ON post_poll_options(poll_id,position);
CREATE INDEX IF NOT EXISTS idx_post_poll_votes_option ON post_poll_votes(poll_id,option_id);
CREATE INDEX IF NOT EXISTS idx_post_poll_votes_user ON post_poll_votes(user_id,poll_id);
