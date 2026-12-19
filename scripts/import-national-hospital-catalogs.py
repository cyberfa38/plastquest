#!/usr/bin/env python3
"""Import official national hospital registers for Germany, Italy and UK home nations."""
import csv, hashlib, html, io, json, os, re, sys, time, urllib.request, urllib.parse, urllib.error
from datetime import date
from html.parser import HTMLParser
from pathlib import Path
from openpyxl import load_workbook

OUT = Path(os.environ.get("INSTITUTION_IMPORT_DIR", ".tmp-institution-import"))
OUT.mkdir(parents=True, exist_ok=True)
TODAY = date.today().isoformat()
SNAPSHOT_ID = TODAY
BATCH = []
FILES = []
COUNTS = {}
def q(v):
    return "'" + str(v or "").replace("\x00","").replace("'","''") + "'"
def norm(s):
    return re.sub(r"\s+"," ",str(s or "").strip()).casefold()
def identity(country, source, name, address, city, source_id=""):
    raw = source_id or "|".join((country,norm(name),norm(address),norm(city)))
    rid = hashlib.sha256(raw.encode()).hexdigest()[:32]
    return rid, f"{source}:{rid}"
def add(country, country_name, source, source_url, name, address="", city="", postcode="", source_id="", aliases=()):
    name = re.sub(r"\s+"," ",str(name or "")).strip()
    if len(name) < 3: return
    rid, iid = identity(country,source,name,address,city,source_id)
    normalized = norm(name)
    BATCH.append(
      "INSERT INTO institutions (id,institution_type,country_code,country_name,official_name,normalized_name,source_name,source_url,source_record_id,verification_status,last_verified_at,updated_at,catalogue_active,source_snapshot_id) "
      f"VALUES ({q(iid)},'hospital',{q(country)},{q(country_name)},{q(name)},{q(normalized)},{q(source)},{q(source_url)},{q(rid)},'verified',CURRENT_TIMESTAMP,CURRENT_TIMESTAMP,1,{q(SNAPSHOT_ID)}) "
      "ON CONFLICT(source_name,source_record_id) DO UPDATE SET official_name=excluded.official_name,normalized_name=excluded.normalized_name,source_url=excluded.source_url,verification_status='verified',last_verified_at=CURRENT_TIMESTAMP,updated_at=CURRENT_TIMESTAMP,catalogue_active=1,source_snapshot_id=excluded.source_snapshot_id WHERE institutions.official_name<>excluded.official_name OR institutions.normalized_name<>excluded.normalized_name OR institutions.source_url<>excluded.source_url OR institutions.verification_status<>'verified' OR institutions.catalogue_active<>1 OR COALESCE(institutions.source_snapshot_id,'')<>COALESCE(excluded.source_snapshot_id,'');"
    )
    vals = list(aliases) + [address, city, postcode, " ".join(x for x in (postcode,city) if x)]
    seen=set()
    for a in vals:
        a = re.sub(r"\s+"," ",str(a or "")).strip()
        na=norm(a)
        if not na or na == normalized or na in seen: continue
        seen.add(na)
        aid = hashlib.sha256((iid+"|"+na).encode()).hexdigest()[:32]
        BATCH.append(f"INSERT OR IGNORE INTO institution_aliases (id,institution_id,alias,normalized_alias,language_code) VALUES ({q(source+'-alias:'+aid)},{q(iid)},{q(a)},{q(na)},NULL);")
def flush():
    if not BATCH: return
    path=OUT/f"national-{len(FILES)+1:04d}.sql"
    path.write_text("\n".join(BATCH)+"\n",encoding="utf-8")
    FILES.append(path); BATCH.clear()
def get(url, attempts=4):
    req=urllib.request.Request(url,headers={"User-Agent":"PLASTQUEST-institution-directory/1.0","Accept":"*/*"})
    last_error=None
    for attempt in range(1,attempts+1):
        try:
            with urllib.request.urlopen(req,timeout=120) as r: return r.read()
        except urllib.error.HTTPError as exc:
            if exc.code < 500 and exc.code != 429: raise
            last_error=exc
        except (urllib.error.URLError, TimeoutError) as exc:
            last_error=exc
        if attempt < attempts:
            delay=min(15,1.5*(2**(attempt-1)))
            print(f"Retrying {url} after transient download failure (attempt {attempt+1}/{attempts})...")
            time.sleep(delay)
    raise last_error or RuntimeError(f"Download failed after {attempts} attempts: {url}")
