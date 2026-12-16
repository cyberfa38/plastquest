# Global institution directory: source registry

Last reviewed: 2026-12-16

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
| [Research Organization Registry (ROR)](https://ror.org/) | Universities, research organisations, and some healthcare organisations | Global, but not a complete hospital/clinic register. The REST API is intended for search/retrieval, returns up to 20 records per page, and is not a substitute for the full data dump. | Use the public v2 REST API for typeahead search. Apply country and type filters at the source. Do not claim exhaustive healthcare coverage. |

ROR documentation: https://ror.readme.io/docs/rest-api, https://ror.readme.io/docs/api-filtering, https://ror.readme.io/docs/api-paging

## Priority national healthcare sources

| Country | Source | What it covers | Access / licensing notes | Status |
|---|---|---|---|---|
| US (US) | [CMS Hospital General Information](https://data.cms.gov/provider-data/dataset/xubh-q36u) | Hospitals registered with Medicare; includes hospital name, address, phone, type, and other fields. Not every US healthcare facility. | US government data is public domain; CMS requests attribution and prohibits implying government endorsement. | Live typeahead adapter implemented; source-limited coverage is disclosed. |
| UK (GB) | [NHS England Organisation Data Service (ODS)](https://digital.nhs.uk/services/organisation-data-service) | Health and social care organisations across England and Wales, with some wider UK records supplied by independent national sources. Coverage must be checked by nation; do not treat one ODS endpoint as a complete UK-wide register. | ODS reference data is published under the Open Government Licence. ORD API is open access, but consumers should stay below 5 requests/second. ORD is under review for deprecation; the FHIR R4 API is the intended successor. Scotland and Northern Ireland require separate sources. | Existing live typeahead adapter; migration to FHIR R4 and separate national coverage remain planned. |
| France (FR) | [FINESS](https://esante.gouv.fr/produits-services/repertoire-finess) | National directory of health, medico-social, social, and health-education structures; records need category filtering to isolate hospitals/clinics. | Official datasets are published through data.gouv.fr as open data. Confirm the exact dataset licence and refresh date at import time. | Suitable for a national import after category mapping and licence check. |
| Germany (DE) | [Statistical Offices Krankenhausverzeichnis 2025](https://www.destatis.de/DE/Themen/Gesellschaft-Umwelt/Gesundheit/Krankenhauser/krankenhausverzeichnis.html) | Official directory of hospitals and preventive/rehabilitation facilities, including names, addresses, contacts, ownership, and bed/department information. | The statistical offices' 2025 directory (published 14 December 2026) may be reused without restriction with source attribution. Pin the reporting year and source file in each import batch. | Suitable for a versioned annual import. |
| Italy (IT) | [Ministero della Salute – ASL and inpatient facilities](https://www.salute.gov.it/new/it/banche-dati/elenco-aziende-sanitarie-locali-e-strutture-di-ricovero/) | National list of local health authorities and public/private active inpatient facilities; the current page references data through 2026 and annual updates. | Some related datasets explicitly use Italian Open Data License v2.0. Confirm the licence attached to the exact file before each import. | Suitable for a versioned annual import after schema and licence review. |
| Spain (ES) | [REGCESS](https://www.sanidad.gob.es/estadEstudios/sistInfSanit/centrosServicios/regcess/consulta/home.htm) | National public register of authorised health centres, services, and establishments. Download area separates C1 hospitals, C2 outpatient providers, C3 services within non-health organisations, and other establishments. | Downloadable official register is available; verify reuse terms and file format before automated ingestion. | Suitable after category mapping and licence review. |
| Türkiye (TR) | Ministry of Health and university sources | Official sources are fragmented by institution type. Health-tourism authorisation lists are not a complete national hospital register. | Do not scrape HealthTürkiye or other restricted portals. Use only an authorised API, an openly licensed official dataset, or manually curated official records. | Continue curated coverage; expand only with an approved source. |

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
3. UK ODS (existing live typeahead adapter for England/Wales; Scotland and Northern Ireland separately).
4. France FINESS.
5. Germany Destatis.
6. Italy Ministry of Health.
7. Spain REGCESS.
8. Türkiye national sources after access/licensing is verified.
9. Expand other countries using the same adapter contract.

## Known implementation boundary

The current live directory has:
- all 249 ISO country codes in the onboarding and account profile selectors;
- verified local records and multilingual aliases;
- user institution suggestions with admin review;
- ROR v2 search fallback for university and hospital queries, filtered by selected country and type;
- NHS ODS typeahead for selected UK hospital searches (England/Wales coverage only);
- CMS typeahead for US Medicare-registered hospitals (not a complete US facility register).

The national sources above are the import roadmap, not a claim that their complete datasets are already loaded.