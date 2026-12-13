-- PLASTQUEST Rounds v1: text-only professional community.
-- No patient images, video, media storage or upload pipeline is part of this release.
PRAGMA foreign_keys = ON;

CREATE TABLE IF NOT EXISTS specialty_categories (
  id TEXT PRIMARY KEY,
  slug TEXT NOT NULL UNIQUE,
  label TEXT NOT NULL,
  curriculum_domain_id TEXT,
  sort_order INTEGER NOT NULL DEFAULT 0,
  is_active INTEGER NOT NULL DEFAULT 1 CHECK (is_active IN (0,1)),
  created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP
);

INSERT OR IGNORE INTO specialty_categories (id,slug,label,sort_order) VALUES
  ('reconstructive','reconstructive','Reconstructive Surgery',10),
  ('breast','breast','Breast Surgery',20),
  ('hand','hand','Hand Surgery',30),
  ('craniofacial','craniofacial','Craniofacial Surgery',40),
  ('burns','burns','Burns',50),
  ('aesthetic','aesthetic','Aesthetic Surgery',60),
  ('congenital','congenital','Congenital Surgery',70),
  ('lower-limb','lower-limb','Lower Limb Reconstruction',80),
  ('head-neck','head-neck','Head & Neck Reconstruction',90);

CREATE TABLE IF NOT EXISTS social_profiles (
  user_id TEXT PRIMARY KEY NOT NULL,
  handle TEXT NOT NULL COLLATE NOCASE UNIQUE
    CHECK (length(handle) BETWEEN 3 AND 24 AND handle NOT GLOB '*[^a-zA-Z0-9_]*'),
  bio TEXT NOT NULL DEFAULT '' CHECK (length(bio) <= 280),
  country_code TEXT CHECK (country_code IS NULL OR (length(country_code)=2 AND country_code=upper(country_code))),
  seniority TEXT NOT NULL DEFAULT 'resident'
    CHECK (seniority IN ('student','resident','specialist','consultant','other')),
  account_status TEXT NOT NULL DEFAULT 'active' CHECK (account_status IN ('active','restricted','suspended')),
  specialty_category_id TEXT,
  created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,
  updated_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (user_id) REFERENCES user(id) ON DELETE CASCADE,
  FOREIGN KEY (specialty_category_id) REFERENCES specialty_categories(id) ON DELETE SET NULL
);
CREATE INDEX IF NOT EXISTS idx_social_profiles_specialty ON social_profiles(specialty_category_id,seniority);

CREATE TABLE IF NOT EXISTS social_posts (
  id TEXT PRIMARY KEY NOT NULL,
  author_id TEXT NOT NULL,
  post_type TEXT NOT NULL CHECK (post_type IN ('case','technique','complication','question')),
  title TEXT NOT NULL CHECK (length(title) BETWEEN 5 AND 160),
  clinical_summary TEXT NOT NULL CHECK (length(clinical_summary) BETWEEN 20 AND 4000),
  approach TEXT NOT NULL DEFAULT '' CHECK (length(approach) <= 4000),
  outcome TEXT NOT NULL DEFAULT '' CHECK (length(outcome) <= 2000),
  clinical_question TEXT NOT NULL DEFAULT '' CHECK (length(clinical_question) <= 1200),
  anatomical_region TEXT NOT NULL CHECK (length(anatomical_region) BETWEEN 2 AND 80),
  pathology TEXT NOT NULL DEFAULT '' CHECK (length(pathology) <= 120),
  flap_method TEXT NOT NULL DEFAULT '' CHECK (length(flap_method) <= 120),
  specialty_category_id TEXT,
  age_range TEXT CHECK (age_range IS NULL OR age_range IN ('0-17','18-29','30-49','50-69','70+')),
  sex TEXT CHECK (sex IS NULL OR sex IN ('female','male','intersex','unknown')),
  privacy_attestation_version TEXT NOT NULL CHECK (length(privacy_attestation_version) BETWEEN 1 AND 40),
  moderation_status TEXT NOT NULL DEFAULT 'visible' CHECK (moderation_status IN ('visible','hidden','removed')),
  created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,
  updated_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,
  deleted_at TEXT,
  FOREIGN KEY (author_id) REFERENCES user(id) ON DELETE CASCADE,
  FOREIGN KEY (specialty_category_id) REFERENCES specialty_categories(id) ON DELETE SET NULL
);
CREATE INDEX IF NOT EXISTS idx_social_posts_feed ON social_posts(moderation_status,deleted_at,created_at DESC,id DESC);
CREATE INDEX IF NOT EXISTS idx_social_posts_author ON social_posts(author_id,created_at DESC,id DESC);
CREATE INDEX IF NOT EXISTS idx_social_posts_region ON social_posts(anatomical_region,created_at DESC,id DESC);
CREATE INDEX IF NOT EXISTS idx_social_posts_specialty ON social_posts(specialty_category_id,created_at DESC,id DESC);
CREATE INDEX IF NOT EXISTS idx_social_posts_flap ON social_posts(flap_method,created_at DESC,id DESC);