def key(s):
    return re.sub(r"[^a-z0-9]+","",str(s or "").casefold().replace("ä","ae").replace("ö","oe").replace("ü","ue").replace("ß","ss"))
def pick(headers, patterns):
    for p in patterns:
        for i,h in enumerate(headers):
            if p in key(h): return i
    return None
def workbook_rows(data, country, source, source_url, min_count, name_patterns, address_patterns, city_patterns, postcode_patterns, id_patterns=(), allow_sheet=None):
    wb=load_workbook(io.BytesIO(data),read_only=True,data_only=True)
    count=0; diagnostics=[]
    for ws in wb.worksheets:
        if allow_sheet and not allow_sheet(ws.title): continue
        rows=ws.iter_rows(values_only=True)
        sample=[]
        header=None; row_iter=None; indices=None
        for rn,row in enumerate(rows,1):
            vals=[str(v).strip() if v is not None else "" for v in row]
            if rn<=8: sample.append(vals[:14])
            ni=pick(vals,name_patterns); ai=pick(vals,address_patterns); ci=pick(vals,city_patterns)
            if ni is not None and (ci is not None or ai is not None):
                header=vals; indices=(ni,ai,ci,pick(vals,postcode_patterns),pick(vals,id_patterns)); row_iter=rows; break
        if header is None:
            diagnostics.append({"sheet":ws.title,"sample":sample}); continue
        ni,ai,ci,pi,ri=indices
        for row in row_iter:
            vals=[str(v).strip() if v is not None else "" for v in row]
            if ni>=len(vals): continue
            name=vals[ni]
            if not name or len(name)<3: continue
            address=vals[ai] if ai is not None and ai<len(vals) else ""
            city=vals[ci] if ci is not None and ci<len(vals) else ""
            postcode=vals[pi] if pi is not None and pi<len(vals) else ""
            sid=vals[ri] if ri is not None and ri<len(vals) else ""
            add(country,{"DE":"Germany","IT":"Italy"}[country],source,source_url,name,address,city,postcode,sid)
            count+=1
    if count < min_count:
        raise RuntimeError(f"{source} produced {count} records; expected >= {min_count}. Header diagnostics: {json.dumps(diagnostics,ensure_ascii=False)[:5000]}")
    COUNTS[source]=count
    flush()
class LinkParser(HTMLParser):
    def __init__(self): super().__init__(); self.href=None; self.links=[]
    def handle_starttag(self,tag,attrs):
        if tag=="a":
            self.href=dict(attrs).get("href"); self.text=""
    def handle_data(self,data):
        if self.href is not None: self.text += data
    def handle_endtag(self,tag):
        if tag=="a" and self.href is not None:
            self.links.append((self.href,self.text.strip())); self.href=None
# Germany: official Statistikportal/Destatis national directory (reference date 31 Dec 2024).
# KHV_2024 contains hospitals; RHV_2024 is the separate prevention/rehabilitation sheet and is intentionally excluded.
de_url="https://www.statistikportal.de/sites/default/files/2026-06/krankenhausverzeichnis_24.xlsx"
de_data=get(de_url)
SNAPSHOT_ID=hashlib.sha256(de_data).hexdigest()[:20]
de_wb=load_workbook(io.BytesIO(de_data),read_only=True,data_only=True)
if " KHV_2024" not in de_wb.sheetnames:
    raise RuntimeError(f"Destatis workbook has no expected hospital sheet: {de_wb.sheetnames}")
de_count=0
for row in de_wb[" KHV_2024"].iter_rows(values_only=True):
    if len(row)<10: continue
    hospital_code="|".join(str(x or "").strip() for x in row[:4])
    if not hospital_code.replace("|","").isdigit(): continue
    legal_name=str(row[4] or "").strip()
    site_name=str(row[5] or "").strip()
    name=legal_name or site_name
    street=" ".join(str(x or "").strip() for x in row[6:8]).strip()
    postcode=str(row[8] or "").strip()
    city=str(row[9] or "").strip()
    if len(name)<3 or not postcode or not city: continue
    add("DE","Germany","DE-DESTatis-2024",de_url,name,street,city,postcode,hospital_code,[site_name])
    de_count+=1
