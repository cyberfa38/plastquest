import catalogue from "../src/data/institutions.global.v1.json";

type Institution = {
  id: string;
  type: string;
  countryCode: string;
  countryName: string;
  name: string;
  source: string;
  sourceUrl?: string | null;
  sourceRecordId?: string;
  aliases?: Array<{ name: string; language?: string }>;
};

type Snapshot = { institutions: Institution[] };
const snapshot = catalogue as Snapshot;
const CACHE_TTL_MS = 6 * 60 * 60 * 1000;
const providerCache = new Map<string, { expiresAt: number; rows: Institution[] }>();

function normalize(value: string): string {
  return value.normalize("NFKD").replace(/[\u0300-\u036f]/g, "")
    .replace(/ı/g, "i").toLocaleLowerCase("en")
    .replace(/[^a-z0-9]+/g, " ").trim().replace(/\s+/g, " ");
}

function score(value: string, query: string): number {
  const candidate = normalize(value);
  if (!candidate) return 0;
  if (candidate === query) return 1000;
  if (candidate.startsWith(query)) return 900;
  if (candidate.split(" ").some(token => token.startsWith(query))) return 800;
  if (candidate.includes(" " + query)) return 700;
  if (candidate.includes(query)) return 500;
  const parts = query.split(" ").filter(Boolean);
  if (parts.length > 1 && parts.every(part => candidate.includes(part))) return 300;
  return 0;
}

function fromCache(key: string): Institution[] | null {
  const entry = providerCache.get(key);
  if (!entry) return null;
  if (entry.expiresAt <= Date.now()) {
    providerCache.delete(key);
    return null;
  }
  return entry.rows;
}
function saveCache(key: string, rows: Institution[]): Institution[] {
  providerCache.set(key, { expiresAt: Date.now() + CACHE_TTL_MS, rows });
  return rows;
}
async function cachedFetch(key: string, loader: () => Promise<Institution[]>): Promise<Institution[]> {
  const hit = fromCache(key);
  if (hit) return hit;
  const rows = await loader();
  return saveCache(key, rows);
}

async function fetchRor(query: string, type: string, country: string): Promise<Institution[]> {
  if (!["university", "hospital", "clinic"].includes(type)) return [];
  const cacheKey = ["ROR", country, type, normalize(query)].join(":");
  return cachedFetch(cacheKey, async () => {
    const rorTypes = type === "university" ? ["education"] :
      type === "hospital" ? ["healthcare", "education", "facility"] : ["healthcare", "facility"];
    const variants = [...new Set([
      query,
      query.replace(/\s+(hospital|clinic|medical\s+center|medical\s+centre)$/i, "").trim(),
      query.replace(/\s+(university\s+hospital|hospital|clinic|medical\s+center|medical\s+centre)$/i, "").trim()
    ].filter(Boolean))];
    const output: Institution[] = [];
    outer: for (const rorType of rorTypes) {
      for (const term of variants) {
        const filter = "types:" + rorType + (country ? ",country.country_code:" + country : "");
        for (let page = 1; page <= 3 && output.length < 50; page++) {
          const endpoint = "https://api.ror.org/v2/organizations?query=" +
            encodeURIComponent(term) + "&filter=" + encodeURIComponent(filter) +
            "&page=" + page + "&page_size=20";
          const response = await fetch(endpoint, {
            headers: { Accept: "application/json" },
            signal: AbortSignal.timeout(4500)
          });
          if (!response.ok) break;
          const payload: any = await response.json();
          const items = Array.isArray(payload?.items) ? payload.items : [];
          if (!items.length) break;
          for (const record of items) {
            if (output.length >= 50) break;
            if (record?.status !== "active" || !Array.isArray(record.types) || !record.types.includes(rorType)) continue;
            const rorId = typeof record.id === "string" ? record.id : "";
            const names = Array.isArray(record.names) ? record.names : [];
            const main = names.find((n: any) => Array.isArray(n.types) && n.types.includes("ror_display"))?.value;
            if (!rorId || typeof main !== "string" || !main.trim()) continue;
            const candidateNames = names.map((n: any) => typeof n?.value === "string" ? n.value : "");
            const normalizedNames = candidateNames.map(normalize);
            const q = normalize(term);
            if (!normalizedNames.some((name: string) =>
              name.includes(q) || name.split(" ").some((token: string) => token.startsWith(q)))) continue;
            if (type === "hospital") {
              const hospitalTerms = /\b(hospital|hospitals|clinic|clinics|medical center|medical centre|university hospital|hospital universitario|centro hospitalario|centro hospitalar|hôpital|ospedale|krankenhaus|klinikum|ziekenhuis|sjukhus|sykehus)\b/;
              if (!record.types.some((v: string) => v === "healthcare" || v === "facility") &&
                  !normalizedNames.some((name: string) => hospitalTerms.test(name))) continue;
            }
            const locations = Array.isArray(record.locations) ? record.locations : [];
            const matching = country ? locations.find((entry: any) =>
              String(entry?.geonames_details?.country_code || "").toUpperCase() === country) : null;
            const location = (matching || locations[0])?.geonames_details || null;
            const countryCode = typeof location?.country_code === "string" ? location.country_code.toUpperCase() : "";
            if (country && (!matching || countryCode !== country)) continue;
            const id = "ror:" + rorId.split("/").filter(Boolean).pop();
            output.push({
              id, type, countryCode, countryName: String(location?.country_name || ""),
              name: main.trim(), source: "ROR", sourceUrl: "https://ror.org/" + id.slice(4),
              sourceRecordId: rorId,
              aliases: names.filter((n: any) => typeof n?.value === "string" && n.value.trim() !== main.trim())
                .map((n: any) => ({ name: n.value.trim(), language: n.lang || "" }))
            });
          }
        }
        if (output.length) break outer;
      }
    }
    return output;
  });
}

