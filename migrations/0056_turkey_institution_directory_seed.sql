-- Bootstrap a verified Turkish academic centre and its common search aliases.
-- The wider Turkey catalogue will be imported from official institution registries.
INSERT OR IGNORE INTO institutions
  (id,institution_type,country_code,country_name,official_name,normalized_name,source_name,source_url,source_record_id,verification_status,last_verified_at)
VALUES
  ('tr-uni-beun','university','TR','Türkiye','Zonguldak Bülent Ecevit University','zonguldak bülent ecevit university','official-curated','https://www.beun.edu.tr/','beun-university','verified',CURRENT_TIMESTAMP),
  ('tr-hosp-beun','hospital','TR','Türkiye','Zonguldak Bülent Ecevit University Hospital','zonguldak bülent ecevit university hospital','official-curated','https://hastane.beun.edu.tr/','beun-hospital','verified',CURRENT_TIMESTAMP);

INSERT OR IGNORE INTO institution_aliases(id,institution_id,alias,normalized_alias,language_code) VALUES
  ('tr-beun-u-a1','tr-uni-beun','Bülent Ecevit Üniversitesi','bülent ecevit üniversitesi','tr'),
  ('tr-beun-u-a2','tr-uni-beun','BEÜ','beü','tr'),
  ('tr-beun-u-a3','tr-uni-beun','Zonguldak','zonguldak','tr'),
  ('tr-beun-h-a1','tr-hosp-beun','Bülent Ecevit Üniversitesi Hastanesi','bülent ecevit üniversitesi hastanesi','tr'),
  ('tr-beun-h-a2','tr-hosp-beun','BEÜ Hastanesi','beü hastanesi','tr'),
  ('tr-beun-h-a3','tr-hosp-beun','Zonguldak BEÜ','zonguldak beü','tr'),
  ('tr-beun-h-a4','tr-hosp-beun','Zonguldak','zonguldak','tr');
