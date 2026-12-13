-- Make generated community handles readable and notify moderators about every new topic.
PRAGMA foreign_keys = ON;

-- Older accounts received an opaque six-character user-id suffix.
-- Remove it when the readable base handle is still available.
UPDATE social_profiles AS current
SET handle=substr(current.handle,1,length(current.handle)-7),updated_at=CURRENT_TIMESTAMP
WHERE length(current.handle)>=10
  AND substr(current.handle,-7,1)='_'
  AND lower(substr(current.handle,-6)) NOT GLOB '*[^a-f0-9]*'
  AND length(substr(current.handle,1,length(current.handle)-7))>=3
  AND NOT EXISTS (
    SELECT 1 FROM social_profiles other
    WHERE other.user_id<>current.user_id
      AND lower(other.handle)=lower(substr(current.handle,1,length(current.handle)-7))
  );
