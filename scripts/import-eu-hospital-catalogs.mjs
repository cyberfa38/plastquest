import { createHash } from "node:crypto";
import { mkdir, rm, writeFile } from "node:fs/promises";
import { writeFileSync } from "node:fs";
import path from "node:path";

// Source downloads use bounded retries and this source registry is refreshed with the institution catalogue workflow.
const VERSION = "2026";
let FINESS_SNAPSHOT_ID = "";
const COUNTRIES = [
  { code: "FR", name: "France", source: "FINESS+/Agence du Numérique en Santé via Eurostat GISCO" },
  { code: "IT", name: "Italy", source: "Ministero della Salute via Eurostat GISCO" },
  { code: "NL", name: "Netherlands", source: "RIVM via Eurostat GISCO" },
];
const OUTPUT_DIR = process.env.INSTITUTION_IMPORT_DIR || ".tmp-institution-import";
const BATCH_SIZE = 75;

async function fetchWithRetry(url, options = {}, attempts = 4) {
  let lastError;
  for (let attempt = 1; attempt <= attempts; attempt += 1) {
    try {
      const response = await fetch(url, { ...options, signal: AbortSignal.timeout(120000) });
      if (response.ok) return response;
      const error = new Error(`Download failed: HTTP ${response.status} for ${url}`);
      if (response.status < 500 && response.status !== 429) throw error;
      lastError = error;
    } catch (error) {
      lastError = error;
      if (error?.message?.includes("HTTP 4") && !error?.message?.includes("HTTP 429")) throw error;
    }
    if (attempt < attempts) {
      const delay = Math.min(15000, 1500 * (2 ** (attempt - 1)));
      process.stdout.write(`Retrying ${url} after transient download failure (attempt ${attempt + 1}/${attempts})...\\n`);
      await new Promise(resolve => setTimeout(resolve, delay));
    }
  }
  throw lastError || new Error(`Download failed after ${attempts} attempts: ${url}`);
}

