-- Private, account-scoped notes attached to individual flap atlas entries.
CREATE TABLE IF NOT EXISTS flap_notes (
  user_id TEXT NOT NULL,
  flap_id TEXT NOT NULL CHECK(length(flap_id) BETWEEN 1 AND 100),
  note_text TEXT NOT NULL DEFAULT '' CHECK(length(note_text) <= 10000),
  created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,
  updated_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (user_id, flap_id),
  FOREIGN KEY (user_id) REFERENCES user(id) ON DELETE CASCADE
);
CREATE INDEX IF NOT EXISTS idx_flap_notes_user_updated ON flap_notes(user_id, updated_at DESC);
