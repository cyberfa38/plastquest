-- Keep source-catalogue activity separate from editorial verification status.
ALTER TABLE institutions ADD COLUMN catalogue_active INTEGER NOT NULL DEFAULT 1 CHECK(catalogue_active IN (0,1));
ALTER TABLE institutions ADD COLUMN source_snapshot_id TEXT;
CREATE INDEX IF NOT EXISTS idx_institutions_active_search ON institutions(catalogue_active,verification_status,institution_type,country_code,normalized_name);
