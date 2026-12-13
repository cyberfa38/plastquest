-- Extend question posts into a broader professional forum without rebuilding social_posts.
ALTER TABLE social_posts ADD COLUMN discussion_category TEXT NOT NULL DEFAULT 'clinical'
  CHECK (discussion_category IN ('clinical','general','exam','career','education','conference'));
CREATE INDEX IF NOT EXISTS idx_social_posts_discussion_category
  ON social_posts(discussion_category,moderation_status,deleted_at,created_at DESC,id DESC);
