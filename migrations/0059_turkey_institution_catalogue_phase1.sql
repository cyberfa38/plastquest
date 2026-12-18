-- Phase 1 Turkey institution catalogue: verified university baseline and SBÜ academic affiliations.
-- University names are curated from the ULAKBIM university directory.
-- SBÜ hospital/faculty pairs are transcribed from the official SBÜ directory (reviewed 2026-12-18).
-- This is a verified starter set, not a claim of complete national coverage.

CREATE TABLE IF NOT EXISTS institution_academic_units (
  id TEXT PRIMARY KEY,
  institution_id TEXT NOT NULL REFERENCES institutions(id) ON DELETE CASCADE,
  unit_name TEXT NOT NULL,
  normalized_name TEXT NOT NULL,
  unit_type TEXT NOT NULL DEFAULT 'faculty' CHECK(unit_type IN ('faculty','school','institute','other')),
  source_name TEXT NOT NULL,
  source_url TEXT NOT NULL,
  source_record_id TEXT NOT NULL,
  verification_status TEXT NOT NULL DEFAULT 'verified' CHECK(verification_status IN ('pending','verified','rejected')),
  last_verified_at TEXT,
  created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,
  updated_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,
  UNIQUE(source_name,source_record_id)
);
CREATE INDEX IF NOT EXISTS idx_institution_academic_units_search
  ON institution_academic_units(institution_id,verification_status,normalized_name);

CREATE TABLE IF NOT EXISTS institution_affiliations (
  id TEXT PRIMARY KEY,
  academic_unit_id TEXT NOT NULL REFERENCES institution_academic_units(id) ON DELETE CASCADE,
  institution_id TEXT NOT NULL REFERENCES institutions(id) ON DELETE CASCADE,
  relationship_type TEXT NOT NULL CHECK(relationship_type IN ('joint_use_affiliation','academic_affiliation','operated_by','training_site')),
  source_name TEXT NOT NULL,
  source_url TEXT NOT NULL,
  source_record_id TEXT NOT NULL,
  verification_status TEXT NOT NULL DEFAULT 'verified' CHECK(verification_status IN ('pending','verified','rejected')),
  last_verified_at TEXT,
  created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,
  UNIQUE(source_name,source_record_id),
  UNIQUE(academic_unit_id,institution_id,relationship_type)
);
CREATE INDEX IF NOT EXISTS idx_institution_affiliations_unit
  ON institution_affiliations(academic_unit_id,verification_status);
CREATE INDEX IF NOT EXISTS idx_institution_affiliations_institution
  ON institution_affiliations(institution_id,verification_status);

INSERT OR IGNORE INTO institutions
  (id,institution_type,country_code,country_name,official_name,normalized_name,source_name,source_url,source_record_id,verification_status,last_verified_at)
