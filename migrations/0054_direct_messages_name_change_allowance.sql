-- Private one-to-one messaging for connected members and a two-change display-name allowance.
PRAGMA foreign_keys = ON;

ALTER TABLE member_profiles ADD COLUMN name_change_count INTEGER NOT NULL DEFAULT 0 CHECK(name_change_count BETWEEN 0 AND 2);
UPDATE member_profiles SET name_change_count=CASE WHEN name_change_used=1 THEN 1 ELSE 0 END;

CREATE TABLE IF NOT EXISTS direct_conversations (
  id TEXT PRIMARY KEY,
  user_low TEXT NOT NULL REFERENCES member_profiles(user_id) ON DELETE CASCADE,
  user_high TEXT NOT NULL REFERENCES member_profiles(user_id) ON DELETE CASCADE,
  created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,
  updated_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,
  CHECK(user_low < user_high),
  UNIQUE(user_low,user_high)
);
CREATE INDEX IF NOT EXISTS idx_direct_conversations_low ON direct_conversations(user_low,updated_at DESC);
CREATE INDEX IF NOT EXISTS idx_direct_conversations_high ON direct_conversations(user_high,updated_at DESC);

CREATE TABLE IF NOT EXISTS direct_messages (
  id TEXT PRIMARY KEY,
  conversation_id TEXT NOT NULL REFERENCES direct_conversations(id) ON DELETE CASCADE,
  sender_id TEXT NOT NULL REFERENCES member_profiles(user_id) ON DELETE CASCADE,
  recipient_id TEXT NOT NULL REFERENCES member_profiles(user_id) ON DELETE CASCADE,
  body TEXT NOT NULL CHECK(length(body) BETWEEN 1 AND 2000),
  created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,
  read_at TEXT,
  deleted_at TEXT,
  CHECK(sender_id <> recipient_id)
);
CREATE INDEX IF NOT EXISTS idx_direct_messages_conversation ON direct_messages(conversation_id,created_at DESC,id DESC);
CREATE INDEX IF NOT EXISTS idx_direct_messages_inbox ON direct_messages(recipient_id,read_at,created_at DESC);
