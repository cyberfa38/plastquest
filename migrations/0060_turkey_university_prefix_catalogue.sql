-- Add high-priority Turkish university records and aliases for short-prefix typeahead.
-- Names verified against official university websites and ULAKBIM directory.
INSERT OR IGNORE INTO institutions
  (id,institution_type,country_code,country_name,official_name,normalized_name,source_name,source_url,source_record_id,verification_status,last_verified_at)
VALUES
  ('tr-uni-mersin','university','TR','Türkiye','Mersin Üniversitesi','mersin üniversitesi','ULAKBIM','https://veri.ulakbim.gov.tr/universiteler','mersin-university','verified',CURRENT_TIMESTAMP),
  ('tr-uni-iuc','university','TR','Türkiye','İstanbul Üniversitesi-Cerrahpaşa','istanbul üniversitesi-cerrahpaşa','official-curated','https://www.iuc.edu.tr/','istanbul-universitesi-cerrahpasa','verified',CURRENT_TIMESTAMP);

INSERT OR IGNORE INTO institution_aliases(id,institution_id,alias,normalized_alias,language_code) VALUES
  ('tr-mersin-a1','tr-uni-mersin','Mersin University','mersin university','en'),
  ('tr-mersin-a2','tr-uni-mersin','MÜ','mü','tr'),
  ('tr-iuc-a1','tr-uni-iuc','Cerrahpaşa Üniversitesi','cerrahpaşa üniversitesi','tr'),
  ('tr-iuc-a2','tr-uni-iuc','İstanbul Üniversitesi Cerrahpaşa','istanbul üniversitesi cerrahpaşa','tr'),
  ('tr-iuc-a3','tr-uni-iuc','Istanbul University-Cerrahpasa','istanbul university-cerrahpasa','en'),
  ('tr-iuc-a4','tr-uni-iuc','Cerrahpaşa','cerrahpaşa','tr'),
  ('tr-iuc-a5','tr-uni-iuc','Cerrahpasa','cerrahpasa','tr');

INSERT OR IGNORE INTO institution_academic_units
  (id,institution_id,unit_name,normalized_name,unit_type,source_name,source_url,source_record_id,verification_status,last_verified_at)
VALUES
  ('tr-iuc-fac-cerrahpasa-tip','tr-uni-iuc','Cerrahpaşa Tıp Fakültesi','cerrahpaşa tıp fakültesi','faculty','İstanbul Üniversitesi-Cerrahpaşa','https://cerrahpasatiptanitim.iuc.edu.tr/','cerrahpasa-tip-fakultesi','verified',CURRENT_TIMESTAMP);
