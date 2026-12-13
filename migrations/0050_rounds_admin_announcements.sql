-- Official Rounds announcements. Only server-verified admins may publish or delete.
CREATE TABLE IF NOT EXISTS rounds_announcements (
 id TEXT PRIMARY KEY, author_id TEXT NOT NULL,
 title TEXT NOT NULL CHECK(length(title) BETWEEN 5 AND 160),
 body TEXT NOT NULL CHECK(length(body) BETWEEN 10 AND 4000),
 image_url TEXT, link_url TEXT,
 created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,
 updated_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP, deleted_at TEXT
);
CREATE INDEX IF NOT EXISTS idx_rounds_announcements_feed ON rounds_announcements(deleted_at,created_at DESC);
