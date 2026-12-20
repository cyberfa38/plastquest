import { useEffect, useMemo, useState } from 'react';
import { Check, CheckCircle2, Globe2, Pencil, Save } from 'lucide-react';
import CountrySearchField from './CountrySearchField';
import { useI18n } from '../i18n';

type Profile = {
  countryName: string;
  universityName: string;
  currentInstitutionName: string;
  professionalProfilePublic: boolean;
  showCountry: boolean;
  showUniversity: boolean;
  showInstitution: boolean;
};
type Institution = { id: string; type: string; name: string; countryCode: string | null; countryName: string | null; source: string };
const COUNTRY_CODES = ["AD","AE","AF","AG","AI","AL","AM","AO","AQ","AR","AS","AT","AU","AW","AX","AZ","BA","BB","BD","BE","BF","BG","BH","BI","BJ","BL","BM","BN","BO","BQ","BR","BS","BT","BV","BW","BY","BZ","CA","CC","CD","CF","CG","CH","CI","CK","CL","CM","CN","CO","CR","CU","CV","CW","CX","CY","CZ","DE","DJ","DK","DM","DO","DZ","EC","EE","EG","EH","ER","ES","ET","FI","FJ","FK","FM","FO","FR","GA","GB","GD","GE","GF","GG","GH","GI","GL","GM","GN","GP","GQ","GR","GS","GT","GU","GW","GY","HK","HM","HN","HR","HT","HU","ID","IE","IL","IM","IN","IO","IQ","IR","IS","IT","JE","JM","JO","JP","KE","KG","KH","KI","KM","KN","KP","KR","KW","KY","KZ","LA","LB","LC","LI","LK","LR","LS","LT","LU","LV","LY","MA","MC","MD","ME","MF","MG","MH","MK","ML","MM","MN","MO","MP","MQ","MR","MS","MT","MU","MV","MW","MX","MY","MZ","NA","NC","NE","NF","NG","NI","NL","NO","NP","NR","NU","NZ","OM","PA","PE","PF","PG","PH","PK","PL","PM","PN","PR","PS","PT","PW","PY","QA","RE","RO","RS","RU","RW","SA","SB","SC","SD","SE","SG","SH","SI","SJ","SK","SL","SM","SN","SO","SR","SS","ST","SV","SX","SY","SZ","TC","TD","TF","TG","TH","TJ","TK","TL","TM","TN","TO","TR","TT","TV","TW","TZ","UA","UG","UM","US","UY","UZ","VA","VC","VE","VG","VI","VN","VU","WF","WS","YE","YT","ZA","ZM","ZW"];
function countryNameFor(code: string, locale = (typeof document !== 'undefined' ? document.documentElement.lang : 'en')) {
  try { return new Intl.DisplayNames([locale || 'en'], { type: 'region' }).of(code) || code; }
  catch { return new Intl.DisplayNames(['en'], { type: 'region' }).of(code) || code; }
}
function countryCodeFromName(countryName: string) {
  const normalized = countryName.trim().toLocaleLowerCase();
  if (!normalized) return '';
  const aliases: Record<string, string> = { turkey: 'TR', turkiye: 'TR', türkiye: 'TR', 'united states': 'US', 'united states of america': 'US', usa: 'US', us: 'US', 'united kingdom': 'GB', uk: 'GB', britain: 'GB', 'great britain': 'GB' };
  if (aliases[normalized]) return aliases[normalized];
  for (const locale of ['en', 'tr', 'de', 'es', 'fr']) {
    const names = new Intl.DisplayNames([locale], { type: 'region' });
    const match = COUNTRY_CODES.find(code => (names.of(code) || code).toLocaleLowerCase(locale) === normalized);
    if (match) return match;
  }
  return '';
}
const emptyProfile: Profile = { countryName: "", universityName: "", currentInstitutionName: "", professionalProfilePublic: true, showCountry: true, showUniversity: true, showInstitution: true };
function InstitutionPicker({ label, type, countryName, value, onChange, t }: { label: string; type: 'university' | 'hospital'; countryName: string; value: string; onChange: (value: string) => void; t: (key: string) => string }) {
  const [results, setResults] = useState<Institution[]>([]);
  const [loading, setLoading] = useState(false);
  const [suggesting, setSuggesting] = useState(false);
  const [notice, setNotice] = useState("");
  const [selected, setSelected] = useState(false);
  const [searchEnabled, setSearchEnabled] = useState(true);
  const countryCode = countryCodeFromName(countryName);
  useEffect(() => {
    const q = value.trim();
    if (q.length < 2 || selected || !searchEnabled || countryCode !== 'TR') {
      setResults([]);
      return;
    }
    let active = true;
    const timer = window.setTimeout(async () => {
      setLoading(true);
      try {
        const [{ default: catalogue }, { searchTurkeyInstitutions }] = await Promise.all([
          import('../data/institutions.tr.v1.json'),
          import('../data/institutionSearch'),
        ]);
        const matches = searchTurkeyInstitutions(catalogue, q, type, 30);
        if (active) setResults(matches.map(item => ({
          id: item.id, type: item.type, name: item.name,
          countryCode: item.countryCode, countryName: item.countryName, source: item.source,
        })));
      } catch (error) {
        console.error('[institution-picker] local catalogue search failed', error);
        if (active) setResults([]);
      } finally {
        if (active) setLoading(false);
      }
    }, 120);
    return () => { active = false; window.clearTimeout(timer); };
  }, [value, type, countryCode, selected, searchEnabled]);

  const searchGlobalDirectory = async () => {
    const q = value.trim();
    if (q.length < 2 || countryCode === 'TR') return;
    setLoading(true);
    setNotice('');
    try {
      const params = new URLSearchParams({ q, type });
      if (countryCode) params.set('country', countryCode);
      const response = await fetch('/api/institutions/search?' + params.toString(), {
        credentials: 'include', cache: 'no-store',
      });
      const data = response.ok ? await response.json() : {};
      setResults(Array.isArray(data.institutions) ? data.institutions : []);
      if (!Array.isArray(data.institutions) || data.institutions.length === 0) setNotice('No directory match found. You can submit a suggestion.');
    } catch {
      setResults([]);
      setNotice('Directory search failed. Please try again.');
    } finally {
      setLoading(false);
    }
  };
  const suggest = async () => {
    setSuggesting(true); setNotice("");
    try {
      const response = await fetch('/api/institutions/suggest', { method: 'POST', credentials: 'include', headers: { 'content-type': 'application/json' }, body: JSON.stringify({ type, name: value, countryName, countryCode: countryCodeFromName(countryName) }) });
      const data = await response.json();
      if (!response.ok) throw new Error(data.error || 'suggestion_failed');
      setNotice(t('professional.suggested'));
    } catch { setNotice(t('professional.signIn')); }
    finally { setSuggesting(false); }
  };
  return <label className="professional-profile-field"><span>{label}</span><input value={value} maxLength={180} autoComplete="organization" placeholder={type === 'hospital' ? t('professional.hospitalPlaceholder') : t('professional.universityPlaceholder')} onChange={event => { onChange(event.target.value); setSearchEnabled(true); setSelected(false); setResults([]); setNotice(""); }} />{loading && <small>{t('professional.searching')}</small>}{results.length > 0 && <div className="onboarding-institution-results" role="listbox">{results.map(item => <button type="button" key={item.id} onClick={() => { onChange(item.name); setSelected(true); setResults([]); }}><span><b>{item.name}</b><small>{[item.countryName, item.source].filter(Boolean).join(' · ')}</small></span><Check size={16}/></button>)}</div>}{value.trim().length >= 2 && countryCode !== 'TR' && !loading && !selected && <button type="button" className="onboarding-suggest-button" onClick={() => void searchGlobalDirectory()}>Search international directory</button>}{value.trim().length >= 2 && !loading && results.length === 0 && !selected && <button type="button" className="onboarding-suggest-button" disabled={suggesting} onClick={() => void suggest()}>{suggesting ? t('professional.submitting') : t('professional.suggest')}</button>}{notice && <small role="status">{notice}</small>}</label>;
}
export default function ProfessionalProfileEditor() {
  const { t } = useI18n();
  const [profile, setProfile] = useState<Profile>(emptyProfile);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [notice, setNotice] = useState("");
  const [isEditing, setIsEditing] = useState(true);
  const countries = useMemo(() => COUNTRY_CODES.map(code => ({ code, name: countryNameFor(code) })).sort((a,b) => a.name.localeCompare(b.name)), []);
  useEffect(() => {
    let active = true;
    fetch('/api/member/professional-profile', { credentials: 'include', cache: 'no-store' }).then(async response => {
      if (!response.ok) throw new Error('Could not load professional profile');
      const data = await response.json(); const p = data.profile || {};
      if (active) setProfile({ countryName: p.country_name || '', universityName: p.university_name || '', currentInstitutionName: p.current_institution_name || '', professionalProfilePublic: !!p.professional_profile_public, showCountry: !!p.show_country, showUniversity: !!p.show_university, showInstitution: !!p.show_institution });
    }).catch(() => { if (active) setNotice(t('professional.loadFailed')); }).finally(() => { if (active) setLoading(false); });
    return () => { active = false; };
  }, []);
  const update = (patch: Partial<Profile>) => setProfile(current => ({ ...current, ...patch }));
  const save = async () => {
    setSaving(true); setNotice("");
    try {
      const response = await fetch('/api/member/professional-profile', { method: 'POST', credentials: 'include', headers: { 'content-type': 'application/json' }, body: JSON.stringify(profile) });
      const data = await response.json().catch(() => ({}));
      if (!response.ok) throw new Error(typeof data.error === 'string' ? data.error : `Save failed (${response.status}).`);
      setNotice(t('professional.saved'));
      setIsEditing(false);
    } catch (error) {
      console.error('[professional-profile] save failed', error);
      setNotice(error instanceof Error && error.message.startsWith('Save failed') ? error.message : 'Could not save your profile. Please check your connection and try again.');
    }
    finally { setSaving(false); }
  };
  const summary = [profile.countryName, profile.universityName, profile.currentInstitutionName].filter(Boolean);
  if (!loading && !isEditing) return <section className="account-card professional-profile-card professional-profile-collapsed">
    <div className="professional-profile-collapsed-icon"><CheckCircle2 size={22}/></div>
    <div className="professional-profile-collapsed-copy">
      <div className="eyebrow"><Globe2 size={14}/> {t('professional.title').toUpperCase()}</div>
      <h2>{t('professional.title')}</h2>
      <p>{summary.length ? summary.join(' · ') : t('professional.description')}</p>
      <small><Check size={13}/> {t('professional.saved')}</small>
    </div>
    <button type="button" className="complete-topic professional-profile-edit" onClick={() => { setIsEditing(true); setNotice(''); }}><Pencil size={14}/> Edit</button>
  </section>;
  return <section className="account-card professional-profile-card"><div className="eyebrow"><Globe2 size={14}/> {t('professional.title').toUpperCase()}</div><h2>{t('professional.title')}</h2><p>{t('professional.description')}</p>{loading ? <p>{t('professional.loading')}</p> : <><label className="professional-profile-field professional-country-field"><span>{t('professional.country')}</span><CountrySearchField value={profile.countryName} onChange={countryName => update({ countryName, universityName: '', currentInstitutionName: '' })} options={countries} placeholder={t('professional.countryPlaceholder')} ariaLabel={t('professional.country')}/></label><InstitutionPicker label={t("professional.university")} type="university" countryName={profile.countryName} value={profile.universityName} onChange={universityName => update({ universityName })} t={t}/><InstitutionPicker label={t("professional.hospital")} type="hospital" countryName={profile.countryName} value={profile.currentInstitutionName} onChange={currentInstitutionName => update({ currentInstitutionName })} t={t}/><div className="professional-profile-privacy"><label><input type="checkbox" checked={profile.professionalProfilePublic} onChange={event => update({ professionalProfilePublic: event.target.checked })}/><span><b>{t("professional.discovery")}</b><small>{t("professional.discoveryDescription")}</small></span></label><label><input type="checkbox" checked={profile.showCountry} disabled={!profile.professionalProfilePublic} onChange={event => update({ showCountry: event.target.checked })}/> {t("professional.showCountry")}</label><label><input type="checkbox" checked={profile.showUniversity} disabled={!profile.professionalProfilePublic} onChange={event => update({ showUniversity: event.target.checked })}/> {t("professional.showUniversity")}</label><label><input type="checkbox" checked={profile.showInstitution} disabled={!profile.professionalProfilePublic} onChange={event => update({ showInstitution: event.target.checked })}/> {t("professional.showInstitution")}</label></div><button className="account-primary" type="button" onClick={() => void save()} disabled={saving}><Save size={14} style={{verticalAlign:'-2px',marginRight:7}}/>{saving ? t('professional.saving') : t('professional.save')}</button></>}{notice && <p className="account-message" role="status">{notice}</p>}</section>;
}