VALUES
  ('tr-uni-agu','university','TR','Türkiye','Abdullah Gül Üniversitesi','abdullah gül üniversitesi','ULAKBIM','https://veri.ulakbim.gov.tr/universiteler','abdullah-gul-university','verified',CURRENT_TIMESTAMP),
  ('tr-uni-acibadem','university','TR','Türkiye','Acıbadem Mehmet Ali Aydınlar Üniversitesi','acıbadem mehmet ali aydınlar üniversitesi','ULAKBIM','https://veri.ulakbim.gov.tr/universiteler','acibadem-mehmet-ali-aydinlar-university','verified',CURRENT_TIMESTAMP),
  ('tr-uni-adana-btu','university','TR','Türkiye','Adana Alparslan Türkeş Bilim ve Teknoloji Üniversitesi','adana alparslan türkeş bilim ve teknoloji üniversitesi','ULAKBIM','https://veri.ulakbim.gov.tr/universiteler','adana-alparslan-turkes-science-and-technology-university','verified',CURRENT_TIMESTAMP),
  ('tr-uni-adiyaman','university','TR','Türkiye','Adıyaman Üniversitesi','adiyaman üniversitesi','ULAKBIM','https://veri.ulakbim.gov.tr/universiteler','adiyaman-university','verified',CURRENT_TIMESTAMP),
  ('tr-uni-afyon-kocatepe','university','TR','Türkiye','Afyon Kocatepe Üniversitesi','afyon kocatepe üniversitesi','ULAKBIM','https://veri.ulakbim.gov.tr/universiteler','afyon-kocatepe-university','verified',CURRENT_TIMESTAMP),
  ('tr-uni-afyon-saglik','university','TR','Türkiye','Afyonkarahisar Sağlık Bilimleri Üniversitesi','afyonkarahisar sağlık bilimleri üniversitesi','ULAKBIM','https://veri.ulakbim.gov.tr/universiteler','afyonkarahisar-health-sciences-university','verified',CURRENT_TIMESTAMP),
  ('tr-uni-agri','university','TR','Türkiye','Ağrı İbrahim Çeçen Üniversitesi','ağrı ibrahim çeçen üniversitesi','ULAKBIM','https://veri.ulakbim.gov.tr/universiteler','agri-ibrahim-cecen-university','verified',CURRENT_TIMESTAMP),
  ('tr-uni-akdeniz','university','TR','Türkiye','Akdeniz Üniversitesi','akdeniz üniversitesi','ULAKBIM','https://veri.ulakbim.gov.tr/universiteler','akdeniz-university','verified',CURRENT_TIMESTAMP),
  ('tr-uni-aksaray','university','TR','Türkiye','Aksaray Üniversitesi','aksaray üniversitesi','ULAKBIM','https://veri.ulakbim.gov.tr/universiteler','aksaray-university','verified',CURRENT_TIMESTAMP),
  ('tr-uni-alanya-alaaddin','university','TR','Türkiye','Alanya Alaaddin Keykubat Üniversitesi','alanya alaaddin keykubat üniversitesi','ULAKBIM','https://veri.ulakbim.gov.tr/universiteler','alanya-alaaddin-keykubat-university','verified',CURRENT_TIMESTAMP),
  ('tr-uni-sbu','university','TR','Türkiye','University of Health Sciences','university of health sciences','official-curated','https://www.sbu.edu.tr/universitemiz/kurumsal-bilgilerimiz/genel-bilgiler/','sbu-turkiye','verified',CURRENT_TIMESTAMP);

INSERT OR IGNORE INTO institution_aliases(id,institution_id,alias,normalized_alias,language_code) VALUES
  ('tr-agu-a1','tr-uni-agu','AGÜ','agü','tr'),
  ('tr-acibadem-a1','tr-uni-acibadem','Acıbadem Üniversitesi','acıbadem üniversitesi','tr'),
  ('tr-acibadem-a2','tr-uni-acibadem','Acıbadem University','acıbadem university','en'),
  ('tr-adana-btu-a1','tr-uni-adana-btu','Adana Alparslan Türkeş Bilim ve Teknoloji Üniversitesi','adana alparslan türkeş bilim ve teknoloji üniversitesi','tr'),
  ('tr-adiyaman-a1','tr-uni-adiyaman','Adıyaman Üniversitesi','adiyaman üniversitesi','tr'),
  ('tr-afyon-kocatepe-a1','tr-uni-afyon-kocatepe','Afyon Kocatepe Üniversitesi','afyon kocatepe üniversitesi','tr'),
  ('tr-afyon-saglik-a1','tr-uni-afyon-saglik','Afyonkarahisar Sağlık Bilimleri Üniversitesi','afyonkarahisar sağlık bilimleri üniversitesi','tr'),
  ('tr-agri-a1','tr-uni-agri','Ağrı İbrahim Çeçen Üniversitesi','ağrı ibrahim çeçen üniversitesi','tr'),
  ('tr-akdeniz-a1','tr-uni-akdeniz','Akdeniz Üniversitesi','akdeniz üniversitesi','tr'),
  ('tr-aksaray-a1','tr-uni-aksaray','Aksaray Üniversitesi','aksaray üniversitesi','tr'),
  ('tr-alanya-alaaddin-a1','tr-uni-alanya-alaaddin','Alanya Alaaddin Keykubat Üniversitesi','alanya alaaddin keykubat üniversitesi','tr'),
  ('tr-sbu-a1','tr-uni-sbu','Sağlık Bilimleri Üniversitesi','sağlık bilimleri üniversitesi','tr'),
  ('tr-sbu-a2','tr-uni-sbu','SBÜ','sbü','tr'),
  ('tr-sbu-a3','tr-uni-sbu','University of Health Sciences Türkiye','university of health sciences türkiye','en');

INSERT OR IGNORE INTO institution_academic_units
  (id,institution_id,unit_name,normalized_name,unit_type,source_name,source_url,source_record_id,verification_status,last_verified_at)