async function fetchNhsOds(query: string): Promise<Institution[]> {
  const key = "NHS-ODS:GB:hospital:" + normalize(query);
  return cachedFetch(key, async () => {
    const params = new URLSearchParams({
      Name: query, Status: "Active", OrgRecordClass: "RC2", Limit: "20", _format: "json"
    });
    const response = await fetch("https://directory.spineservices.nhs.uk/ORD/2-0-0/organisations?" + params,
      { headers: { Accept: "application/json" }, signal: AbortSignal.timeout(3500) });
    if (!response.ok) return [];
    const payload: any = await response.json();
    const rows = Array.isArray(payload?.Organisations) ? payload.Organisations : [];
    return rows.slice(0, 20).flatMap((record: any) => {
      const orgId = typeof record?.OrgId === "string" ? record.OrgId.trim().toUpperCase() : "";
      const name = typeof record?.Name === "string" ? record.Name.trim().replace(/\s+/g, " ") : "";
      const status = String(record?.Status || "").toLowerCase();
      const cls = String(record?.OrgRecordClass || "").toUpperCase();
      const role = String(record?.PrimaryRoleDescription || "").toLowerCase();
      if (!/^[A-Z0-9]{1,20}$/.test(orgId) || name.length < 3 || status !== "active" ||
          cls !== "RC2" || (!name.toLowerCase().includes("hospital") && !role.includes("hospital"))) return [];
      return [{
        id: "nhs-ods:" + orgId, type: "hospital", countryCode: "GB",
        countryName: "United Kingdom", name, source: "NHS-ODS",
        sourceUrl: "https://directory.spineservices.nhs.uk/ORD/2-0-0/organisations/" + encodeURIComponent(orgId),
        sourceRecordId: orgId, aliases: []
      }];
    });
  });
}

