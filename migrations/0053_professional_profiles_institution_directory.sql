-- Professional profile fields and a source-aware institution directory for Community discovery.
PRAGMA foreign_keys = ON;

ALTER TABLE member_profiles ADD COLUMN country_name TEXT;
ALTER TABLE member_profiles ADD COLUMN university_name TEXT;
ALTER TABLE member_profiles ADD COLUMN current_institution_name TEXT;
ALTER TABLE member_profiles ADD COLUMN professional_profile_public INTEGER NOT NULL DEFAULT 1 CHECK(professional_profile_public IN (0,1));
ALTER TABLE member_profiles ADD COLUMN show_country INTEGER NOT NULL DEFAULT 0 CHECK(show_country IN (0,1));
ALTER TABLE member_profiles ADD COLUMN show_university INTEGER NOT NULL DEFAULT 0 CHECK(show_university IN (0,1));
ALTER TABLE member_profiles ADD COLUMN show_institution INTEGER NOT NULL DEFAULT 0 CHECK(show_institution IN (0,1));

CREATE TABLE IF NOT EXISTS institutions (
  id TEXT PRIMARY KEY,
  institution_type TEXT NOT NULL CHECK(institution_type IN ('university','hospital','clinic','research')),
  country_code TEXT,
  country_name TEXT,
  official_name TEXT NOT NULL,
  normalized_name TEXT NOT NULL,
  source_name TEXT NOT NULL,
  source_url TEXT,
  source_record_id TEXT,
  verification_status TEXT NOT NULL DEFAULT 'pending' CHECK(verification_status IN ('pending','verified','rejected')),
  last_verified_at TEXT,
  created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,
  updated_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,
  UNIQUE(source_name,source_record_id)
);
CREATE INDEX IF NOT EXISTS idx_institutions_search ON institutions(verification_status,institution_type,country_code,normalized_name);
CREATE INDEX IF NOT EXISTS idx_institutions_country ON institutions(country_code,institution_type,verification_status);

CREATE TABLE IF NOT EXISTS institution_aliases (
  id TEXT PRIMARY KEY,
  institution_id TEXT NOT NULL REFERENCES institutions(id) ON DELETE CASCADE,
  alias TEXT NOT NULL,
  normalized_alias TEXT NOT NULL,
  language_code TEXT,
  created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,
  UNIQUE(institution_id,normalized_alias)
);
CREATE INDEX IF NOT EXISTS idx_institution_aliases_search ON institution_aliases(normalized_alias);

CREATE TABLE IF NOT EXISTS institution_suggestions (
  id TEXT PRIMARY KEY,
  suggested_by TEXT NOT NULL REFERENCES member_profiles(user_id) ON DELETE CASCADE,
  institution_type TEXT NOT NULL CHECK(institution_type IN ('university','hospital','clinic','research')),
  country_name TEXT,
  institution_name TEXT NOT NULL,
  status TEXT NOT NULL DEFAULT 'pending' CHECK(status IN ('pending','approved','rejected')),
  created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,
  reviewed_at TEXT
);
CREATE INDEX IF NOT EXISTS idx_institution_suggestions_status ON institution_suggestions(status,created_at);
