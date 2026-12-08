ALTER TABLE member_profiles ADD COLUMN analytics_consent INTEGER NOT NULL DEFAULT 0 CHECK (analytics_consent IN (0,1));
ALTER TABLE member_profiles ADD COLUMN analytics_consent_updated_at TEXT;