async function fetchCms(query: string): Promise<Institution[]> {
  const key = "CMS-HOSPITALS:US:" + normalize(query);
  return cachedFetch(key, async () => {
    const params = new URLSearchParams({ limit: "50" });
    params.set("conditions[0][property]", "facility_name");
    params.set("conditions[0][value]", query);
    params.set("conditions[0][operator]", "CONTAINS");
    const response = await fetch("https://data.cms.gov/provider-data/api/1/datastore/query/xubh-q36u/0?" + params,
      { headers: { Accept: "application/json" }, signal: AbortSignal.timeout(4500) });
    if (!response.ok) return [];
    const payload: any = await response.json();
    const rows = Array.isArray(payload?.data) ? payload.data :
      Array.isArray(payload?.results) ? payload.results : [];
    return rows.slice(0, 50).flatMap((record: any) => {
      const id = String(record?.facility_id || "").trim();
      const name = typeof record?.facility_name === "string" ? record.facility_name.trim().replace(/\s+/g, " ") : "";
      if (!id || name.length < 3 || !normalize(name).includes(normalize(query))) return [];
      const city = String(record?.citytown || "").trim();
      const state = String(record?.state || "").trim();
      const address = String(record?.address || "").trim();
      return [{
        id: "cms:" + id, type: "hospital", countryCode: "US", countryName: "United States",
        name, source: "CMS", sourceUrl: "https://data.cms.gov/provider-data/dataset/xubh-q36u",
        sourceRecordId: id,
        aliases: [ [name, [city, state].filter(Boolean).join(", "), address].filter(Boolean).join(" · ") ]
          .filter(Boolean).map(value => ({ name: value, language: "en" }))
      }];
    });
  });
}

