-- Study Room visual blocks and independently versioned image assets.
-- Additive and safe to re-apply; R2 remains optional until the account bucket is provisioned.
CREATE TABLE IF NOT EXISTS study_room_visuals (
  id TEXT PRIMARY KEY,
  lesson_id TEXT,
  section_id TEXT,
  question_id TEXT,
  placement TEXT NOT NULL CHECK (placement IN ('after-intro','after-bullets','after-table','before-checkpoint','question')),
  category TEXT NOT NULL CHECK (category IN ('anatomy','surgical-technique','classification','algorithm','mechanism','clinical-case')),
  mode TEXT NOT NULL CHECK (mode IN ('static-zoom','hotspots','layers','sequence','before-after')),
  title_json TEXT NOT NULL DEFAULT '{}' CHECK (json_valid(title_json)),
  caption_json TEXT CHECK (caption_json IS NULL OR json_valid(caption_json)),
  objective_json TEXT CHECK (objective_json IS NULL OR json_valid(objective_json)),
  provenance TEXT NOT NULL CHECK (provenance IN ('source-supported','verified-research','editorial-teaching','awaiting-clinical-review')),
  source_ids_json TEXT NOT NULL DEFAULT '[]' CHECK (json_valid(source_ids_json)),
  version INTEGER NOT NULL DEFAULT 1 CHECK (version > 0),
  status TEXT NOT NULL DEFAULT 'draft' CHECK (status IN ('draft','needs_review','approved','revoked')),
  created_by TEXT,
  created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,
  updated_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,
  CHECK ((lesson_id IS NOT NULL AND length(trim(lesson_id)) > 0) OR (question_id IS NOT NULL AND length(trim(question_id)) > 0))
);
CREATE INDEX IF NOT EXISTS idx_study_room_visuals_lesson_status ON study_room_visuals(lesson_id,status,placement);
CREATE INDEX IF NOT EXISTS idx_study_room_visuals_question_status ON study_room_visuals(question_id,status);

CREATE TABLE IF NOT EXISTS study_room_visual_assets (
  id TEXT PRIMARY KEY,
  visual_id TEXT NOT NULL REFERENCES study_room_visuals(id) ON DELETE CASCADE,
  role TEXT NOT NULL CHECK (role IN ('primary','secondary','layer','step')),
  sort_order INTEGER NOT NULL DEFAULT 0,
  r2_key TEXT NOT NULL UNIQUE,
  approved_r2_key TEXT UNIQUE,
  sha256 TEXT NOT NULL CHECK (length(sha256)=64),
  width INTEGER NOT NULL CHECK (width > 0 AND width <= 2400),
  height INTEGER NOT NULL CHECK (height > 0 AND height <= 2400),
  alt_json TEXT NOT NULL DEFAULT '{}' CHECK (json_valid(alt_json)),
  label_json TEXT CHECK (label_json IS NULL OR json_valid(label_json)),
  description_json TEXT CHECK (description_json IS NULL OR json_valid(description_json)),
  default_visible INTEGER NOT NULL DEFAULT 1 CHECK (default_visible IN (0,1)),
  is_ai_generated INTEGER NOT NULL DEFAULT 1 CHECK (is_ai_generated IN (0,1)),
  byte_size INTEGER NOT NULL DEFAULT 0 CHECK (byte_size >= 0 AND byte_size <= 512000),
  created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,
  updated_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,
  UNIQUE(id,visual_id)
);
CREATE INDEX IF NOT EXISTS idx_study_room_visual_assets_visual ON study_room_visual_assets(visual_id,sort_order);

CREATE TABLE IF NOT EXISTS study_room_visual_hotspots (
  id TEXT PRIMARY KEY,
  visual_id TEXT NOT NULL REFERENCES study_room_visuals(id) ON DELETE CASCADE,
  asset_id TEXT,
  x_percent REAL NOT NULL CHECK (x_percent >= 0 AND x_percent <= 100),
  y_percent REAL NOT NULL CHECK (y_percent >= 0 AND y_percent <= 100),
  emphasis TEXT NOT NULL DEFAULT 'default' CHECK (emphasis IN ('default','vascular','nerve','danger-zone')),
  label_json TEXT NOT NULL DEFAULT '{}' CHECK (json_valid(label_json)),
  description_json TEXT NOT NULL DEFAULT '{}' CHECK (json_valid(description_json)),
  pearl_json TEXT CHECK (pearl_json IS NULL OR json_valid(pearl_json)),
  sort_order INTEGER NOT NULL DEFAULT 0,
  created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,
  updated_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY(asset_id,visual_id) REFERENCES study_room_visual_assets(id,visual_id) ON DELETE CASCADE
);
CREATE INDEX IF NOT EXISTS idx_study_room_visual_hotspots_visual ON study_room_visual_hotspots(visual_id,asset_id,sort_order);

CREATE TABLE IF NOT EXISTS study_room_visual_reviews (
  id TEXT PRIMARY KEY,
  visual_id TEXT NOT NULL REFERENCES study_room_visuals(id) ON DELETE CASCADE,
  version INTEGER NOT NULL,
  reviewer_user_id TEXT NOT NULL,
  decision TEXT NOT NULL CHECK (decision IN ('approved','rejected','revoked')),
  notes TEXT,
  manifest_sha256 TEXT NOT NULL CHECK (length(manifest_sha256)=64),
  reviewed_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP
);
CREATE INDEX IF NOT EXISTS idx_study_room_visual_reviews_visual ON study_room_visual_reviews(visual_id,reviewed_at DESC);

CREATE TABLE IF NOT EXISTS study_room_visual_audit_log (
  id TEXT PRIMARY KEY,
  visual_id TEXT REFERENCES study_room_visuals(id) ON DELETE SET NULL,
  asset_id TEXT REFERENCES study_room_visual_assets(id) ON DELETE SET NULL,
  actor_user_id TEXT,
  action TEXT NOT NULL CHECK (action IN ('created','uploaded','updated','approved','rejected','revoked','asset_deleted')),
  details_json TEXT NOT NULL DEFAULT '{}' CHECK (json_valid(details_json)),
  created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP
);
CREATE INDEX IF NOT EXISTS idx_study_room_visual_audit_visual ON study_room_visual_audit_log(visual_id,created_at DESC);
