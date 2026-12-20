-- Support indexed, case-insensitive prefix lookups for institutions and aliases.
-- Substring scans over the full catalogue on each keystroke exhausted D1 row-read quota.
CREATE INDEX IF NOT EXISTS idx_institutions_active_prefix
  ON institutions(catalogue_active,verification_status,institution_type,country_code,normalized_name COLLATE NOCASE);
CREATE INDEX IF NOT EXISTS idx_institutions_active_prefix_global
  ON institutions(catalogue_active,verification_status,institution_type,normalized_name COLLATE NOCASE);

-- Alias lookup is driven by the typed prefix, so the prefix column must lead the index.
CREATE INDEX IF NOT EXISTS idx_institution_aliases_prefix
  ON institution_aliases(normalized_alias COLLATE NOCASE,institution_id);

-- Make every meaningful word in an official name searchable from its beginning.
-- This preserves searches such as "Medipol" for "İstanbul Medipol Üniversitesi"
-- without reverting to a leading-wildcard scan over the institutions table.
WITH RECURSIVE name_tokens(institution_id,remaining,token) AS (
  SELECT id, COALESCE(normalized_name,'') || ' ', ''
  FROM institutions
  WHERE catalogue_active=1 AND verification_status='verified'
  UNION ALL
  SELECT institution_id,
         substr(remaining,instr(remaining,' ')+1),
         trim(substr(remaining,1,instr(remaining,' ')-1))
  FROM name_tokens
  WHERE instr(remaining,' ')>0
)
INSERT OR IGNORE INTO institution_aliases
  (id,institution_id,alias,normalized_alias,language_code)
SELECT
  'search-token:' || institution_id || ':' || token,
  institution_id,
  token,
  token,
  NULL
FROM name_tokens
WHERE length(token)>=3
  AND token NOT IN ('universitesi','university','universitat','universite','università');
