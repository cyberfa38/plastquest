import { createHash } from "node:crypto";
import { mkdir, rm, writeFile } from "node:fs/promises";
import path from "node:path";

const VERSION = "2026";
const COUNTRIES = [
  { code: "FR", name: "France", source: "FINESS+/Agence du Numérique en Santé via Eurostat GISCO" },
  { code: "IT", name: "Italy", source: "Ministero della Salute via Eurostat GISCO" },\n  { code: "NL", name: "Netherlands", source: "RIVM via Eurostat GISCO" },
];
const OUTPUT_DIR = process.env.INSTITUTION_IMPORT_DIR || ".tmp-institution-import";
const BATCH_SIZE = 25;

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
function statements(country, feature) {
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
    `INSERT INTO institutions (id,institution_type,country_code,country_name,official_name,normalized_name,source_name,source_url,source_record_id,verification_status,last_verified_at,updated_at) VALUES (${sql(identity.id)},'hospital',${sql(country.code)},${sql(country.name)},${sql(displayName)},${sql(normalized)},${sql(sourceName)},${sql(sourceUrl)},${sql(identity.sourceId)},'verified',CURRENT_TIMESTAMP,CURRENT_TIMESTAMP) ON CONFLICT(source_name,source_record_id) DO UPDATE SET official_name=excluded.official_name,normalized_name=excluded.normalized_name,source_url=excluded.source_url,verification_status='verified',last_verified_at=CURRENT_TIMESTAMP,updated_at=CURRENT_TIMESTAMP;`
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
let batch = [];
let batchNumber = 0;
async function flush() {
  if (!batch.length) return;
  batchNumber += 1;
  const file = path.join(OUTPUT_DIR, `batch-${String(batchNumber).padStart(4, "0")}.sql`);
  await writeFile(file, `${batch.join("\n")}\n`, "utf8");
  batch = [];
}
for (const country of COUNTRIES) {
  const url = `https://gisco-services.ec.europa.eu/pub/healthcare/${VERSION}/geojson/${country.code}.geojson`;
  const response = await fetch(url, { headers: { Accept: "application/geo+json, application/json" }, signal: AbortSignal.timeout(90000) });
  if (!response.ok) throw new Error(`GISCO ${country.code} download failed: HTTP ${response.status}`);
  const payload = await response.json();
  if (!Array.isArray(payload?.features)) throw new Error(`GISCO ${country.code} response is not a GeoJSON FeatureCollection`);
  let countryCount = 0;
  for (const feature of payload.features) {
    const statementsForFeature = statements(country, feature);
    if (!statementsForFeature.length) continue;
    batch.push(...statementsForFeature);
    total += 1;
    countryCount += 1;
    if (batch.length >= BATCH_SIZE * 5) await flush();
  }
  process.stdout.write(`Prepared ${countryCount} ${country.code} healthcare records from ${url}\n`);
}
await flush();
if (!total) throw new Error("No institution records were generated; refusing an empty import.");
process.stdout.write(`Prepared ${total} institution records in ${batchNumber} SQL batches at ${OUTPUT_DIR}\n`);
