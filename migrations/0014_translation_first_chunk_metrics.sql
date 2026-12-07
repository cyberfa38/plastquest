-- Extend aggregate translation telemetry with first-visible-chunk latency and
-- partial-completion counts. No user or translation content is stored.
ALTER TABLE translation_performance_daily ADD COLUMN first_chunk_ms_sum INTEGER NOT NULL DEFAULT 0;
ALTER TABLE translation_performance_daily ADD COLUMN first_chunk_samples INTEGER NOT NULL DEFAULT 0;
ALTER TABLE translation_performance_daily ADD COLUMN max_first_chunk_ms INTEGER NOT NULL DEFAULT 0;
ALTER TABLE translation_performance_daily ADD COLUMN chunks_sum INTEGER NOT NULL DEFAULT 0;
ALTER TABLE translation_performance_daily ADD COLUMN failed_chunks_sum INTEGER NOT NULL DEFAULT 0;
