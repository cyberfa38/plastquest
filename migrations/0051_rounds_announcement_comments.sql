-- Text-only discussion threads for official Rounds announcements.
CREATE TABLE IF NOT EXISTS rounds_announcement_comments (
 id TEXT PRIMARY KEY,
 announcement_id TEXT NOT NULL REFERENCES rounds_announcements(id) ON DELETE CASCADE,
 author_id TEXT NOT NULL,
 body TEXT NOT NULL CHECK(length(body) BETWEEN 1 AND 2000),
 created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,
 updated_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,
 deleted_at TEXT
);
CREATE INDEX IF NOT EXISTS idx_rounds_announcement_comments_feed ON rounds_announcement_comments(announcement_id,deleted_at,created_at);
