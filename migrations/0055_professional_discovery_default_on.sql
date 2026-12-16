-- Default professional profile discovery to on for existing and newly created members.
-- Members can opt out at any time; field-level visibility remains independently controlled.
PRAGMA foreign_keys = ON;

UPDATE member_profiles
SET professional_profile_public = 1,
    updated_at = CURRENT_TIMESTAMP
WHERE professional_profile_public = 0;

CREATE TRIGGER IF NOT EXISTS member_profiles_default_professional_discovery
AFTER INSERT ON member_profiles
WHEN NEW.professional_profile_public = 0
BEGIN
  UPDATE member_profiles
  SET professional_profile_public = 1
  WHERE user_id = NEW.user_id;
END;
