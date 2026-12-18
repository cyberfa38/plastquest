-- National university-hospital catalogue phase 1.
-- University names are checked against the official e-Devlet university directory.
-- Hospital facilities are checked against the Ministry of Health Health Services Planning
-- Directorate facility tree; Dokuz Eylul is additionally checked against its own hospital site.
-- This is a verified university-hospital tranche, not yet the complete national hospital inventory.
-- Ministry-listed joint-use hospitals are not assigned to universities unless the source explicitly establishes that relationship.

INSERT OR IGNORE INTO institutions
(id,institution_type,country_code,country_name,official_name,normalized_name,source_name,source_url,source_record_id,verification_status,last_verified_at)
VALUES
('tr-uni-deu','university','TR','Türkiye','Dokuz Eylül Üniversitesi','dokuz eylül üniversitesi','e-Devlet','https://www.turkiye.gov.tr/universite-hizmet-listesi','dokuz-eylul-universitesi','verified',CURRENT_TIMESTAMP),
('tr-uni-ege','university','TR','Türkiye','Ege Üniversitesi','ege üniversitesi','e-Devlet','https://www.turkiye.gov.tr/universite-hizmet-listesi','ege-universitesi','verified',CURRENT_TIMESTAMP),
('tr-uni-hacettepe','university','TR','Türkiye','Hacettepe Üniversitesi','hacettepe üniversitesi','e-Devlet','https://www.turkiye.gov.tr/universite-hizmet-listesi','hacettepe-universitesi','verified',CURRENT_TIMESTAMP),
('tr-uni-ankara','university','TR','Türkiye','Ankara Üniversitesi','ankara üniversitesi','e-Devlet','https://www.turkiye.gov.tr/universite-hizmet-listesi','ankara-universitesi','verified',CURRENT_TIMESTAMP),
('tr-uni-gazi','university','TR','Türkiye','Gazi Üniversitesi','gazi üniversitesi','e-Devlet','https://www.turkiye.gov.tr/universite-hizmet-listesi','gazi-universitesi','verified',CURRENT_TIMESTAMP),
('tr-uni-cukurova','university','TR','Türkiye','Çukurova Üniversitesi','çukurova üniversitesi','e-Devlet','https://www.turkiye.gov.tr/universite-hizmet-listesi','cukurova-universitesi','verified',CURRENT_TIMESTAMP),
('tr-uni-ataturk','university','TR','Türkiye','Atatürk Üniversitesi','atatürk üniversitesi','e-Devlet','https://www.turkiye.gov.tr/universite-hizmet-listesi','ataturk-universitesi','verified',CURRENT_TIMESTAMP),
('tr-uni-erciyes','university','TR','Türkiye','Erciyes Üniversitesi','erciyes üniversitesi','e-Devlet','https://www.turkiye.gov.tr/universite-hizmet-listesi','erciyes-universitesi','verified',CURRENT_TIMESTAMP),
('tr-uni-kocaeli','university','TR','Türkiye','Kocaeli Üniversitesi','kocaeli üniversitesi','e-Devlet','https://www.turkiye.gov.tr/universite-hizmet-listesi','kocaeli-universitesi','verified',CURRENT_TIMESTAMP),
('tr-uni-pamukkale','university','TR','Türkiye','Pamukkale Üniversitesi','pamukkale üniversitesi','e-Devlet','https://www.turkiye.gov.tr/universite-hizmet-listesi','pamukkale-universitesi','verified',CURRENT_TIMESTAMP),
('tr-uni-bursa-uludag','university','TR','Türkiye','Bursa Uludağ Üniversitesi','bursa uludağ üniversitesi','e-Devlet','https://www.turkiye.gov.tr/universite-hizmet-listesi','bursa-uludag-universitesi','verified',CURRENT_TIMESTAMP),
('tr-uni-omu','university','TR','Türkiye','Ondokuz Mayıs Üniversitesi','ondokuz mayıs üniversitesi','e-Devlet','https://www.turkiye.gov.tr/universite-hizmet-listesi','ondokuz-mayis-universitesi','verified',CURRENT_TIMESTAMP),
('tr-uni-harran','university','TR','Türkiye','Harran Üniversitesi','harran üniversitesi','e-Devlet','https://www.turkiye.gov.tr/universite-hizmet-listesi','harran-universitesi','verified',CURRENT_TIMESTAMP),
('tr-uni-tekirdag-namik-kemal','university','TR','Türkiye','Tekirdağ Namık Kemal Üniversitesi','tekirdağ namık kemal üniversitesi','e-Devlet','https://www.turkiye.gov.tr/universite-hizmet-listesi','tekirdag-namik-kemal-universitesi','verified',CURRENT_TIMESTAMP),
('tr-uni-tokat-gop','university','TR','Türkiye','Tokat Gaziosmanpaşa Üniversitesi','tokat gaziosmanpaşa üniversitesi','e-Devlet','https://www.turkiye.gov.tr/universite-hizmet-listesi','tokat-gaziosmanpasa-universitesi','verified',CURRENT_TIMESTAMP),
('tr-uni-inonu','university','TR','Türkiye','İnönü Üniversitesi','inönü üniversitesi','e-Devlet','https://www.turkiye.gov.tr/universite-hizmet-listesi','inonu-universitesi','verified',CURRENT_TIMESTAMP),
('tr-uni-yozgat-bozok','university','TR','Türkiye','Yozgat Bozok Üniversitesi','yozgat bozok üniversitesi','e-Devlet','https://www.turkiye.gov.tr/universite-hizmet-listesi','yozgat-bozok-universitesi','verified',CURRENT_TIMESTAMP),
('tr-uni-gaziantep','university','TR','Türkiye','Gaziantep Üniversitesi','gaziantep üniversitesi','e-Devlet','https://www.turkiye.gov.tr/universite-hizmet-listesi','gaziantep-universitesi','verified',CURRENT_TIMESTAMP),
('tr-uni-duzce','university','TR','Türkiye','Düzce Üniversitesi','düzce üniversitesi','e-Devlet','https://www.turkiye.gov.tr/universite-hizmet-listesi','duzce-universitesi','verified',CURRENT_TIMESTAMP),
('tr-uni-balikesir','university','TR','Türkiye','Balıkesir Üniversitesi','balıkesir üniversitesi','e-Devlet','https://www.turkiye.gov.tr/universite-hizmet-listesi','balikesir-universitesi','verified',CURRENT_TIMESTAMP);