VALUES
  ('tr-sbu-fac-adana','tr-uni-sbu','Adana Tıp Fakültesi','adana tıp fakültesi','faculty','SBÜ','https://sbu.edu.tr/saglik-hizmeti/saglik-uygulama-ve-arastirma-merkezleri/saglik-bakanligi-egitim-ve-arastirma-hastaneleri/','adana-tip-fakultesi','verified',CURRENT_TIMESTAMP),
  ('tr-sbu-fac-bursa','tr-uni-sbu','Bursa Tıp Fakültesi','bursa tıp fakültesi','faculty','SBÜ','https://sbu.edu.tr/saglik-hizmeti/saglik-uygulama-ve-arastirma-merkezleri/saglik-bakanligi-egitim-ve-arastirma-hastaneleri/','bursa-tip-fakultesi','verified',CURRENT_TIMESTAMP),
  ('tr-sbu-fac-erzurum','tr-uni-sbu','Erzurum Tıp Fakültesi','erzurum tıp fakültesi','faculty','SBÜ','https://sbu.edu.tr/saglik-hizmeti/saglik-uygulama-ve-arastirma-merkezleri/saglik-bakanligi-egitim-ve-arastirma-hastaneleri/','erzurum-tip-fakultesi','verified',CURRENT_TIMESTAMP),
  ('tr-sbu-fac-gulhane','tr-uni-sbu','Gülhane Tıp Fakültesi','gülhane tıp fakültesi','faculty','SBÜ','https://sbu.edu.tr/saglik-hizmeti/saglik-uygulama-ve-arastirma-merkezleri/saglik-bakanligi-egitim-ve-arastirma-hastaneleri/','gulhane-tip-fakultesi','verified',CURRENT_TIMESTAMP),
  ('tr-sbu-fac-hamidiye','tr-uni-sbu','Hamidiye Tıp Fakültesi','hamidiye tıp fakültesi','faculty','SBÜ','https://sbu.edu.tr/saglik-hizmeti/saglik-uygulama-ve-arastirma-merkezleri/saglik-bakanligi-egitim-ve-arastirma-hastaneleri/','hamidiye-tip-fakultesi','verified',CURRENT_TIMESTAMP),
  ('tr-sbu-fac-hamidiye-dis','tr-uni-sbu','Hamidiye Diş Hekimliği Fakültesi','hamidiye diş hekimliği fakültesi','faculty','SBÜ','https://sbu.edu.tr/saglik-hizmeti/saglik-uygulama-ve-arastirma-merkezleri/saglik-bakanligi-egitim-ve-arastirma-hastaneleri/','hamidiye-dis-hekimligi-fakultesi','verified',CURRENT_TIMESTAMP);

INSERT OR IGNORE INTO institutions
  (id,institution_type,country_code,country_name,official_name,normalized_name,source_name,source_url,source_record_id,verification_status,last_verified_at)
