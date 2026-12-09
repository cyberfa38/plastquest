ALTER TABLE member_profiles ADD COLUMN name_change_used INTEGER NOT NULL DEFAULT 0 CHECK(name_change_used IN (0,1));
