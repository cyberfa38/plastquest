-- Support indexed, case-insensitive prefix lookups for institution typeahead.
-- Substring scans over the full catalogue on each keystroke exhausted D1 row-read quota.
CREATE INDEX IF NOT EXISTS idx_institutions_active_prefix
  ON institutions(catalogue_active,verification_status,institution_type,country_code,normalized_name COLLATE NOCASE);
CREATE INDEX IF NOT EXISTS idx_institution_aliases_prefix
  ON institution_aliases(institution_id,normalized_alias COLLATE NOCASE);
