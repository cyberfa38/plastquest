#!/usr/bin/env python3
"""Convert validated institution-import SQL batches into a versioned JSON snapshot.

The importer scripts remain the source adapters. This converter executes their
SQLite-compatible INSERT statements in an isolated in-memory database, then
exports institution and alias records without touching Cloudflare D1.
"""
import json
import sqlite3
from datetime import date
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
IMPORT_DIR = ROOT / ".tmp-institution-import"
OUTPUT = ROOT / "src" / "data" / "institutions.global.v1.json"
TURKEY_SOURCE = ROOT / "src" / "data" / "institutions.tr.v1.json"

if not IMPORT_DIR.is_dir():
    raise SystemExit(f"Missing import directory: {IMPORT_DIR}")

db = sqlite3.connect(":memory:")
db.executescript("""
CREATE TABLE institutions (
  id TEXT PRIMARY KEY,
  institution_type TEXT NOT NULL,
  country_code TEXT NOT NULL,
  country_name TEXT NOT NULL,
  official_name TEXT NOT NULL,
  normalized_name TEXT NOT NULL,
  source_name TEXT NOT NULL,
  source_url TEXT,
  source_record_id TEXT NOT NULL,
  verification_status TEXT NOT NULL,
  last_verified_at TEXT,
  updated_at TEXT,
  catalogue_active INTEGER NOT NULL DEFAULT 1,
  source_snapshot_id TEXT,
  UNIQUE(source_name, source_record_id)
);
CREATE TABLE institution_aliases (
  id TEXT PRIMARY KEY,
  institution_id TEXT NOT NULL,
  alias TEXT NOT NULL,
  normalized_alias TEXT NOT NULL,
  language_code TEXT,
  UNIQUE(institution_id, normalized_alias)
);
""")

sql_files = sorted(
    p for p in IMPORT_DIR.glob("*.sql")
    if not p.name.startswith("finalize-")
)
if not sql_files:
    raise SystemExit("No SQL batches were generated; refusing an empty catalogue.")

for path in sql_files:
    try:
        db.executescript(path.read_text(encoding="utf-8"))
    except sqlite3.Error as exc:
        raise SystemExit(f"Could not validate {path.name}: {exc}") from exc

# Preserve verified Turkish institutions historically seeded by migrations.
# Replay only institution and alias INSERT statements; no D1 connection is used.
turkey_seed_migrations = [
    "0056_turkey_institution_directory_seed.sql",
    "0059_turkey_institution_catalogue_phase1.sql",
    "0060_turkey_university_prefix_catalogue.sql",
    "0061_turkey_sbu_hospital_catalogue_phase2.sql",
    "0062_turkey_university_hospital_catalogue_phase1.sql",
    "0063_turkey_university_directory_phase2.sql",
    "0064_turkey_ministry_hospital_catalogue_phase1.sql",
]
for filename in turkey_seed_migrations:
    migration = ROOT / "migrations" / filename
    if not migration.exists():
        continue
    for statement in migration.read_text(encoding="utf-8").split(";"):
        lines = [line for line in statement.splitlines() if not line.lstrip().startswith("--")]
        normalized = "\n".join(lines).strip()
        if normalized.upper().startswith((
            "INSERT OR IGNORE INTO INSTITUTIONS", "INSERT OR IGNORE INTO INSTITUTION_ALIASES"
        )):
            try:
                db.executescript(normalized + ";")
            except sqlite3.Error as exc:
                raise SystemExit(f"Could not import Turkish seed {filename}: {exc}") from exc

records = {}
for row in db.execute("""
  SELECT id,institution_type,country_code,country_name,official_name,
         source_name,source_url,source_record_id
  FROM institutions
  WHERE catalogue_active=1 AND verification_status='verified'
  ORDER BY country_code,institution_type,official_name
"""):
    iid, kind, code, country, name, source, source_url, source_id = row
    records[iid] = {
        "id": iid, "type": kind, "countryCode": code, "countryName": country,
        "name": name, "source": source, "sourceUrl": source_url,
        "sourceRecordId": source_id, "aliases": []
    }

for iid, alias, language in db.execute("""
  SELECT institution_id,alias,language_code
  FROM institution_aliases ORDER BY institution_id,alias
"""):
    if iid in records:
        records[iid]["aliases"].append({"name": alias, "language": language or ""})

# Retain the independently maintained Turkish catalogue, including universities.
if TURKEY_SOURCE.exists():
    tr = json.loads(TURKEY_SOURCE.read_text(encoding="utf-8"))
    if tr.get("countryCode") != "TR" or not isinstance(tr.get("institutions"), list):
        raise SystemExit("Existing Turkish catalogue failed schema validation.")
    for item in tr["institutions"]:
        if item.get("id") and item.get("name"):
            records[item["id"]] = item

by_country = {}
for item in records.values():
    code = str(item.get("countryCode") or "")
    by_country[code] = by_country.get(code, 0) + 1

required = {"DE": 1000, "FR": 10, "IT": 10, "NL": 10, "GB": 100, "US": 4000, "TR": 500}
for code, minimum in required.items():
    if by_country.get(code, 0) < minimum:
        raise SystemExit(
            f"Country {code} has {by_country.get(code, 0)} records; expected at least {minimum}."
        )

payload = {
    "version": 1,
    "generatedAt": date.today().isoformat(),
    "source": "PLASTQUEST validated national catalogue adapters; source provenance retained",
    "coverage": [
        {"countryCode": code, "recordCount": count, "scope": (
            "Medicare-registered hospitals only" if code == "US" else
            "National/home-nation hospital datasets; source-specific scope applies" if code in {"DE", "GB"} else
            "Active hospital records from national or GISCO source subset"
        )}
        for code, count in sorted(by_country.items())
    ],
    "institutions": sorted(records.values(), key=lambda x: (
        x.get("countryCode", ""), x.get("type", ""), x.get("name", "").casefold()
    ))
}
OUTPUT.write_text(json.dumps(payload, ensure_ascii=False, separators=(",", ":")) + "\n", encoding="utf-8")
print(json.dumps({
    "output": str(OUTPUT.relative_to(ROOT)),
    "total": len(records),
    "countries": by_country
}, ensure_ascii=False))