INSERT OR IGNORE INTO institution_aliases(id,institution_id,alias,normalized_alias,language_code) VALUES
('tr-deu-u-a1','tr-uni-deu','DEÜ','deü','tr'),
('tr-deu-u-a2','tr-uni-deu','Dokuz Eylül','dokuz eylül','tr'),
('tr-ege-u-a1','tr-uni-ege','Ege University','ege university','en'),
('tr-hacettepe-u-a1','tr-uni-hacettepe','Hacettepe','hacettepe','tr'),
('tr-ankara-u-a1','tr-uni-ankara','Ankara University','ankara university','en'),
('tr-gazi-u-a1','tr-uni-gazi','Gazi University','gazi university','en'),
('tr-cukurova-u-a1','tr-uni-cukurova','Çukurova University','çukurova university','en'),
('tr-ataturk-u-a1','tr-uni-ataturk','Atatürk University','atatürk university','en'),
('tr-erciyes-u-a1','tr-uni-erciyes','Erciyes University','erciyes university','en'),
('tr-kocaeli-u-a1','tr-uni-kocaeli','Kocaeli University','kocaeli university','en'),
('tr-pamukkale-u-a1','tr-uni-pamukkale','PAÜ','paü','tr'),
('tr-bursa-uludag-u-a1','tr-uni-bursa-uludag','Uludağ Üniversitesi','uludağ üniversitesi','tr'),
('tr-omu-u-a1','tr-uni-omu','OMÜ','omü','tr'),
('tr-harran-u-a1','tr-uni-harran','Harran University','harran university','en'),
('tr-tekirdag-u-a1','tr-uni-tekirdag-namik-kemal','Namık Kemal Üniversitesi','namık kemal üniversitesi','tr'),
('tr-tokat-u-a1','tr-uni-tokat-gop','Gaziosmanpaşa Üniversitesi','gaziosmanpaşa üniversitesi','tr'),
('tr-inonu-u-a1','tr-uni-inonu','İnönü University','inönü university','en'),
('tr-yozgat-u-a1','tr-uni-yozgat-bozok','Bozok Üniversitesi','bozok üniversitesi','tr'),
('tr-gaziantep-u-a1','tr-uni-gaziantep','Gaziantep University','gaziantep university','en'),
('tr-duzce-u-a1','tr-uni-duzce','Düzce University','düzce university','en'),
('tr-balikesir-u-a1','tr-uni-balikesir','Balıkesir University','balıkesir university','en');