CREATE TABLE IF NOT EXISTS post_comments (
  id TEXT PRIMARY KEY NOT NULL,
  post_id TEXT NOT NULL,
  author_id TEXT NOT NULL,
  parent_comment_id TEXT,
  body TEXT NOT NULL CHECK (length(body) BETWEEN 1 AND 2000),
  privacy_attestation_version TEXT NOT NULL CHECK (length(privacy_attestation_version) BETWEEN 1 AND 40),
  moderation_status TEXT NOT NULL DEFAULT 'visible' CHECK (moderation_status IN ('visible','hidden','removed')),
  created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,
  updated_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,
  deleted_at TEXT,
  UNIQUE (post_id,id),
  CHECK (parent_comment_id IS NULL OR parent_comment_id <> id),
  FOREIGN KEY (post_id) REFERENCES social_posts(id) ON DELETE CASCADE,
  FOREIGN KEY (author_id) REFERENCES user(id) ON DELETE CASCADE,
  FOREIGN KEY (post_id,parent_comment_id) REFERENCES post_comments(post_id,id) ON DELETE CASCADE
);
CREATE INDEX IF NOT EXISTS idx_post_comments_thread ON post_comments(post_id,moderation_status,deleted_at,created_at,id);
CREATE INDEX IF NOT EXISTS idx_post_comments_author ON post_comments(author_id,created_at DESC);

CREATE TABLE IF NOT EXISTS post_reactions (
  post_id TEXT NOT NULL,
  user_id TEXT NOT NULL,
  reaction_type TEXT NOT NULL CHECK (reaction_type IN ('like','insightful','clinical_pearl')),
  created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (post_id,user_id),
  FOREIGN KEY (post_id) REFERENCES social_posts(id) ON DELETE CASCADE,
  FOREIGN KEY (user_id) REFERENCES user(id) ON DELETE CASCADE
);
CREATE INDEX IF NOT EXISTS idx_post_reactions_user ON post_reactions(user_id,created_at DESC);

CREATE TABLE IF NOT EXISTS comment_reactions (
  comment_id TEXT NOT NULL,
  user_id TEXT NOT NULL,
  reaction_type TEXT NOT NULL CHECK (reaction_type IN ('like','insightful','clinical_pearl')),
  created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (comment_id,user_id),
  FOREIGN KEY (comment_id) REFERENCES post_comments(id) ON DELETE CASCADE,
  FOREIGN KEY (user_id) REFERENCES user(id) ON DELETE CASCADE
);
CREATE INDEX IF NOT EXISTS idx_comment_reactions_user ON comment_reactions(user_id,created_at DESC);

CREATE TABLE IF NOT EXISTS user_follows (
  follower_id TEXT NOT NULL,
  followed_id TEXT NOT NULL,
  created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (follower_id,followed_id),
  CHECK (follower_id <> followed_id),
  FOREIGN KEY (follower_id) REFERENCES user(id) ON DELETE CASCADE,
  FOREIGN KEY (followed_id) REFERENCES user(id) ON DELETE CASCADE
);
CREATE INDEX IF NOT EXISTS idx_user_follows_followed ON user_follows(followed_id,created_at DESC);

CREATE TABLE IF NOT EXISTS user_blocks (
  blocker_id TEXT NOT NULL,
  blocked_id TEXT NOT NULL,
  created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (blocker_id,blocked_id),
  CHECK (blocker_id <> blocked_id),
  FOREIGN KEY (blocker_id) REFERENCES user(id) ON DELETE CASCADE,
  FOREIGN KEY (blocked_id) REFERENCES user(id) ON DELETE CASCADE
);
CREATE INDEX IF NOT EXISTS idx_user_blocks_blocked ON user_blocks(blocked_id,blocker_id);

CREATE TABLE IF NOT EXISTS post_bookmarks (
  user_id TEXT NOT NULL,
  post_id TEXT NOT NULL,
  created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (user_id,post_id),
  FOREIGN KEY (user_id) REFERENCES user(id) ON DELETE CASCADE,
  FOREIGN KEY (post_id) REFERENCES social_posts(id) ON DELETE CASCADE
);
CREATE INDEX IF NOT EXISTS idx_post_bookmarks_user ON post_bookmarks(user_id,created_at DESC);

