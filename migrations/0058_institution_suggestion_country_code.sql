-- Preserve ISO country codes on member institution suggestions so approved entries are searchable by country.
ALTER TABLE institution_suggestions ADD COLUMN country_code TEXT;