INSERT OR IGNORE INTO institutions
(id,institution_type,country_code,country_name,official_name,normalized_name,source_name,source_url,source_record_id,verification_status,last_verified_at)
VALUES
('tr-hosp-deu','hospital','TR','Türkiye','Dokuz Eylül Üniversitesi Araştırma ve Uygulama Hastanesi','dokuz eylül üniversitesi araştırma ve uygulama hastanesi','DEÜ','https://hastane.deu.edu.tr/','deu-arastirma-uygulama-hastanesi','verified',CURRENT_TIMESTAMP),
('tr-hosp-ege','hospital','TR','Türkiye','Ege Üniversitesi Tıp Fakültesi Hastanesi','ege üniversitesi tıp fakültesi hastanesi','SHGM','https://planlamadb.saglik.gov.tr/Siteagaci','ege-universitesi-tip-fakultesi-hastanesi','verified',CURRENT_TIMESTAMP),
('tr-hosp-hacettepe','hospital','TR','Türkiye','Hacettepe Üniversitesi Hastaneleri','hacettepe üniversitesi hastaneleri','Hacettepe','https://hastane.hacettepe.edu.tr/kurumsal/hakkimizda/','hacettepe-universitesi-hastaneleri','verified',CURRENT_TIMESTAMP),
('tr-hosp-ankara-cebeci','hospital','TR','Türkiye','Ankara Üniversitesi Tıp Fakültesi Cebeci Hastanesi','ankara üniversitesi tıp fakültesi cebeci hastanesi','SHGM','https://planlamadb.saglik.gov.tr/Siteagaci','ankara-universitesi-cebeci-hastanesi','verified',CURRENT_TIMESTAMP),
('tr-hosp-ankara-ibni-sina','hospital','TR','Türkiye','Ankara Üniversitesi Tıp Fakültesi İbni Sina Hastanesi','ankara üniversitesi tıp fakültesi ibni sina hastanesi','SHGM','https://planlamadb.saglik.gov.tr/Siteagaci','ankara-universitesi-ibni-sina-hastanesi','verified',CURRENT_TIMESTAMP),
('tr-hosp-gazi','hospital','TR','Türkiye','Gazi Üniversitesi Tıp Fakültesi Hastanesi','gazi üniversitesi tıp fakültesi hastanesi','SHGM','https://planlamadb.saglik.gov.tr/Siteagaci','gazi-universitesi-tip-fakultesi-hastanesi','verified',CURRENT_TIMESTAMP),
('tr-hosp-balikesir-uni','hospital','TR','Türkiye','Balıkesir Üniversitesi Hastanesi','balıkesir üniversitesi hastanesi','SHGM','https://planlamadb.saglik.gov.tr/Siteagaci','balikesir-universitesi-hastanesi','verified',CURRENT_TIMESTAMP),
('tr-hosp-bursa-uludag','hospital','TR','Türkiye','Bursa Uludağ Üniversitesi Hastanesi','bursa uludağ üniversitesi hastanesi','SHGM','https://planlamadb.saglik.gov.tr/Siteagaci','bursa-uludag-universitesi-hastanesi','verified',CURRENT_TIMESTAMP),
('tr-hosp-duzce','hospital','TR','Türkiye','Düzce Üniversitesi Araştırma ve Uygulama Merkezi','düzce üniversitesi araştırma ve uygulama merkezi','SHGM','https://planlamadb.saglik.gov.tr/Siteagaci','duzce-universitesi-arastirma-uygulama-merkezi','verified',CURRENT_TIMESTAMP),
('tr-hosp-gaziantep-sahinbey','hospital','TR','Türkiye','Gaziantep Üniversitesi Şahinbey Hastanesi','gaziantep üniversitesi şahinbey hastanesi','SHGM','https://planlamadb.saglik.gov.tr/Siteagaci','gaziantep-universitesi-sahinbey-hastanesi','verified',CURRENT_TIMESTAMP),
('tr-hosp-pamukkale','hospital','TR','Türkiye','Pamukkale Üniversitesi Sağlık Araştırma ve Uygulama Merkezi Hastanesi','pamukkale üniversitesi sağlık araştırma ve uygulama merkezi hastanesi','SHGM','https://planlamadb.saglik.gov.tr/Siteagaci','pamukkale-universitesi-hastanesi','verified',CURRENT_TIMESTAMP),
('tr-hosp-omu','hospital','TR','Türkiye','Ondokuz Mayıs Üniversitesi Hastanesi','ondokuz mayıs üniversitesi hastanesi','SHGM','https://planlamadb.saglik.gov.tr/Siteagaci','ondokuz-mayis-universitesi-hastanesi','verified',CURRENT_TIMESTAMP),
('tr-hosp-sivas-cumhuriyet','hospital','TR','Türkiye','Sivas Cumhuriyet Üniversitesi Sağlık Hizmetleri Uygulama ve Araştırma Hastanesi','sivas cumhuriyet üniversitesi sağlık hizmetleri uygulama ve araştırma hastanesi','SHGM','https://planlamadb.saglik.gov.tr/Siteagaci','sivas-cumhuriyet-universitesi-hastanesi','verified',CURRENT_TIMESTAMP),
('tr-hosp-harran','hospital','TR','Türkiye','Harran Üniversitesi Araştırma ve Uygulama Hastanesi','harran üniversitesi araştırma ve uygulama hastanesi','SHGM','https://planlamadb.saglik.gov.tr/Siteagaci','harran-universitesi-arastirma-uygulama-hastanesi','verified',CURRENT_TIMESTAMP),
('tr-hosp-namik-kemal','hospital','TR','Türkiye','Namık Kemal Üniversitesi Hastanesi','namık kemal üniversitesi hastanesi','SHGM','https://planlamadb.saglik.gov.tr/Siteagaci','namik-kemal-universitesi-hastanesi','verified',CURRENT_TIMESTAMP),
('tr-hosp-tokat-gop','hospital','TR','Türkiye','Gaziosmanpaşa Üniversitesi Hastanesi','gaziosmanpaşa üniversitesi hastanesi','SHGM','https://planlamadb.saglik.gov.tr/Siteagaci','gaziosmanpasa-universitesi-hastanesi','verified',CURRENT_TIMESTAMP),
('tr-hosp-inonu-turgut-ozal','hospital','TR','Türkiye','İnönü Üniversitesi Turgut Özal Tıp Merkezi','inönü üniversitesi turgut özal tıp merkezi','SHGM','https://planlamadb.saglik.gov.tr/Siteagaci','inonu-universitesi-turgut-ozal-tip-merkezi','verified',CURRENT_TIMESTAMP),
('tr-hosp-yozgat-bozok','hospital','TR','Türkiye','Yozgat Bozok Üniversitesi Araştırma ve Uygulama Hastanesi','yozgat bozok üniversitesi araştırma ve uygulama hastanesi','SHGM','https://planlamadb.saglik.gov.tr/Siteagaci','yozgat-bozok-universitesi-hastanesi','verified',CURRENT_TIMESTAMP),
('tr-hosp-hatay-mk','hospital','TR','Türkiye','Hatay Mustafa Kemal Üniversitesi Sağlık Uygulama ve Araştırma Merkezi','hatay mustafa kemal üniversitesi sağlık uygulama ve araştırma merkezi','SHGM','https://planlamadb.saglik.gov.tr/Siteagaci','hatay-mustafa-kemal-universitesi-suam','verified',CURRENT_TIMESTAMP),
('tr-hosp-recep-tayyip-erdogan','hospital','TR','Türkiye','Recep Tayyip Erdoğan Üniversitesi Eğitim ve Araştırma Hastanesi','recep tayyip erdoğan üniversitesi eğitim ve araştırma hastanesi','SHGM','https://planlamadb.saglik.gov.tr/Siteagaci','recep-tayyip-erdogan-universitesi-eah','verified',CURRENT_TIMESTAMP);

