# Global institution directory: source registry

Last reviewed: 2026-12-19

## Product contract

- Every ISO 3166-1 alpha-2 country code is selectable, independently of catalogue coverage.
- A selectable country is not a promise that every hospital, clinic, university, or training site in that country has already been imported.
- A directory entry is marked `verified` only when it has a traceable registry/source record or has passed the documented admin review workflow.
- Preserve the source name, source record ID, source URL, country code, institution type, and verification timestamp for imported records.
- Do not scrape sites whose terms prohibit automated collection. Do not infer missing data or label user-submitted suggestions as verified.
- Prefer official national registers for healthcare facilities and ROR for global research/education organisations. Keep source-specific adapters separate so one provider's schema does not leak into the common directory.

## Global baseline

| Source | Intended use | Coverage and limitations | Integration policy |
|---|---|---|---|
| [Research Organization Registry (ROR)](https://ror.org/) | Universities, research organisations, and some healthcare organisations | Global, but not a complete hospital/clinic register. The REST API is intended for search/retrieval, returns up to 20 records per page, and is not a substitute for the full data dump. | Use the public v2 REST API for typeahead search. The adapter follows the 20-record page limit and retrieves up to three pages (maximum 50 valid results) per query. Apply country and type filters at the source. Do not claim exhaustive healthcare coverage. |

ROR documentation: https://ror.readme.io/docs/rest-api, https://ror.readme.io/docs/api-filtering, https://ror.readme.io/docs/api-paging

## European Union hospital baseline

| Source | Intended use | Coverage and limitations | Integration policy |
|---|---|---|---|
| [Eurostat GISCO healthcare services](https://gisco-services.ec.europa.eu/pub/healthcare/metadata.pdf) | A harmonised baseline of the main healthcare services considered hospitals by participating countries | The 2026_04 dataset combines national official registers, but definitions, reference dates, completeness, and update frequency differ by country. It may include some facilities without inpatient services. Per-country source licences must be checked. | Scheduled import is enabled for France (Open Licence 2.0), Italy (Italian Open Data Licence v2.0), and the Netherlands (RIVM/VZinfo open-data publication with attribution). Source country, stable record ID, snapshot URL, and verification timestamp are retained. Do not treat this as a complete EU census. |

## Priority national healthcare sources

| Country | Source | What it covers | Access / licensing notes | Status |
|---|---|---|---|---|
| US (US) | [CMS Hospital General Information](https://data.cms.gov/provider-data/dataset/xubh-q36u) | Hospitals registered with Medicare; includes hospital name, address, phone, type, and other fields. Not every US healthcare facility or every non-Medicare facility. | US government data is public domain; CMS requests attribution and prohibits implying government endorsement. | Live typeahead plus scheduled national import through the official paginated CMS datastore API; source-limited coverage is disclosed. |
| UK (GB) | [NHS England Organisation Data Service (ODS)](https://digital.nhs.uk/services/organisation-data-service) | Health and social care organisations across England and Wales, with some wider UK records supplied by independent national sources. Coverage must be checked by nation; do not treat one ODS endpoint as a complete UK-wide register. | ODS reference data is published under the Open Government Licence. ORD API is open access, but consumers should stay below 5 requests/second. ORD is under review for deprecation; the FHIR R4 API is the intended successor. Scotland and Northern Ireland require separate sources. | Existing live typeahead adapter; migration to FHIR R4 and separate national coverage remain planned. |
| France (FR) | [FINESS+ structures](https://www.data.gouv.fr/datasets/finess-structures-1); [monthly FINESS+ CSV conversion](https://www.data.gouv.fr/datasets/finess-en-csv-conversion-mensuelle-de-finess) | Daily national register of legal entities, operating geographic entities, and cooperation groups; includes inactive/closed records and requires status/type filtering. The monthly CSV conversion provides roughly 175,000 establishments (over 100,000 active), legal entities, and groups; the establishments CSV is available at a stable resource URL and uses semicolon-delimited UTF-8. | FINESS+ / converted dataset: Open Licence 2.0. The converter republishes source values and documents known anomalies; preserve original source IDs and status, cite ANS and data.gouv.fr, and record the monthly snapshot date. | GISCO baseline and FINESS+ monthly CSV national importer implemented in the catalogue refresh workflow. Only active sanitary hospital categories are imported; first production import is pending workflow validation. |
| Germany (DE) | [Statistical Offices Krankenhausverzeichnis 2025](https://www.destatis.de/DE/Themen/Gesellschaft-Umwelt/Gesundheit/Krankenhaeuser/Publikationen/Downloads-Krankenhaeuser/https://www.statistikportal.de/de/veroeffentlichungen/krankenhausverzeichnis (published 2024 XLSX: https://www.statistikportal.de/sites/default/files/2026-06/krankenhausverzeichnis_24.xlsx)) | Official directory (reference date 31.12.2025) of hospitals and preventive/rehabilitation facilities, including names, addresses, contacts, ownership, and bed/department information. | Published 14 December 2026. The statistical offices state the data may be reused without restriction, including reproduction and redistribution, with source attribution. Pin the reporting year and source file in each import batch. | 2025 XLSX URL and reuse terms verified; workbook download/column mapping and importer validation remain pending. |
| Italy (IT) | [Ministero della Salute – ASL and inpatient facilities](https://www.salute.gov.it/new/it/banche-dati/elenco-aziende-sanitarie-locali-e-strutture-di-ricovero/); [Open Data portal](https://www.dati.salute.gov.it/) | National list of local health authorities and public/private active inpatient facilities. The ministry page currently lists active inpatient facilities as of 1 October 2026 and annual updates. | The ministry's open-data portal publishes CSV under Italian Open Data Licence v2.0; the 2026 ministry page also provides an XLSX. Preserve the source's facility code, activity status, and reference date. | GISCO hospital baseline scheduled import enabled. The 2026-10-01 active-facility workbook is the preferred national-import candidate; schema mapping and import validation pending. |
| Spain (ES) | [REGCESS](https://www.sanidad.gob.es/estadEstudios/sistInfSanit/centrosServicios/regcess/consulta/home.htm) | National public register of authorised health centres, services, and establishments. The public search supports hospital classes C1.1–C1.4; outpatient and other facility classes are excluded from hospital results. | The Ministry permits commercial and non-commercial reuse with source and last-update attribution; preserve the source record CCN and do not imply complete coverage. | Live typeahead adapter implemented for C1.1–C1.4. Results are cached for 10 minutes and source CCN is retained. Full national catalogue import and source update-date ingestion remain separate work. |
| Netherlands (NL) | [RIVM/VZinfo hospital locations](https://www.vzinfo.nl/documenten/ziekenhuislocaties-2025) | National hospital-location list; the published list distinguishes hospital organisations/sites and includes a reference date. It is not a full register of every healthcare provider. | VZinfo states the data are freely reusable with clear attribution. GISCO's 2023 source entry is marked Open Data. | GISCO hospital baseline scheduled import enabled. |
| Türkiye (TR) | Ministry of Health facility directories; [SBÜ affiliated training hospitals](https://sbu.edu.tr/saglik-hizmeti/saglik-uygulama-ve-arastirma-merkezleri/saglik-bakanligi-egitim-ve-arastirma-hastaneleri/); [SHGM hospital/facility directory](https://shgmshpdb.saglik.gov.tr/Siteagaci) | Official sources are fragmented by institution type. SBÜ publishes a named list of affiliated Ministry training hospitals; SHGM pages expose province-organised facility listings. These are useful for discovery and manual cross-checking, not proof of a complete national hospital register. | Do not scrape HealthTürkiye or other portals without confirmed reuse terms/API permission. Use an authorised API, openly licensed dataset, or manually curated records with a traceable official source URL and review date. | Manual official-source curation is viable for training hospitals and selected public/private facilities; automated bulk import remains blocked pending clear dataset reuse terms. |

## Türkiye catalogue: phase 1

- ULAKBİM's public university directory is used as the provenance source for the first ten Türkiye university records. The imported official display names remain in Turkish; English display names are not guessed. The source directory includes KKTC and international institutions, so only entries independently identified as Türkiye-based are seeded.
- The official [SBÜ affiliated Ministry training hospital directory](https://sbu.edu.tr/saglik-hizmeti/saglik-uygulama-ve-arastirma-merkezleri/saglik-bakanligi-egitim-ve-arastirma-hastaneleri/) supplies hospital names and faculty-to-hospital pairs. Phase 1 seeds the first 24 listed pairs and their distinct hospital records.
- SBÜ's own institutional overview describes these as Ministry hospitals under joint-use/affiliation protocols, not hospitals owned by the university. The schema therefore stores faculties as academic units and links them to separately selectable hospital records through `institution_affiliations.relationship_type='joint_use_affiliation'`.
- Migrations: `0059_turkey_institution_catalogue_phase1.sql` (initial university/SBÜ affiliation seed), `0063` (additional verified university catalogue records), and `0064_turkey_ministry_hospital_catalogue_phase1.sql` (36 public hospitals curated from six provincial health directorate directories). These are verified starter records, not an exhaustive Turkish university or hospital register. Further records should be added only after source-level cross-checking and duplicate reconciliation.
- The phase-1 public-hospital additions cover official directory entries from Ankara, Aydın, Gaziantep, Şanlıurfa, Bayburt, and Siirt. The source directory is retained per migration/PR; the records do not imply a complete Ministry of Health census.
- Source references: https://veri.ulakbim.gov.tr/universiteler ; https://sbu.edu.tr/saglik-hizmeti/saglik-uygulama-ve-arastirma-merkezleri/saglik-bakanligi-egitim-ve-arastirma-hastaneleri/ ; https://sbu.edu.tr/universitemiz/kurumsal-bilgilerimiz/genel-bilgiler/

## National catalogue import candidates reviewed 2026-12-19

- **Germany:** Destatis published the 2025 hospital and preventive/rehabilitation directory on 14 December 2026 (reference date 31 December 2025). Reuse is unrestricted with attribution. The official XLSX is approximately 2 MB. It includes hospital and preventive/rehabilitation facilities; the importer must preserve source facility type and must not silently present rehabilitation-only providers as acute hospitals.
- **France:** FINESS+ replaced the former FINESS feed in July 2026. The monthly CSV conversion is refreshed from the ANS FINESS+ monthly snapshot and provides a stable establishments-only CSV URL, semicolon delimiter, UTF-8 BOM, and an Open Licence 2.0 notice. It includes active and inactive entities, so import only records whose source status and category qualify as hospitals; keep the source FINESS identifier and snapshot date. The converter documents known source anomalies, which must not be silently corrected during import.
- **Italy:** The Ministry's 2026 national page lists public and private active inpatient facilities as of 1 October 2026, with annual updates. The open-data portal states Italian Open Data Licence v2.0 for CSV datasets. Import should use the active-facility register, preserve the ministry's facility code and reference date, and distinguish hospital organisations from individual sites where the source does so.
- These sources have been reviewed and selected, but **no new national records are claimed as imported** until a reproducible parser, source-field mapping, duplicate checks, and D1 import validation are complete.

## Import and verification rules

1. **Source adapter:** each source gets a small adapter that maps its official ID, name, country, city/address, type, status, source URL, licence, and source update date into the common schema.
2. **Type mapping:** map only categories supported by the source's official classification. Do not turn every healthcare provider into a hospital.
3. **Identity:** use `source_name + source_record_id` as the stable source identity. Keep the source ID stable across refreshes.
4. **Deduplication:** do not merge records solely because their names look similar. Prefer official identifiers; use country, city, address, and parent/site relationships as supporting evidence.
5. **Aliases:** preserve official acronyms and multilingual names as aliases. Never overwrite the official display name with a translated guess.
6. **Status:** inactive/closed records must not appear in the default picker. Keep historical source status where available.
7. **Refresh:** store source publication/update date and `last_verified_at`. Refresh cadence follows the source's own publication schedule.
8. **User suggestions:** suggestions remain pending until an administrator checks the official source. Admin approval must not fabricate a source ID or imply registry verification where none exists.
9. **Attribution:** retain source attribution in the directory metadata and any admin export. Follow each dataset's exact licence and attribution requirements.
10. **Coverage reporting:** report coverage by country and institution type. Never show a country as "complete" unless completeness has been measured against a defined official source.

## Initial rollout order

1. ROR global search for universities/research organisations and healthcare organisations that ROR actually contains (20 records per page; use paging only when the query needs it).
2. US CMS hospitals (live typeahead adapter; Medicare-registered facilities only).
3. UK ODS (live typeahead adapter for England/Wales; Scotland and Northern Ireland need separate sources).
4. Spain REGCESS (live typeahead for authorised C1.1–C1.4 hospitals; full national catalogue import remains separate).
5. France FINESS+ full-register adapter.
6. Germany Destatis 2024 hospital workbook importer.
7. Italy Ministry of Health full active-facility dataset.
8. Expand Türkiye's official-source curation and reconcile duplicates across provincial directories.
9. Add further national sources only after access, reuse terms, and type mappings are verified.

## Known implementation boundary

The current live directory has:
- all 249 ISO country codes in the onboarding and account profile selectors;
- verified local records and multilingual aliases;
- user institution suggestions with admin review;
- ROR v2 search fallback for university and hospital queries, filtered by selected country and type;
- NHS ODS typeahead for selected UK hospital searches (England/Wales coverage only);
- CMS typeahead for US Medicare-registered hospitals (not a complete US facility register);
- Spain REGCESS typeahead for authorised hospital classes C1.1–C1.4;
- scheduled Eurostat GISCO hospital snapshot imports for France, Italy, and the Netherlands;
- manually curated, source-traceable Türkiye university and public-hospital records (see the phase notes below).

The national sources above are the import roadmap, not a claim that their complete datasets are already loaded.

## Automated catalogue refresh

- `scripts/import-eu-hospital-catalogs.mjs` downloads the 2026 GISCO GeoJSON country extracts for France, Italy, and the Netherlands, maps hospital/site names and location aliases, and emits bounded SQL batches.
- `.github/workflows/import-eu-institution-catalogs.yml` imports those batches into remote D1 on main-branch updates, manual dispatch, and quarterly schedule. It uses the repository's existing Cloudflare deployment secrets and does not commit source data or generated SQL.
- The importer is idempotent on `source_name + source_record_id`. It refreshes matching records and aliases; it does not automatically delete or deactivate records absent from a later snapshot.
- Spain remains excluded from automated import until its download/reuse terms are verified. Germany is kept as a separate Destatis workbook import because the GISCO metadata does not state a clear reuse licence for its country extract.


## Türkiye – Ministry health-tourism authorised facilities (supplemental)
- Source: Turkish Ministry of Health, Department of Health Tourism, authorised health facilities list: https://shgmturizmdb.saglik.gov.tr/TR-25360/yetkili-saglik-tesisleri-ve-araci-kuruluslar.html
- Machine-readable transcription: TurkClinics Guide dataset, accessed 29 October 2026, CC BY 4.0: https://github.com/turkclinicsguide/licensed-health-tourism-facilities-turkey
- 680 facilities across 55 provinces: 545 hospitals (including dental and university hospitals) and 135 medical centres. Imported as hospital/clinic records respectively.
- This is a health-tourism-authorised subset and is not a complete national register of all licensed Turkish hospitals. It supplements the curated provincial and university sources; do not infer that absence means a facility is unlicensed.


## National hospital catalogues – Germany, Italy and UK home nations
- Germany: Destatis 2024 national directory (reference date 31 December 2025), official XLSX, unrestricted reuse with attribution: https://www.destatis.de/DE/Themen/Gesellschaft-Umwelt/Gesundheit/Krankenhaeuser/Publikationen/Downloads-Krankenhaeuser/https://www.statistikportal.de/de/veroeffentlichungen/krankenhausverzeichnis (published 2024 XLSX: https://www.statistikportal.de/sites/default/files/2026-06/krankenhausverzeichnis_24.xlsx)
- Italy: Ministry of Health / NSIS active public and private inpatient facilities at 1 October 2026 is the authoritative annual source, but its XLSX download endpoint is protected and did not expose a stable downloadable URL to the automated importer. Italy therefore remains on the current Eurostat GISCO catalogue until a stable official download is available: https://www.salute.gov.it/new/it/banche-dati/elenco-aziende-sanitarie-locali-e-strutture-di-ricovero/
- United States: CMS Hospital General Information, current CSV distribution retrieved through the official paginated Provider Data Catalog API (stable dataset ID, index 0); only Medicare-registered hospitals, not every US healthcare facility. Source dataset: https://data.cms.gov/provider-data/dataset/xubh-q36u ; API guidance: https://data.cms.gov/provider-data/about/faq .
- Scotland: Public Health Scotland current NHS hospitals CSV, all open NHS hospitals (not acute-only), monthly snapshot, UK Open Government Licence: https://www.opendata.nhs.scot/dataset/hospital-codes
- Northern Ireland: HSCNI Service Finder official hospital table, category-filtered to Hospital rows: https://online.hscni.net/hsc-service-finder/
- Import implementation: `scripts/import-national-hospital-catalogs.py` imports Germany, UK home-nation and US CMS sources. It uses stable source IDs where available, deterministic fallback IDs otherwise, generates SQL batches, enforces minimum row-count guards, and writes stale-record finalizers only after all sources pass validation.
- Scope caveat: Germany's Destatis directory includes both hospitals and preventive/rehabilitation facilities; the importer must only include rows explicitly classified as hospitals. UK Scotland list includes all NHS hospitals, not only acute hospitals. Northern Ireland Service Finder is an official HSC service list, not a complete private-sector hospital register.


### Germany hospital-name mapping correction
- In the Destatis 2024 `KHV_2024` sheet, the legal hospital/operator name is stored separately from the site label. The importer now uses the legal name as `official_name` and preserves the site label, postal code, city and address as searchable aliases/fields. This avoids displaying location-code strings such as `01 64646 Heppenheim` as the hospital's name.