if de_count<1000: raise RuntimeError(f"Destatis KHV_2024 produced only {de_count} hospital sites.")
COUNTS["DE-DESTatis-2024"]=de_count
flush()
print(f"DE-DESTatis-2024 imported {de_count} hospital sites; RHV_2024 rehabilitation sheet excluded.")
# Italy: Ministry dataset is documented but its protected XLSX endpoint is not currently automatable.
# Scotland: complete current NHS hospitals CSV (not acute-only).
sc_url="https://www.opendata.nhs.scot/dataset/cbd1802e-0e04-4282-88eb-d7bdcfb120f0/resource/c698f450-eeed-41a0-88f7-c1e40a568acc/download/hospitals.csv"
sc_data=get(sc_url)
SNAPSHOT_ID=hashlib.sha256(sc_data).hexdigest()[:20]
sc_text=sc_data.decode("utf-8-sig")
sc_rows=list(csv.DictReader(io.StringIO(sc_text)))
if len(sc_rows)<100: raise RuntimeError(f"Scotland hospital list unexpectedly small: {len(sc_rows)}")
for r in sc_rows:
    name=r.get("HospitalName","").strip()
    address=", ".join(x for x in [r.get("AddressLine1",""),r.get("AddressLine2",""),r.get("AddressLine3","")] if x)
    city=r.get("AddressLine4","") or r.get("CouncilArea","")
    postcode=r.get("Postcode","")
    add("GB","United Kingdom","UK-Scotland-PHS",sc_url,name,address,city,postcode,r.get("HospitalCode",""))
COUNTS["UK-Scotland-PHS"]=len(sc_rows); flush()
# Northern Ireland: official HSCNI service finder hospital table.
ni_url="https://online.hscni.net/hsc-service-finder/"
ni_data=get(ni_url)
SNAPSHOT_ID=hashlib.sha256(ni_data).hexdigest()[:20]
ni_html=ni_data.decode("utf-8","replace")
# The published page's accessible table is pipe/tabular content rendered in HTML. Parse table rows/cells.
class TableParser(HTMLParser):
    def __init__(self): super().__init__(); self.rows=[]; self.row=None; self.cell=None
    def handle_starttag(self,t,a):
        if t=="tr": self.row=[]
        elif t in ("td","th") and self.row is not None: self.cell=""
    def handle_data(self,d):
        if self.cell is not None: self.cell+=d
    def handle_endtag(self,t):
        if t in ("td","th") and self.cell is not None:
            self.row.append(re.sub(r"\s+"," ",self.cell).strip()); self.cell=None
        elif t=="tr" and self.row is not None:
            if self.row: self.rows.append(self.row)
            self.row=None
tp=TableParser(); tp.feed(ni_html)
ni_count=0
for row in tp.rows:
    if len(row)<7: continue
    if key(row[0])!="hospital": continue
    name,address1,address2,city,county,postcode=row[1:7]
    add("GB","United Kingdom","UK-NI-HSCNI",ni_url,name,", ".join(x for x in (address1,address2) if x),city,postcode,"|".join((name,postcode,city)))
    ni_count+=1
if ni_count<25: raise RuntimeError(f"Northern Ireland HSCNI hospital source returned only {ni_count} hospitals.")
COUNTS["UK-NI-HSCNI"]=ni_count; flush()
# United States: CMS Hospital General Information national register.
# The dataset ID is stable; index 0 is the current CSV distribution. Page the official API in bounded batches.
cms_api_base="https://data.cms.gov/provider-data/api/1/datastore/query/xubh-q36u/0"
cms_source_url="https://data.cms.gov/provider-data/dataset/xubh-q36u"
cms_rows=[]; cms_total=None; cms_limit=1000; cms_offset=0
while cms_offset < 10000:
    cms_query=urllib.parse.urlencode({"limit":str(cms_limit),"offset":str(cms_offset)})
    cms_payload=json.loads(get(cms_api_base+"?"+cms_query))
    page=cms_payload.get("data") if isinstance(cms_payload.get("data"),list) else cms_payload.get("results")
    if not isinstance(page,list):
        raise RuntimeError(f"CMS API returned an unexpected response at offset {cms_offset}: {list(cms_payload)[:12]}")
    if cms_total is None:
        try: cms_total=int(cms_payload.get("count") or cms_payload.get("total") or 0)
        except (TypeError,ValueError): cms_total=None
    cms_rows.extend(page)
    if not page or len(page)<cms_limit: break
    cms_offset+=len(page)
if cms_total is not None and cms_total>0 and len(cms_rows)<cms_total:
    raise RuntimeError(f"CMS API pagination incomplete: received {len(cms_rows)} of {cms_total} records.")