INSERT OR IGNORE INTO institution_aliases(id,institution_id,alias,normalized_alias,language_code) VALUES
('tr-deu-h-a1','tr-hosp-deu','Dokuz Eylül Üniversitesi Hastanesi','dokuz eylül üniversitesi hastanesi','tr'),
('tr-deu-h-a2','tr-hosp-deu','DEÜ Hastanesi','deü hastanesi','tr'),
('tr-ege-h-a1','tr-hosp-ege','Ege Üniversitesi Hastanesi','ege üniversitesi hastanesi','tr'),
('tr-hacettepe-h-a1','tr-hosp-hacettepe','Hacettepe Hastaneleri','hacettepe hastaneleri','tr'),
('tr-ankara-cebeci-a1','tr-hosp-ankara-cebeci','Ankara Cebeci Hastanesi','ankara cebeci hastanesi','tr'),
('tr-ankara-ibni-a1','tr-hosp-ankara-ibni-sina','Ankara Üniversitesi İbni Sina Hastanesi','ankara üniversitesi ibni sina hastanesi','tr'),
('tr-gazi-h-a1','tr-hosp-gazi','Gazi Hastanesi','gazi hastanesi','tr'),
('tr-bursa-uludag-h-a1','tr-hosp-bursa-uludag','Uludağ Üniversitesi Hastanesi','uludağ üniversitesi hastanesi','tr'),
('tr-gaziantep-h-a1','tr-hosp-gaziantep-sahinbey','Şahinbey Araştırma Hastanesi','şahinbey araştırma hastanesi','tr'),
('tr-pamukkale-h-a1','tr-hosp-pamukkale','PAÜ Hastanesi','paü hastanesi','tr'),
('tr-omu-h-a1','tr-hosp-omu','OMÜ Hastanesi','omü hastanesi','tr'),
('tr-inonu-h-a1','tr-hosp-inonu-turgut-ozal','Turgut Özal Tıp Merkezi','turgut özal tıp merkezi','tr');
