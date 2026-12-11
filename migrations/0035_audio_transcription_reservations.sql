-- Daily committed usage plus leased in-flight reservations for audio transcription.
-- Legacy usage rows remain compatible; reservations reference the auth user so deletion cascades.
CREATE TABLE IF NOT EXISTS audio_transcription_usage (
  user_id TEXT NOT NULL,
  usage_date TEXT NOT NULL,
  count INTEGER NOT NULL DEFAULT 0,
  updated_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY(user_id, usage_date)
);

CREATE TABLE IF NOT EXISTS audio_transcription_reservations (
  id TEXT PRIMARY KEY,
  user_id TEXT NOT NULL,
  usage_date TEXT NOT NULL,
  status TEXT NOT NULL CHECK(status IN ('reserved','committed','released','expired')),
  expires_at TEXT NOT NULL,
  created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY(user_id) REFERENCES user(id) ON DELETE CASCADE
);

CREATE INDEX IF NOT EXISTS idx_audio_transcription_reservations_user_day_status
  ON audio_transcription_reservations(user_id, usage_date, status, expires_at);
