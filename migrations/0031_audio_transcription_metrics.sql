-- Privacy-safe operational telemetry for Whisper voice transcription.
-- Never store user IDs, audio bytes, transcripts, prompts or clinical content.
CREATE TABLE IF NOT EXISTS audio_transcription_metrics (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  day TEXT NOT NULL,
  model TEXT NOT NULL,
  outcome TEXT NOT NULL CHECK(outcome IN ('success','failure')),
  category TEXT NOT NULL,
  provider_ms INTEGER NOT NULL DEFAULT 0,
  upload_bytes INTEGER NOT NULL DEFAULT 0,
  fallback_used INTEGER NOT NULL DEFAULT 0 CHECK(fallback_used IN (0,1)),
  created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP
);
CREATE INDEX IF NOT EXISTS idx_audio_transcription_metrics_day
  ON audio_transcription_metrics(day, outcome);
CREATE INDEX IF NOT EXISTS idx_audio_transcription_metrics_recent
  ON audio_transcription_metrics(id DESC);