VALUES
  ('tr-hosp-adana-sehir','hospital','TR','Türkiye','Adana Şehir Eğitim ve Araştırma Hastanesi','adana şehir eğitim ve araştırma hastanesi','SBÜ','https://sbu.edu.tr/saglik-hizmeti/saglik-uygulama-ve-arastirma-merkezleri/saglik-bakanligi-egitim-ve-arastirma-hastaneleri/','adana-sehir-eah','verified',CURRENT_TIMESTAMP),
  ('tr-hosp-bursa-yuksek-ihtisas','hospital','TR','Türkiye','Bursa Yüksek İhtisas Eğitim ve Araştırma Hastanesi','bursa yüksek ihtisas eğitim ve araştırma hastanesi','SBÜ','https://sbu.edu.tr/saglik-hizmeti/saglik-uygulama-ve-arastirma-merkezleri/saglik-bakanligi-egitim-ve-arastirma-hastaneleri/','bursa-yuksek-ihtisas-eah','verified',CURRENT_TIMESTAMP),
  ('tr-hosp-bursa-sehir','hospital','TR','Türkiye','Bursa Şehir Hastanesi','bursa şehir hastanesi','SBÜ','https://sbu.edu.tr/saglik-hizmeti/saglik-uygulama-ve-arastirma-merkezleri/saglik-bakanligi-egitim-ve-arastirma-hastaneleri/','bursa-sehir-hastanesi','verified',CURRENT_TIMESTAMP),
  ('tr-hosp-erzurum-bolge','hospital','TR','Türkiye','Erzurum Bölge Eğitim ve Araştırma Hastanesi','erzurum bölge eğitim ve araştırma hastanesi','SBÜ','https://sbu.edu.tr/saglik-hizmeti/saglik-uygulama-ve-arastirma-merkezleri/saglik-bakanligi-egitim-ve-arastirma-hastaneleri/','erzurum-bolge-eah','verified',CURRENT_TIMESTAMP),
  ('tr-hosp-ankara-eah','hospital','TR','Türkiye','Ankara Eğitim ve Araştırma Hastanesi','ankara eğitim ve araştırma hastanesi','SBÜ','https://sbu.edu.tr/saglik-hizmeti/saglik-uygulama-ve-arastirma-merkezleri/saglik-bakanligi-egitim-ve-arastirma-hastaneleri/','ankara-eah','verified',CURRENT_TIMESTAMP),
  ('tr-hosp-ankara-sehir','hospital','TR','Türkiye','Ankara Şehir Hastanesi','ankara şehir hastanesi','SBÜ','https://sbu.edu.tr/saglik-hizmeti/saglik-uygulama-ve-arastirma-merkezleri/saglik-bakanligi-egitim-ve-arastirma-hastaneleri/','ankara-sehir-hastanesi','verified',CURRENT_TIMESTAMP),
  ('tr-hosp-ataturk-sanatoryum','hospital','TR','Türkiye','Atatürk Sanatoryum Eğitim ve Araştırma Hastanesi','atatürk sanatoryum eğitim ve araştırma hastanesi','SBÜ','https://sbu.edu.tr/saglik-hizmeti/saglik-uygulama-ve-arastirma-merkezleri/saglik-bakanligi-egitim-ve-arastirma-hastaneleri/','ataturk-sanatoryum-eah','verified',CURRENT_TIMESTAMP),
  ('tr-hosp-diskapi','hospital','TR','Türkiye','Dışkapı Yıldırım Beyazıt Eğitim ve Araştırma Hastanesi','dışkapı yıldırım beyazıt eğitim ve araştırma hastanesi','SBÜ','https://sbu.edu.tr/saglik-hizmeti/saglik-uygulama-ve-arastirma-merkezleri/saglik-bakanligi-egitim-ve-arastirma-hastaneleri/','diskapi-yildirim-beyazit-eah','verified',CURRENT_TIMESTAMP),
  ('tr-hosp-ankara-onkoloji','hospital','TR','Türkiye','Dr. Abdurrahman Yurtaslan Ankara Onkoloji Eğitim ve Araştırma Hastanesi','dr abdurrahman yurtaslan ankara onkoloji eğitim ve araştırma hastanesi','SBÜ','https://sbu.edu.tr/saglik-hizmeti/saglik-uygulama-ve-arastirma-merkezleri/saglik-bakanligi-egitim-ve-arastirma-hastaneleri/','ankara-onkoloji-eah','verified',CURRENT_TIMESTAMP),
  ('tr-hosp-sami-ulus','hospital','TR','Türkiye','Dr. Sami Ulus Kadın Doğum, Çocuk Sağlığı ve Hastalıkları Eğitim ve Araştırma Hastanesi','dr sami ulus kadın doğum çocuk sağlığı ve hastalıkları eğitim ve araştırma hastanesi','SBÜ','https://sbu.edu.tr/saglik-hizmeti/saglik-uygulama-ve-arastirma-merkezleri/saglik-bakanligi-egitim-ve-arastirma-hastaneleri/','sami-ulus-eah','verified',CURRENT_TIMESTAMP),
  ('tr-hosp-etlik-zubeyde','hospital','TR','Türkiye','Etlik Zübeyde Hanım Kadın Hastalıkları Eğitim ve Araştırma Hastanesi','etlik zübeyde hanım kadın hastalıkları eğitim ve araştırma hastanesi','SBÜ','https://sbu.edu.tr/saglik-hizmeti/saglik-uygulama-ve-arastirma-merkezleri/saglik-bakanligi-egitim-ve-arastirma-hastaneleri/','etlik-zubeyde-hanim-eah','verified',CURRENT_TIMESTAMP),
  ('tr-hosp-gaziler-ftr','hospital','TR','Türkiye','Gaziler Fizik Tedavi ve Rehabilitasyon Eğitim ve Araştırma Hastanesi','gaziler fizik tedavi ve rehabilitasyon eğitim ve araştırma hastanesi','SBÜ','https://sbu.edu.tr/saglik-hizmeti/saglik-uygulama-ve-arastirma-merkezleri/saglik-bakanligi-egitim-ve-arastirma-hastaneleri/','gaziler-ftr-eah','verified',CURRENT_TIMESTAMP),
  ('tr-hosp-gulhane','hospital','TR','Türkiye','Gülhane Eğitim ve Araştırma Hastanesi','gülhane eğitim ve araştırma hastanesi','SBÜ','https://sbu.edu.tr/saglik-hizmeti/saglik-uygulama-ve-arastirma-merkezleri/saglik-bakanligi-egitim-ve-arastirma-hastaneleri/','gulhane-eah','verified',CURRENT_TIMESTAMP),
  ('tr-hosp-ulucanlar-goz','hospital','TR','Türkiye','Ulucanlar Göz Eğitim ve Araştırma Hastanesi','ulucanlar göz eğitim ve araştırma hastanesi','SBÜ','https://sbu.edu.tr/saglik-hizmeti/saglik-uygulama-ve-arastirma-merkezleri/saglik-bakanligi-egitim-ve-arastirma-hastaneleri/','ulucanlar-goz-eah','verified',CURRENT_TIMESTAMP),
  ('tr-hosp-etlik-sehir','hospital','TR','Türkiye','Etlik Şehir Hastanesi','etlik şehir hastanesi','SBÜ','https://sbu.edu.tr/saglik-hizmeti/saglik-uygulama-ve-arastirma-merkezleri/saglik-bakanligi-egitim-ve-arastirma-hastaneleri/','etlik-sehir-hastanesi','verified',CURRENT_TIMESTAMP),
  ('tr-hosp-sincan','hospital','TR','Türkiye','Sincan Eğitim ve Araştırma Hastanesi','sincan eğitim ve araştırma hastanesi','SBÜ','https://sbu.edu.tr/saglik-hizmeti/saglik-uygulama-ve-arastirma-merkezleri/saglik-bakanligi-egitim-ve-arastirma-hastaneleri/','sincan-eah','verified',CURRENT_TIMESTAMP),
  ('tr-hosp-antalya-sehir','hospital','TR','Türkiye','Antalya Şehir Hastanesi','antalya şehir hastanesi','SBÜ','https://sbu.edu.tr/saglik-hizmeti/saglik-uygulama-ve-arastirma-merkezleri/saglik-bakanligi-egitim-ve-arastirma-hastaneleri/','antalya-sehir-hastanesi','verified',CURRENT_TIMESTAMP),
  ('tr-hosp-gaziantep-sehir','hospital','TR','Türkiye','Gaziantep Şehir Hastanesi','gaziantep şehir hastanesi','SBÜ','https://sbu.edu.tr/saglik-hizmeti/saglik-uygulama-ve-arastirma-merkezleri/saglik-bakanligi-egitim-ve-arastirma-hastaneleri/','gaziantep-sehir-hastanesi','verified',CURRENT_TIMESTAMP),
  ('tr-hosp-sultanbeyli-agiz-dis','hospital','TR','Türkiye','Sultanbeyli Tacirler Eğitim Vakfı Ağız ve Diş Sağlığı Eğitim ve Araştırma Hastanesi','sultanbeyli tacirler eğitim vakfı ağız ve diş sağlığı eğitim ve araştırma hastanesi','SBÜ','https://sbu.edu.tr/saglik-hizmeti/saglik-uygulama-ve-arastirma-merkezleri/saglik-bakanligi-egitim-ve-arastirma-hastaneleri/','sultanbeyli-tacirler-adseh','verified',CURRENT_TIMESTAMP),
  ('tr-hosp-antalya-eah','hospital','TR','Türkiye','Antalya Eğitim ve Araştırma Hastanesi','antalya eğitim ve araştırma hastanesi','SBÜ','https://sbu.edu.tr/saglik-hizmeti/saglik-uygulama-ve-arastirma-merkezleri/saglik-bakanligi-egitim-ve-arastirma-hastaneleri/','antalya-eah','verified',CURRENT_TIMESTAMP),
  ('tr-hosp-balikesir-ataturk','hospital','TR','Türkiye','Balıkesir Atatürk Şehir Hastanesi','balıkesir atatürk şehir hastanesi','SBÜ','https://sbu.edu.tr/saglik-hizmeti/saglik-uygulama-ve-arastirma-merkezleri/saglik-bakanligi-egitim-ve-arastirma-hastaneleri/','balikesir-ataturk-sehir-hastanesi','verified',CURRENT_TIMESTAMP),
  ('tr-hosp-diyarbakir-gazi','hospital','TR','Türkiye','Diyarbakır Gazi Yaşargil Eğitim ve Araştırma Hastanesi','diyarbakır gazi yaşargil eğitim ve araştırma hastanesi','SBÜ','https://sbu.edu.tr/saglik-hizmeti/saglik-uygulama-ve-arastirma-merkezleri/saglik-bakanligi-egitim-ve-arastirma-hastaneleri/','diyarbakir-gazi-yasargil-eah','verified',CURRENT_TIMESTAMP),
  ('tr-hosp-elazig-fethi-sekin','hospital','TR','Türkiye','Elazığ Fethi Sekin Şehir Hastanesi','elazığ fethi sekin şehir hastanesi','SBÜ','https://sbu.edu.tr/saglik-hizmeti/saglik-uygulama-ve-arastirma-merkezleri/saglik-bakanligi-egitim-ve-arastirma-hastaneleri/','elazig-fethi-sekin-sehir-hastanesi','verified',CURRENT_TIMESTAMP),
  ('tr-hosp-eskisehir-sehir','hospital','TR','Türkiye','Eskişehir Şehir Hastanesi','eskişehir şehir hastanesi','SBÜ','https://sbu.edu.tr/saglik-hizmeti/saglik-uygulama-ve-arastirma-merkezleri/saglik-bakanligi-egitim-ve-arastirma-hastaneleri/','eskisehir-sehir-hastanesi','verified',CURRENT_TIMESTAMP);