CREATE TABLE IF NOT EXISTS post_reports (
  id TEXT PRIMARY KEY NOT NULL,
  reporter_id TEXT,
  post_id TEXT,
  comment_id TEXT,
  reported_user_id TEXT,
  reason TEXT NOT NULL CHECK (reason IN ('patient_information','harassment','misinformation','spam','other')),
  details TEXT NOT NULL DEFAULT '' CHECK (length(details) <= 1000),
  status TEXT NOT NULL DEFAULT 'open' CHECK (status IN ('open','reviewing','resolved','dismissed')),
  created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,
  reviewed_at TEXT,
  reviewer_id TEXT,
  CHECK (
    (CASE WHEN post_id IS NOT NULL THEN 1 ELSE 0 END) +
    (CASE WHEN comment_id IS NOT NULL THEN 1 ELSE 0 END) +
    (CASE WHEN reported_user_id IS NOT NULL THEN 1 ELSE 0 END) = 1
  ),
  FOREIGN KEY (reporter_id) REFERENCES user(id) ON DELETE SET NULL,
  FOREIGN KEY (post_id) REFERENCES social_posts(id) ON DELETE CASCADE,
  FOREIGN KEY (comment_id) REFERENCES post_comments(id) ON DELETE CASCADE,
  FOREIGN KEY (reviewer_id) REFERENCES user(id) ON DELETE SET NULL
);
CREATE INDEX IF NOT EXISTS idx_post_reports_status_created ON post_reports(status,created_at DESC);
CREATE INDEX IF NOT EXISTS idx_post_reports_post ON post_reports(post_id,created_at DESC);
CREATE INDEX IF NOT EXISTS idx_post_reports_comment ON post_reports(comment_id,created_at DESC);
CREATE INDEX IF NOT EXISTS idx_post_reports_user ON post_reports(reported_user_id,created_at DESC);
CREATE UNIQUE INDEX IF NOT EXISTS idx_post_reports_unique_post_reporter ON post_reports(reporter_id,post_id) WHERE reporter_id IS NOT NULL AND post_id IS NOT NULL;
CREATE UNIQUE INDEX IF NOT EXISTS idx_post_reports_unique_comment_reporter ON post_reports(reporter_id,comment_id) WHERE reporter_id IS NOT NULL AND comment_id IS NOT NULL;
CREATE UNIQUE INDEX IF NOT EXISTS idx_post_reports_unique_user_reporter ON post_reports(reporter_id,reported_user_id) WHERE reporter_id IS NOT NULL AND reported_user_id IS NOT NULL;

CREATE TABLE IF NOT EXISTS notifications (
  id TEXT PRIMARY KEY NOT NULL,
  recipient_id TEXT NOT NULL,
  actor_id TEXT,
  kind TEXT NOT NULL CHECK (kind IN ('new_follower','new_post','comment','reply','reaction','moderation')),
  post_id TEXT,
  comment_id TEXT,
  payload_json TEXT NOT NULL DEFAULT '{}',
  read_at TEXT,
  created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (recipient_id) REFERENCES user(id) ON DELETE CASCADE,
  FOREIGN KEY (actor_id) REFERENCES user(id) ON DELETE SET NULL,
  FOREIGN KEY (post_id) REFERENCES social_posts(id) ON DELETE SET NULL,
  FOREIGN KEY (comment_id) REFERENCES post_comments(id) ON DELETE SET NULL
);
CREATE INDEX IF NOT EXISTS idx_notifications_recipient_created ON notifications(recipient_id,created_at DESC,id DESC);
CREATE INDEX IF NOT EXISTS idx_notifications_unread ON notifications(recipient_id,read_at,created_at DESC);

CREATE VIRTUAL TABLE IF NOT EXISTS social_posts_fts USING fts5(
  post_id UNINDEXED,
  title,
  clinical_summary,
  anatomical_region,
  pathology,
  flap_method,
  clinical_question,
  tokenize='unicode61'
);

CREATE TRIGGER IF NOT EXISTS social_posts_fts_insert AFTER INSERT ON social_posts BEGIN
  INSERT INTO social_posts_fts(post_id,title,clinical_summary,anatomical_region,pathology,flap_method,clinical_question)
  VALUES(new.id,new.title,new.clinical_summary,new.anatomical_region,new.pathology,new.flap_method,new.clinical_question);
END;
CREATE TRIGGER IF NOT EXISTS social_posts_fts_update AFTER UPDATE ON social_posts BEGIN
  DELETE FROM social_posts_fts WHERE post_id=old.id;
  INSERT INTO social_posts_fts(post_id,title,clinical_summary,anatomical_region,pathology,flap_method,clinical_question)
  VALUES(new.id,new.title,new.clinical_summary,new.anatomical_region,new.pathology,new.flap_method,new.clinical_question);
END;
CREATE TRIGGER IF NOT EXISTS social_posts_fts_delete AFTER DELETE ON social_posts BEGIN
  DELETE FROM social_posts_fts WHERE post_id=old.id;
END;