SNAPSHOT_ID=hashlib.sha256(json.dumps(cms_rows,sort_keys=True,ensure_ascii=False,separators=(",",":")).encode("utf-8")).hexdigest()[:20]
cms_snapshot_id=SNAPSHOT_ID
cms_seen=set(); cms_count=0
for row in cms_rows:
    facility_id=str(row.get("facility_id") or "").strip()
    name=str(row.get("facility_name") or "").strip()
    if not facility_id or not name or facility_id in cms_seen: continue
    cms_seen.add(facility_id)
    city=str(row.get("citytown") or "").strip()
    state=str(row.get("state") or "").strip()
    postcode=str(row.get("zip_code") or "").strip()
    address=str(row.get("address") or "").strip()
    phone=str(row.get("telephone_number") or "").strip()
    hospital_type=str(row.get("hospital_type") or "").strip()
    aliases=[", ".join(x for x in (city,state) if x), " ".join(x for x in (postcode,city,state) if x), phone, hospital_type]
    normalized=norm(name)
    cms_id="cms:"+facility_id
    BATCH.append(
      "INSERT INTO institutions (id,institution_type,country_code,country_name,official_name,normalized_name,source_name,source_url,source_record_id,verification_status,last_verified_at,updated_at,catalogue_active,source_snapshot_id) "
      f"VALUES ({q(cms_id)},'hospital','US','United States',{q(name)},{q(normalized)},'CMS',{q(cms_source_url)},{q(facility_id)},'verified',CURRENT_TIMESTAMP,CURRENT_TIMESTAMP,1,{q(cms_snapshot_id)}) "
      "ON CONFLICT(source_name,source_record_id) DO UPDATE SET official_name=excluded.official_name,normalized_name=excluded.normalized_name,source_url=excluded.source_url,verification_status='verified',last_verified_at=CURRENT_TIMESTAMP,updated_at=CURRENT_TIMESTAMP,catalogue_active=1,source_snapshot_id=excluded.source_snapshot_id WHERE institutions.official_name<>excluded.official_name OR institutions.normalized_name<>excluded.normalized_name OR institutions.source_url<>excluded.source_url OR institutions.catalogue_active<>1 OR COALESCE(institutions.source_snapshot_id,'')<>COALESCE(excluded.source_snapshot_id,'');"
    )
    seen_aliases=set()
    for alias in aliases+[address,city,postcode]:
        alias=re.sub(r"\\s+"," ",str(alias or "")).strip()
        alias_normalized=norm(alias)
        if not alias_normalized or alias_normalized==normalized or alias_normalized in seen_aliases: continue
        seen_aliases.add(alias_normalized)
        alias_id=hashlib.sha256((cms_id+"|"+alias_normalized).encode()).hexdigest()[:32]
        BATCH.append(f"INSERT OR IGNORE INTO institution_aliases (id,institution_id,alias,normalized_alias,language_code) VALUES ({q('CMS-alias:'+alias_id)},{q(cms_id)},{q(alias)},{q(alias_normalized)},'en');")
    cms_count+=1
    if len(BATCH)>=1000: flush()
if cms_count<4000:
    raise RuntimeError(f"CMS Hospital General Information returned only {cms_count} unique facilities; expected >= 4000. Refusing partial US catalogue import.")
if cms_total is not None and cms_total>0 and cms_count!=cms_total:
    raise RuntimeError(f"CMS unique facility count {cms_count} does not match API total {cms_total}.")
COUNTS["US-CMS-Hospital-General-Information"]=cms_count
flush()
print(f"US-CMS-Hospital-General-Information imported {cms_count} unique Medicare-registered hospital records from the current CMS API distribution.")
# All snapshot finalizers are written only after every source passes its minimum-count guard.
final=[]
for source,country,snapshot in [("DE-DESTatis-2024","DE",hashlib.sha256(de_data).hexdigest()[:20]),("UK-Scotland-PHS","GB",hashlib.sha256(sc_data).hexdigest()[:20]),("UK-NI-HSCNI","GB",hashlib.sha256(ni_data).hexdigest()[:20]),("CMS","US",cms_snapshot_id)]:
    final.append(f"UPDATE institutions SET catalogue_active=0,updated_at=CURRENT_TIMESTAMP WHERE source_name={q(source)} AND country_code={q(country)} AND COALESCE(source_snapshot_id,'')<>{q(snapshot)};")
(OUT/"finalize-national.sql").write_text("\n".join(final)+"\n",encoding="utf-8")
print(json.dumps({"counts":COUNTS,"total":sum(COUNTS.values()),"batches":[p.name for p in FILES],"finalizer":str(OUT/"finalize-national.sql")},ensure_ascii=False))