function value(props, keys) {
  for (const key of keys) {
    const candidate = props?.[key];
    if (candidate !== undefined && candidate !== null && String(candidate).trim()) {
      return String(candidate).trim();
    }
  }
  return "";
}
function sql(value) {
  return "'" + String(value ?? "").replace(/'/g, "''").replace(/\u0000/g, "") + "'";
}
function stableId(country, recordId, fallback) {
  const sourceId = recordId || createHash("sha256").update(fallback).digest("hex").slice(0, 24);
  return { id: `gisco:${country}:${sourceId}`, sourceId };
}
function statements(country, feature, snapshotId) {
  const p = feature?.properties || {};
  const institutionName = value(p, ["hospital_name", "HOSPITAL_NAME", "name"]);
  const siteName = value(p, ["site_name", "SITE_NAME"]);
  const displayName = siteName && siteName.toLocaleLowerCase() !== institutionName.toLocaleLowerCase()
    ? siteName : institutionName;
  const city = value(p, ["city", "CITY"]);
  const street = value(p, ["street", "STREET"]);
  const address = value(p, ["address", "ADDRESS"]);
  const postcode = value(p, ["postcode", "POSTCODE", "postal_code"]);
  const recordId = value(p, ["id", "ID", "identifier"]);
  if (!displayName || displayName.length < 3) return [];
  const location = [postcode, city].filter(Boolean).join(" ");
  const fallback = [institutionName, siteName, city, street, address].join("|");
  const identity = stableId(country.code, recordId, fallback);
  const sourceName = `Eurostat-GISCO-${country.code}`;
  const sourceUrl = `https://gisco-services.ec.europa.eu/pub/healthcare/${VERSION}/geojson/${country.code}.geojson`;
  const normalized = displayName.toLocaleLowerCase("en-US").replace(/\s+/g, " ").trim();
  const rows = [
    `INSERT INTO institutions (id,institution_type,country_code,country_name,official_name,normalized_name,source_name,source_url,source_record_id,verification_status,last_verified_at,updated_at,catalogue_active,source_snapshot_id) VALUES (${sql(identity.id)},'hospital',${sql(country.code)},${sql(country.name)},${sql(displayName)},${sql(normalized)},${sql(sourceName)},${sql(sourceUrl)},${sql(identity.sourceId)},'verified',CURRENT_TIMESTAMP,CURRENT_TIMESTAMP,1,${sql(snapshotId)}) ON CONFLICT(source_name,source_record_id) DO UPDATE SET official_name=excluded.official_name,normalized_name=excluded.normalized_name,source_url=excluded.source_url,verification_status='verified',last_verified_at=CURRENT_TIMESTAMP,updated_at=CURRENT_TIMESTAMP,catalogue_active=1,source_snapshot_id=excluded.source_snapshot_id WHERE institutions.official_name IS NOT excluded.official_name OR institutions.normalized_name IS NOT excluded.normalized_name OR institutions.source_url IS NOT excluded.source_url OR institutions.catalogue_active IS NOT 1 OR institutions.source_snapshot_id IS NOT excluded.source_snapshot_id;`
  ];
  const aliases = new Set([institutionName, siteName, location, [street, postcode, city].filter(Boolean).join(", ")].filter(Boolean));
  for (const alias of aliases) {
    const normalizedAlias = alias.toLocaleLowerCase("en-US").replace(/\s+/g, " ").trim();
    if (!normalizedAlias || normalizedAlias === normalized) continue;
    rows.push(`INSERT OR IGNORE INTO institution_aliases (id,institution_id,alias,normalized_alias,language_code) VALUES (${sql(`gisco-alias:${country.code}:${createHash("sha256").update(identity.sourceId + "|" + normalizedAlias).digest("hex").slice(0, 32)}`)},${sql(identity.id)},${sql(alias)},${sql(normalizedAlias)},NULL);`);
  }
  return rows;
}

await rm(OUTPUT_DIR, { recursive: true, force: true });
await mkdir(OUTPUT_DIR, { recursive: true });
let total = 0;
const giscoFinalizers = [];
let batch = [];
let batchNumber = 0;
async function flush() {
  if (!batch.length) return;
  batchNumber += 1;
  const file = path.join(OUTPUT_DIR, `batch-${String(batchNumber).padStart(4, "0")}.sql`);
  await writeFile(file, `${batch.join("\n")}\n`, "utf8");
  batch = [];
}
function flushSync() {
  if (!batch.length) return;
  batchNumber += 1;
  const file = path.join(OUTPUT_DIR, `batch-${String(batchNumber).padStart(4, "0")}.sql`);
  writeFileSync(file, `${batch.join("\n")}\n`, "utf8");
  batch = [];
}
for (const country of COUNTRIES) {
  const url = `https://gisco-services.ec.europa.eu/pub/healthcare/${VERSION}/geojson/${country.code}.geojson`;
  const response = await fetchWithRetry(url, { headers: { Accept: "application/geo+json, application/json" } });
  if (!response.ok) throw new Error(`GISCO ${country.code} download failed: HTTP ${response.status}`);
  const raw = Buffer.from(await response.arrayBuffer());
  const snapshotId = createHash("sha256").update(raw).digest("hex").slice(0, 20);
  const payload = JSON.parse(raw.toString("utf8"));
  if (!Array.isArray(payload?.features) || payload.features.length < 10) throw new Error(`GISCO ${country.code} response is not a valid healthcare FeatureCollection`);
  let countryCount = 0;
  for (const feature of payload.features) {
    const statementsForFeature = statements(country, feature, snapshotId);
    if (!statementsForFeature.length) continue;
    batch.push(...statementsForFeature);
    total += 1;
    countryCount += 1;
    if (batch.length >= BATCH_SIZE * 5) await flush();
  }
  if (countryCount < 10) throw new Error(`GISCO ${country.code} produced only ${countryCount} usable hospital records; refusing snapshot finalization.`);
  giscoFinalizers.push(`UPDATE institutions SET catalogue_active=0,updated_at=CURRENT_TIMESTAMP WHERE source_name=${sql(`Eurostat-GISCO-${country.code}`)} AND country_code=${sql(country.code)} AND COALESCE(source_snapshot_id,'')<>${sql(snapshotId)};`);
  process.stdout.write(`Prepared ${countryCount} ${country.code} healthcare records from ${url} (snapshot ${snapshotId})\n`);
}
await flush();
await writeFile(path.join(OUTPUT_DIR, "finalize-gisco.sql"), giscoFinalizers.join("\n") + "\n", "utf8");
// FINESS+ national directory: stable monthly establishments CSV.
const finessUrl = "https://github.com/Irreductix/referentiels-sante/releases/download/donnees-du-mois/finess-etablissements.csv";
const finessResponse = await fetchWithRetry(finessUrl, { headers: { Accept: "text/csv" } });
if (!finessResponse.ok) throw new Error(`FINESS+ download failed: HTTP ${finessResponse.status}`);
const finessText = await finessResponse.text();
FINESS_SNAPSHOT_ID = createHash("sha256").update(finessText, "utf8").digest("hex").slice(0, 20);
let finessColumns = [];
let finessCount = 0;

function parseDelimited(text, delimiter, onRow) {
  let row = [], field = "", quoted = false, first = true;
  for (let i = 0; i < text.length; i++) {
    const ch = text[i];
    if (first) { first = false; if (ch === "\uFEFF") continue; }
    if (quoted) {
      if (ch === '"') { if (text[i + 1] === '"') { field += '"'; i++; } else quoted = false; }
      else field += ch;
      continue;
    }
    if (ch === '"' && field.length === 0) { quoted = true; continue; }
    if (ch === delimiter) { row.push(field); field = ""; continue; }
    if (ch === "\n" || ch === "\r") {
      if (ch === "\r" && text[i + 1] === "\n") i++;
      row.push(field); field = "";
      if (row.some(value => value.length)) onRow(row);
      row = [];
      continue;
    }
    field += ch;
  }
  row.push(field);
  if (row.some(value => value.length)) onRow(row);
}
function finessHospitalStatements(columns, cells) {
  const row = Object.fromEntries(columns.map((column, index) => [column, cells[index] || ""]));
  const finessId = row.finess_et.trim();
  const name = (row.nom_court || row.nom_long || "").trim().replace(/\s+/g, " ");
  const category = (row.categorie_libelle || "").trim();
  if (!/^\d{9}$/.test(finessId) || name.length < 3 || row.etat.trim().toUpperCase() !== "A" ||
      row.domaine.trim().toUpperCase() !== "SAN" ||
      !/(centre hospitalier|h[oô]pital|hopital|centre de lutte contre le cancer)/i.test(category)) return [];
  const id = "finess+:" + finessId;
  const sourceUrl = "https://www.data.gouv.fr/datasets/finess-en-csv-conversion-mensuelle-de-finess";
  const normalized = name.toLocaleLowerCase("fr-FR").normalize("NFKD").replace(/[\u0300-\u036f]/g, "").replace(/\s+/g, " ").trim();
  const statements = [`INSERT INTO institutions (id,institution_type,country_code,country_name,official_name,normalized_name,source_name,source_url,source_record_id,verification_status,last_verified_at,updated_at,catalogue_active,source_snapshot_id) VALUES (${sql(id)},'hospital','FR','France',${sql(name)},${sql(normalized)},'FINESS+',${sql(sourceUrl)},${sql(finessId)},'verified',CURRENT_TIMESTAMP,CURRENT_TIMESTAMP,1,${sql(FINESS_SNAPSHOT_ID)}) ON CONFLICT(source_name,source_record_id) DO UPDATE SET official_name=excluded.official_name,normalized_name=excluded.normalized_name,source_url=excluded.source_url,verification_status='verified',last_verified_at=CURRENT_TIMESTAMP,updated_at=CURRENT_TIMESTAMP,catalogue_active=1,source_snapshot_id=excluded.source_snapshot_id WHERE institutions.official_name IS NOT excluded.official_name OR institutions.normalized_name IS NOT excluded.normalized_name OR institutions.source_url IS NOT excluded.source_url OR institutions.catalogue_active IS NOT 1 OR institutions.source_snapshot_id IS NOT excluded.source_snapshot_id;`];
  const city = (row.commune_acheminement || "").trim();
  const postcode = (row.code_postal || "").trim();
  const alias = [postcode, city].filter(Boolean).join(" ");
  if (alias) {
    const normalizedAlias = alias.toLocaleLowerCase("fr-FR").normalize("NFKD").replace(/[\u0300-\u036f]/g, "").replace(/\s+/g, " ").trim();
    statements.push(`INSERT OR IGNORE INTO institution_aliases (id,institution_id,alias,normalized_alias,language_code) VALUES (${sql("finess+-alias:"+finessId)},${sql(id)},${sql(alias)},${sql(normalizedAlias)},'fr');`);
  }
  return statements;
}


// Guard the CSV parser, source mapping and filtering rules with representative FINESS+ rows.
const csvFixture = '\uFEFFfiness_et;nom_court\r\n"123456789";"Centre ""A"" de test"\r\n';
const parsedFixture = [];
parseDelimited(csvFixture, ";", row => parsedFixture.push(row));
if (parsedFixture.length !== 2 || parsedFixture[1][1] !== 'Centre "A" de test') {
  throw new Error("FINESS+ CSV parser self-test failed.");
}
const fixtureColumns = ["finess_et","nom_court","categorie_libelle","etat","domaine","code_postal","commune_acheminement"];
const activeHospital = ["123456789","Centre Hospitalier de Test","Centre hospitalier (CH)","A","SAN","75001","PARIS"];
const inactiveHospital = ["123456780","Ancien Hôpital","Centre hospitalier (CH)","I","SAN","75001","PARIS"];
const socialFacility = ["123456781","EHPAD de Test","Etablissement d'hébergement pour personnes âgées dépendantes","A","SOC","75001","PARIS"];
if (finessHospitalStatements(fixtureColumns, activeHospital).length !== 2 ||
    finessHospitalStatements(fixtureColumns, inactiveHospital).length !== 0 ||
    finessHospitalStatements(fixtureColumns, socialFacility).length !== 0) {
  throw new Error("FINESS+ source mapping/filter self-test failed.");
}

parseDelimited(finessText, ";", (cells) => {
  if (!finessColumns.length) {
    finessColumns = cells.map(value => value.trim().toLowerCase());
    for (const required of ["finess_et","nom_court","categorie_libelle","etat","domaine","code_postal","commune_acheminement"]) {
      if (!finessColumns.includes(required)) throw new Error(`FINESS+ CSV schema missing required column: ${required}`);
    }
    return;
  }
  const statementsForFacility = finessHospitalStatements(finessColumns, cells);
  if (!statementsForFacility.length) return;
  batch.push(...statementsForFacility);
  total += 1;
  finessCount += 1;
  if (batch.length >= BATCH_SIZE * 5) flushSync();
});
if (!finessCount) throw new Error("FINESS+ returned zero active hospital records; refusing to continue.");

process.stdout.write(`Prepared ${finessCount} active sanitary hospital records from FINESS+ (${finessUrl})\\n`);

// Türkiye Ministry of Health health-tourism authorisation list, transcribed to CC BY 4.0 CSV/JSON.
// This is an additional verified subset, not a claim that it represents every licensed Turkish hospital.
const turkeyUrl = "https://raw.githubusercontent.com/turkclinicsguide/licensed-health-tourism-facilities-turkey/main/data/licensed-health-tourism-facilities-turkey.json";
const turkeyResponse = await fetchWithRetry(turkeyUrl, { headers: { Accept: "application/json" } });
if (!turkeyResponse.ok) throw new Error(`Türkiye health facility catalogue download failed: HTTP ${turkeyResponse.status}`);
const turkeyRaw = Buffer.from(await turkeyResponse.arrayBuffer());
const turkeySnapshotId = createHash("sha256").update(turkeyRaw).digest("hex").slice(0, 20);
const turkeyPayload = JSON.parse(turkeyRaw.toString("utf8"));
if (!Array.isArray(turkeyPayload?.facilities) || turkeyPayload.facilities.length < 500) {
  throw new Error("Türkiye health facility catalogue schema/count validation failed; refusing partial import.");
}
const turkeyTypes = new Map([
  ["Private hospital", "hospital"],
  ["Public hospital", "hospital"],
  ["Public university hospital", "hospital"],
  ["Private (foundation) university hospital", "hospital"],
  ["Public dental hospital", "hospital"],
  ["Private dental hospital", "hospital"],
  ["Private medical centre", "clinic"],
]);
const turkeyCounts = {};
let turkeyCount = 0;
for (const facility of turkeyPayload.facilities) {
  const institutionType = turkeyTypes.get(String(facility.type_en || "").trim());
  if (!institutionType) continue;
  const name = String(facility.name || "").trim().replace(/\s+/g, " ");
  const province = String(facility.province || "").trim();
  const district = String(facility.district || "").trim();
  const address = String(facility.address || "").trim();
  if (name.length < 3 || !province) continue;
  const normalized = name.toLocaleLowerCase("tr-TR").normalize("NFKD").replace(/[\u0300-\u036f]/g, "").replace(/\s+/g, " ").trim();
  const recordKey = [normalized, province.toLocaleLowerCase("tr-TR"), district.toLocaleLowerCase("tr-TR"), institutionType].join("|");
  const recordId = createHash("sha256").update(recordKey).digest("hex").slice(0, 32);
  const id = `tr-healthtourism:${recordId}`;
  const sourceUrl = "https://shgmturizmdb.saglik.gov.tr/TR-25360/yetkili-saglik-tesisleri-ve-araci-kuruluslar.html";
  const sourceName = "TR-HealthTourism-2026";
  const statements = [
    `INSERT INTO institutions (id,institution_type,country_code,country_name,official_name,normalized_name,source_name,source_url,source_record_id,verification_status,last_verified_at,updated_at,catalogue_active,source_snapshot_id) VALUES (${sql(id)},${sql(institutionType)},'TR','Türkiye',${sql(name)},${sql(normalized)},${sql(sourceName)},${sql(sourceUrl)},${sql(recordId)},'verified',CURRENT_TIMESTAMP,CURRENT_TIMESTAMP,1,${sql(turkeySnapshotId)}) ON CONFLICT(source_name,source_record_id) DO UPDATE SET official_name=excluded.official_name,normalized_name=excluded.normalized_name,source_url=excluded.source_url,verification_status='verified',last_verified_at=CURRENT_TIMESTAMP,updated_at=CURRENT_TIMESTAMP,catalogue_active=1,source_snapshot_id=excluded.source_snapshot_id WHERE institutions.official_name IS NOT excluded.official_name OR institutions.normalized_name IS NOT excluded.normalized_name OR institutions.source_url IS NOT excluded.source_url OR institutions.catalogue_active IS NOT 1 OR institutions.source_snapshot_id IS NOT excluded.source_snapshot_id;`
  ];
  const aliases = new Set([province, district ? `${district}, ${province}` : "", address].filter(Boolean));
  for (const alias of aliases) {
    const normalizedAlias = alias.toLocaleLowerCase("tr-TR").normalize("NFKD").replace(/[\u0300-\u036f]/g, "").replace(/\s+/g, " ").trim();
    if (!normalizedAlias || normalizedAlias === normalized) continue;
    const aliasId = `tr-healthtourism-alias:${createHash("sha256").update(recordId + "|" + normalizedAlias).digest("hex").slice(0, 32)}`;
    statements.push(`INSERT OR IGNORE INTO institution_aliases (id,institution_id,alias,normalized_alias,language_code) VALUES (${sql(aliasId)},${sql(id)},${sql(alias)},${sql(normalizedAlias)},'tr');`);
  }
  batch.push(...statements);
  turkeyCount += 1;
  turkeyCounts[facility.type_en] = (turkeyCounts[facility.type_en] || 0) + 1;
  total += 1;
  if (batch.length >= BATCH_SIZE * 5) flushSync();
}
if (turkeyCount < 500) throw new Error(`Türkiye health facility catalogue produced only ${turkeyCount} records; refusing partial import.`);
process.stdout.write(`Prepared ${turkeyCount} Türkiye health-tourism-authorised hospitals/medical centres: ${JSON.stringify(turkeyCounts)}\\n`);
await flush();
if (!total) throw new Error("No institution records were generated; refusing an empty import.");
process.stdout.write(`Prepared ${total} institution records in ${batchNumber} SQL batches at ${OUTPUT_DIR}\n`);
await writeFile(path.join(OUTPUT_DIR, "finalize-finess.sql"), "UPDATE institutions SET catalogue_active=0, updated_at=CURRENT_TIMESTAMP WHERE source_name='FINESS+' AND country_code='FR' AND COALESCE(source_snapshot_id, '') <> '" + FINESS_SNAPSHOT_ID + "';\nUPDATE institutions SET catalogue_active=0, updated_at=CURRENT_TIMESTAMP WHERE source_name='TR-HealthTourism-2026' AND country_code='TR' AND COALESCE(source_snapshot_id, '') <> '" + turkeySnapshotId + "';\n", "utf8");