function decodeHtml(value: string): string {
  return value.replace(/<br\s*\/?>/gi, " ").replace(/<[^>]*>/g, " ")
    .replace(/&nbsp;/gi, " ").replace(/&amp;/gi, "&").replace(/&quot;/gi, '"')
    .replace(/&#39;|&apos;/gi, "'").replace(/&aacute;/gi, "á").replace(/&eacute;/gi, "é")
    .replace(/&iacute;/gi, "í").replace(/&oacute;/gi, "ó").replace(/&uacute;/gi, "ú")
    .replace(/&ntilde;/gi, "ñ").replace(/&uuml;/gi, "ü").replace(/&ccedil;/gi, "ç")
    .replace(/&#(\d+);/g, (_m, n) => String.fromCharCode(Number(n)))
    .replace(/&#x([0-9a-f]+);/gi, (_m, n) => String.fromCodePoint(parseInt(n, 16)))
    .replace(/\s+/g, " ").trim();
}

async function fetchRegcess(query: string): Promise<Institution[]> {
  const key = "REGCESS:ES:hospital:" + normalize(query);
  return cachedFetch(key, async () => {
    const formUrl = "https://regcess.mscbs.es/regcessWeb/inicioBuscarCentrosAction.do";
    const formResponse = await fetch(formUrl, {
      headers: { Accept: "text/html" }, signal: AbortSignal.timeout(4500)
    });
    if (!formResponse.ok) return [];
    const cookieValues = (formResponse.headers as any).getSetCookie?.() ||
      [formResponse.headers.get("set-cookie") || ""];
    const cookie = cookieValues.map((v: string) => v.split(";")[0]).filter(Boolean).join("; ");
    const html = new TextDecoder("iso-8859-1").decode(await formResponse.arrayBuffer());
    const formTag = /<form\b[^>]*>/i.exec(html)?.[0] || "";
    const action = /\baction=["']([^"']+)["']/i.exec(formTag)?.[1];
    const inputs = [...html.matchAll(/<input\b[^>]*>/gi)].map(m => m[0]);
    const tokenTag = inputs.find(tag => /\bname=["']org\.apache\.struts\.taglib\.html\.TOKEN["']/i.test(tag)) || "";
    const token = /\bvalue=["']([^"']+)["']/i.exec(tokenTag)?.[1];
    if (!action || !token) return [];
    const data = new URLSearchParams({
      "org.apache.struts.taglib.html.TOKEN": token, metodo: "", comboPadre: "",
      vieneDesdePantallaFormulario: "true", codCentro: "", nombreVia: "", numeroVia: "",
      nombreCentro: query, codAgente: "-1", provincia: "-1", municipio: "-1",
      codTipoVia: "-1", codServicio: "", codTipoDependencia: ""
    });
    for (const code of ["C11", "C12", "C13", "C14"]) data.append("alTipoCentros", code);
    const result = await fetch(new URL(action, formUrl).toString(), {
      method: "POST",
      headers: {
        Accept: "text/html", "Content-Type": "application/x-www-form-urlencoded",
        Referer: formUrl, Origin: "https://regcess.mscbs.es", ...(cookie ? { Cookie: cookie } : {})
      },
      body: data.toString(), signal: AbortSignal.timeout(4500)
    });
    if (!result.ok) return [];
    const resultHtml = new TextDecoder("iso-8859-1").decode(await result.arrayBuffer());
    if (!resultHtml.includes("listadoCentros.jsp") || !/<tr\b/i.test(resultHtml) || !resultHtml.includes("CCN")) return [];
    const rows = [...resultHtml.matchAll(/<tr\b[\s\S]*?<\/tr>/gi)];
    const output: Institution[] = [];
    for (const row of rows) {
      const cells = [...row[0].matchAll(/<t[dh]\b[^>]*>([\s\S]*?)<\/t[dh]>/gi)].map(m => decodeHtml(m[1]));
      if (cells.length < 7) continue;
      const ccn = cells[0].trim(), name = cells[1].trim().replace(/\s+/g, " ");
      const region = cells[3] || "", province = cells[4] || "", city = cells[5] || "", category = cells[6] || "";
      if (!/^\d{8,12}$/.test(ccn) || name.length < 3 || !/hospitales/i.test(category) ||
          !normalize(name).includes(normalize(query))) continue;
      const location = [city, province, region].filter(Boolean).join(", ");
      output.push({
        id: "regcess:" + ccn, type: "hospital", countryCode: "ES", countryName: "Spain",
        name, source: "REGCESS",
        sourceUrl: formUrl, sourceRecordId: ccn,
        aliases: location ? [{ name: location, language: "es" }] : []
      });
      if (output.length >= 50) break;
    }
    return output;
  });
}

function sourcePriority(source: string): number {
  if (source === "FINESS+") return 5;
  if (source === "ROR") return 4;
  if (["NHS-ODS", "CMS", "REGCESS"].includes(source)) return 3;
  return 2;
}

export async function searchInstitutionDirectory(
  queryInput: string, type: string, countryInput: string
): Promise<Institution[]> {
  const query = queryInput.trim().replace(/[%_\\]/g, " ").slice(0, 100);
  const country = countryInput.trim().toUpperCase();
  if (query.length < 2 || !["university", "hospital", "clinic", "research"].includes(type) ||
      (country && !/^[A-Z]{2}$/.test(country))) return [];

  const q = normalize(query);
  const staticRows = snapshot.institutions.filter(item =>
    item.type === type && (!country || item.countryCode === country)
  ).map(item => ({
    item, score: Math.max(score(item.name, q),
      ...(item.aliases || []).map(alias => score(alias.name, q)), 0)
  })).filter(entry => entry.score > 0)
    .sort((a, b) => b.score - a.score || a.item.name.localeCompare(b.item.name))
    .slice(0, 5000).map(entry => entry.item);

  const remote: Institution[] = [];
  const safe = async (label: string, fn: () => Promise<Institution[]>) => {
    try { remote.push(...await fn()); }
    catch (error) { console.warn("[PLASTQUEST institution directory " + label + "]",
      error instanceof Error ? error.message : "lookup_failed"); }
  };
  if (["university", "hospital", "clinic"].includes(type))
    await safe("ROR", () => fetchRor(query, type, country));
  if (type === "hospital" && country === "GB" && query.length >= 3)
    await safe("NHS ODS", () => fetchNhsOds(query));
  if (type === "hospital" && country === "US" && query.length >= 2)
    await safe("CMS", () => fetchCms(query));
  if (type === "hospital" && country === "ES" && query.length >= 3)
    await safe("REGCESS", () => fetchRegcess(query));

  const unique = new Map<string, Institution>();
  for (const item of [...staticRows, ...remote]) {
    const identity = [item.type, item.countryCode, normalize(item.name)].join(":");
    const existing = unique.get(identity);
    if (!existing || sourcePriority(item.source) > sourcePriority(existing.source)) unique.set(identity, item);
  }
  return [...unique.values()].sort((a, b) =>
    Math.max(score(b.name, q), ...(b.aliases || []).map(x => score(x.name, q)), 0) -
    Math.max(score(a.name, q), ...(a.aliases || []).map(x => score(x.name, q)), 0) ||
    a.name.localeCompare(b.name)
  ).slice(0, 500);
}