INSERT OR IGNORE INTO institution_affiliations
  (id,academic_unit_id,institution_id,relationship_type,source_name,source_url,source_record_id,verification_status,last_verified_at)
VALUES
  ('tr-sbu-aff-001','tr-sbu-fac-adana','tr-hosp-adana-sehir','joint_use_affiliation','SBÜ','https://sbu.edu.tr/saglik-hizmeti/saglik-uygulama-ve-arastirma-merkezleri/saglik-bakanligi-egitim-ve-arastirma-hastaneleri/','001','verified',CURRENT_TIMESTAMP),
  ('tr-sbu-aff-002','tr-sbu-fac-bursa','tr-hosp-bursa-yuksek-ihtisas','joint_use_affiliation','SBÜ','https://sbu.edu.tr/saglik-hizmeti/saglik-uygulama-ve-arastirma-merkezleri/saglik-bakanligi-egitim-ve-arastirma-hastaneleri/','002','verified',CURRENT_TIMESTAMP),
  ('tr-sbu-aff-003','tr-sbu-fac-bursa','tr-hosp-bursa-sehir','joint_use_affiliation','SBÜ','https://sbu.edu.tr/saglik-hizmeti/saglik-uygulama-ve-arastirma-merkezleri/saglik-bakanligi-egitim-ve-arastirma-hastaneleri/','003','verified',CURRENT_TIMESTAMP),
  ('tr-sbu-aff-004','tr-sbu-fac-erzurum','tr-hosp-erzurum-bolge','joint_use_affiliation','SBÜ','https://sbu.edu.tr/saglik-hizmeti/saglik-uygulama-ve-arastirma-merkezleri/saglik-bakanligi-egitim-ve-arastirma-hastaneleri/','004','verified',CURRENT_TIMESTAMP),
  ('tr-sbu-aff-005','tr-sbu-fac-gulhane','tr-hosp-ankara-eah','joint_use_affiliation','SBÜ','https://sbu.edu.tr/saglik-hizmeti/saglik-uygulama-ve-arastirma-merkezleri/saglik-bakanligi-egitim-ve-arastirma-hastaneleri/','005','verified',CURRENT_TIMESTAMP),
  ('tr-sbu-aff-006','tr-sbu-fac-gulhane','tr-hosp-ankara-sehir','joint_use_affiliation','SBÜ','https://sbu.edu.tr/saglik-hizmeti/saglik-uygulama-ve-arastirma-merkezleri/saglik-bakanligi-egitim-ve-arastirma-hastaneleri/','006','verified',CURRENT_TIMESTAMP),
  ('tr-sbu-aff-007','tr-sbu-fac-gulhane','tr-hosp-ataturk-sanatoryum','joint_use_affiliation','SBÜ','https://sbu.edu.tr/saglik-hizmeti/saglik-uygulama-ve-arastirma-merkezleri/saglik-bakanligi-egitim-ve-arastirma-hastaneleri/','007','verified',CURRENT_TIMESTAMP),
  ('tr-sbu-aff-008','tr-sbu-fac-gulhane','tr-hosp-diskapi','joint_use_affiliation','SBÜ','https://sbu.edu.tr/saglik-hizmeti/saglik-uygulama-ve-arastirma-merkezleri/saglik-bakanligi-egitim-ve-arastirma-hastaneleri/','008','verified',CURRENT_TIMESTAMP),
  ('tr-sbu-aff-009','tr-sbu-fac-gulhane','tr-hosp-ankara-onkoloji','joint_use_affiliation','SBÜ','https://sbu.edu.tr/saglik-hizmeti/saglik-uygulama-ve-arastirma-merkezleri/saglik-bakanligi-egitim-ve-arastirma-hastaneleri/','009','verified',CURRENT_TIMESTAMP),
  ('tr-sbu-aff-010','tr-sbu-fac-gulhane','tr-hosp-sami-ulus','joint_use_affiliation','SBÜ','https://sbu.edu.tr/saglik-hizmeti/saglik-uygulama-ve-arastirma-merkezleri/saglik-bakanligi-egitim-ve-arastirma-hastaneleri/','010','verified',CURRENT_TIMESTAMP),
  ('tr-sbu-aff-011','tr-sbu-fac-gulhane','tr-hosp-etlik-zubeyde','joint_use_affiliation','SBÜ','https://sbu.edu.tr/saglik-hizmeti/saglik-uygulama-ve-arastirma-merkezleri/saglik-bakanligi-egitim-ve-arastirma-hastaneleri/','011','verified',CURRENT_TIMESTAMP),
  ('tr-sbu-aff-012','tr-sbu-fac-gulhane','tr-hosp-gaziler-ftr','joint_use_affiliation','SBÜ','https://sbu.edu.tr/saglik-hizmeti/saglik-uygulama-ve-arastirma-merkezleri/saglik-bakanligi-egitim-ve-arastirma-hastaneleri/','012','verified',CURRENT_TIMESTAMP),
  ('tr-sbu-aff-013','tr-sbu-fac-gulhane','tr-hosp-gulhane','joint_use_affiliation','SBÜ','https://sbu.edu.tr/saglik-hizmeti/saglik-uygulama-ve-arastirma-merkezleri/saglik-bakanligi-egitim-ve-arastirma-hastaneleri/','013','verified',CURRENT_TIMESTAMP),
  ('tr-sbu-aff-014','tr-sbu-fac-gulhane','tr-hosp-ulucanlar-goz','joint_use_affiliation','SBÜ','https://sbu.edu.tr/saglik-hizmeti/saglik-uygulama-ve-arastirma-merkezleri/saglik-bakanligi-egitim-ve-arastirma-hastaneleri/','014','verified',CURRENT_TIMESTAMP),
  ('tr-sbu-aff-015','tr-sbu-fac-gulhane','tr-hosp-etlik-sehir','joint_use_affiliation','SBÜ','https://sbu.edu.tr/saglik-hizmeti/saglik-uygulama-ve-arastirma-merkezleri/saglik-bakanligi-egitim-ve-arastirma-hastaneleri/','015','verified',CURRENT_TIMESTAMP),
  ('tr-sbu-aff-016','tr-sbu-fac-gulhane','tr-hosp-sincan','joint_use_affiliation','SBÜ','https://sbu.edu.tr/saglik-hizmeti/saglik-uygulama-ve-arastirma-merkezleri/saglik-bakanligi-egitim-ve-arastirma-hastaneleri/','016','verified',CURRENT_TIMESTAMP),
  ('tr-sbu-aff-017','tr-sbu-fac-gulhane','tr-hosp-antalya-sehir','joint_use_affiliation','SBÜ','https://sbu.edu.tr/saglik-hizmeti/saglik-uygulama-ve-arastirma-merkezleri/saglik-bakanligi-egitim-ve-arastirma-hastaneleri/','017','verified',CURRENT_TIMESTAMP),
  ('tr-sbu-aff-018','tr-sbu-fac-gulhane','tr-hosp-gaziantep-sehir','joint_use_affiliation','SBÜ','https://sbu.edu.tr/saglik-hizmeti/saglik-uygulama-ve-arastirma-merkezleri/saglik-bakanligi-egitim-ve-arastirma-hastaneleri/','018','verified',CURRENT_TIMESTAMP),
  ('tr-sbu-aff-019','tr-sbu-fac-hamidiye-dis','tr-hosp-sultanbeyli-agiz-dis','joint_use_affiliation','SBÜ','https://sbu.edu.tr/saglik-hizmeti/saglik-uygulama-ve-arastirma-merkezleri/saglik-bakanligi-egitim-ve-arastirma-hastaneleri/','019','verified',CURRENT_TIMESTAMP),
  ('tr-sbu-aff-020','tr-sbu-fac-hamidiye','tr-hosp-antalya-eah','joint_use_affiliation','SBÜ','https://sbu.edu.tr/saglik-hizmeti/saglik-uygulama-ve-arastirma-merkezleri/saglik-bakanligi-egitim-ve-arastirma-hastaneleri/','020','verified',CURRENT_TIMESTAMP),
  ('tr-sbu-aff-021','tr-sbu-fac-hamidiye','tr-hosp-balikesir-ataturk','joint_use_affiliation','SBÜ','https://sbu.edu.tr/saglik-hizmeti/saglik-uygulama-ve-arastirma-merkezleri/saglik-bakanligi-egitim-ve-arastirma-hastaneleri/','021','verified',CURRENT_TIMESTAMP),
  ('tr-sbu-aff-022','tr-sbu-fac-hamidiye','tr-hosp-diyarbakir-gazi','joint_use_affiliation','SBÜ','https://sbu.edu.tr/saglik-hizmeti/saglik-uygulama-ve-arastirma-merkezleri/saglik-bakanligi-egitim-ve-arastirma-hastaneleri/','022','verified',CURRENT_TIMESTAMP),
  ('tr-sbu-aff-023','tr-sbu-fac-hamidiye','tr-hosp-elazig-fethi-sekin','joint_use_affiliation','SBÜ','https://sbu.edu.tr/saglik-hizmeti/saglik-uygulama-ve-arastirma-merkezleri/saglik-bakanligi-egitim-ve-arastirma-hastaneleri/','023','verified',CURRENT_TIMESTAMP),
  ('tr-sbu-aff-024','tr-sbu-fac-hamidiye','tr-hosp-eskisehir-sehir','joint_use_affiliation','SBÜ','https://sbu.edu.tr/saglik-hizmeti/saglik-uygulama-ve-arastirma-merkezleri/saglik-bakanligi-egitim-ve-arastirma-hastaneleri/','024','verified',CURRENT_TIMESTAMP);

INSERT OR IGNORE INTO institution_aliases(id,institution_id,alias,normalized_alias,language_code) VALUES
  ('tr-adana-h-a1','tr-hosp-adana-sehir','Adana City Hospital','adana city hospital','en'),
  ('tr-bursa-hi-a1','tr-hosp-bursa-yuksek-ihtisas','Bursa Yüksek İhtisas EAH','bursa yüksek ihtisas eah','tr'),
  ('tr-bursa-sehir-a1','tr-hosp-bursa-sehir','Bursa City Hospital','bursa city hospital','en'),
  ('tr-ankara-eah-a1','tr-hosp-ankara-eah','Ankara EAH','ankara eah','tr'),
  ('tr-ankara-sehir-a1','tr-hosp-ankara-sehir','Ankara Bilkent Şehir Hastanesi','ankara bilkent şehir hastanesi','tr'),
  ('tr-gulhane-a1','tr-hosp-gulhane','Gülhane EAH','gülhane eah','tr'),
  ('tr-antalya-eah-a1','tr-hosp-antalya-eah','Antalya EAH','antalya eah','tr'),
  ('tr-diyarbakir-gazi-a1','tr-hosp-diyarbakir-gazi','Gazi Yaşargil EAH','gazi yaşargil eah','tr');
