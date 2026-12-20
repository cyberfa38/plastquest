import { useEffect, useState, type ReactNode } from 'react';
import { ArrowRight, BookOpen, Brain, Check, Languages, Shield, Sparkles, Target, Globe2, Building2, Eye } from 'lucide-react';
import { setAppLanguage, useI18n, type AppLanguage } from '../i18n';
import AvatarBuilder from './AvatarBuilder';
import CountrySearchField from './CountrySearchField';
import { searchTurkeyInstitutions } from '../data/institutionSearch';
import type { TurkeyInstitutionCatalogue } from '../data/institutionSearch';

type Language = 'English' | 'Türkçe' | 'Español' | 'Deutsch' | 'Français';
type Level = 'Medical student' | 'Resident' | 'Specialist';
type Goal = 'EBOPRAS preparation' | 'ABPS preparation' | 'Clinical knowledge' | 'Daily practice';
type StartAt = 'AI Oral Exam' | 'Study Room' | 'Flashcards' | 'Examiner Mode';
const DONE_KEY = 'plastquest-onboarding-v1';
const START_KEY = 'plastquest-onboarding-next';
const languageLocale: Record<Language, AppLanguage> = { English: 'en', 'Türkçe': 'tr', Español: 'es', Deutsch: 'de', Français: 'fr' };
const ISO_COUNTRY_CODES = ["AD","AE","AF","AG","AI","AL","AM","AO","AQ","AR","AS","AT","AU","AW","AX","AZ","BA","BB","BD","BE","BF","BG","BH","BI","BJ","BL","BM","BN","BO","BQ","BR","BS","BT","BV","BW","BY","BZ","CA","CC","CD","CF","CG","CH","CI","CK","CL","CM","CN","CO","CR","CU","CV","CW","CX","CY","CZ","DE","DJ","DK","DM","DO","DZ","EC","EE","EG","EH","ER","ES","ET","FI","FJ","FK","FM","FO","FR","GA","GB","GD","GE","GF","GG","GH","GI","GL","GM","GN","GP","GQ","GR","GS","GT","GU","GW","GY","HK","HM","HN","HR","HT","HU","ID","IE","IL","IM","IN","IO","IQ","IR","IS","IT","JE","JM","JO","JP","KE","KG","KH","KI","KM","KN","KP","KR","KW","KY","KZ","LA","LB","LC","LI","LK","LR","LS","LT","LU","LV","LY","MA","MC","MD","ME","MF","MG","MH","MK","ML","MM","MN","MO","MP","MQ","MR","MS","MT","MU","MV","MW","MX","MY","MZ","NA","NC","NE","NF","NG","NI","NL","NO","NP","NR","NU","NZ","OM","PA","PE","PF","PG","PH","PK","PL","PM","PN","PR","PS","PT","PW","PY","QA","RE","RO","RS","RU","RW","SA","SB","SC","SD","SE","SG","SH","SI","SJ","SK","SL","SM","SN","SO","SR","SS","ST","SV","SX","SY","SZ","TC","TD","TF","TG","TH","TJ","TK","TL","TM","TN","TO","TR","TT","TV","TW","TZ","UA","UG","UM","US","UY","UZ","VA","VC","VE","VG","VI","VN","VU","WF","WS","YE","YT","ZA","ZM","ZW"];
function getCountryOptions(language: AppLanguage) {
  const names = new Intl.DisplayNames([language], { type: 'region' });
  return ISO_COUNTRY_CODES.map(code => ({ code, name: names.of(code) || code })).sort((a,b) => a.name.localeCompare(b.name, language));
}
function getCountryCode(countryName: string, language: AppLanguage) {
  const normalized = countryName.trim().toLocaleLowerCase(language);
  if (!normalized) return '';
  const aliasCodes: Record<string, string> = {
    turkey: 'TR', turkiye: 'TR', türkiye: 'TR',
    'united states': 'US', 'united states of america': 'US', usa: 'US', us: 'US',
    'united kingdom': 'GB', uk: 'GB', britain: 'GB', 'great britain': 'GB',
  };
  if (aliasCodes[normalized]) return aliasCodes[normalized];
  for (const locale of ['en', 'tr', 'de', 'es', 'fr'] as AppLanguage[]) {
    const names = new Intl.DisplayNames([locale], { type: 'region' });
    const match = ISO_COUNTRY_CODES.find(code => (names.of(code) || code).toLocaleLowerCase(locale) === normalized);
    if (match) return match;
  }
  return '';
}
function getSavedLanguage(): Language {
  try { const saved = JSON.parse(localStorage.getItem('plastquest-preferences') || '{}').language; return ['English', 'Türkçe', 'Español', 'Deutsch', 'Français'].includes(saved) ? saved as Language : 'English'; } catch { return 'English'; }
}
function LanguageFlag({language}:{language:Language}) {
  const common={viewBox:'0 0 24 16',width:24,height:16,role:'img' as const,'aria-hidden':true as const};
  if(language==='English')return <svg {...common}><rect width="24" height="16" fill="#17356b"/><path d="M0 0 24 16M24 0 0 16" stroke="#fff" strokeWidth="4"/><path d="M0 0 24 16M24 0 0 16" stroke="#c8102e" strokeWidth="1.5"/><path d="M12 0v16M0 8h24" stroke="#fff" strokeWidth="6"/><path d="M12 0v16M0 8h24" stroke="#c8102e" strokeWidth="3"/></svg>;
  if(language==='Türkçe')return <svg {...common}><rect width="24" height="16" fill="#e30a17"/><circle cx="10" cy="8" r="4.2" fill="#fff"/><circle cx="11.2" cy="8" r="3.3" fill="#e30a17"/><path d="m16.2 4.9 1 2.1 2.3.2-1.8 1.5.6 2.2-2.1-1.2-2 1.2.5-2.2-1.7-1.5 2.2-.2z" fill="#fff"/></svg>;
  if(language==='Español')return <svg {...common}><rect width="24" height="16" fill="#aa151b"/><rect y="4" width="24" height="8" fill="#f1bf00"/></svg>;
  if(language==='Deutsch')return <svg {...common}><rect width="24" height="5.34" fill="#111"/><rect y="5.33" width="24" height="5.34" fill="#d00"/><rect y="10.66" width="24" height="5.34" fill="#ffce00"/></svg>;
  return <svg {...common}><rect width="8" height="16" fill="#0055a4"/><rect x="8" width="8" height="16" fill="#fff"/><rect x="16" width="8" height="16" fill="#ef4135"/></svg>;
}
type InstitutionResult={id:string;type:string;name:string;countryCode:string|null;countryName:string|null;source:string};
function InstitutionSearchField({label,placeholder,value,onChange,type,countryName,locale,t}:{label:string;placeholder:string;value:string;onChange:(value:string)=>void;type:'university'|'hospital';countryName:string;locale:AppLanguage;t:(key:string)=>string}){
  const [results,setResults]=useState<InstitutionResult[]>([]);
  const [loading,setLoading]=useState(false);
  const [suggesting,setSuggesting]=useState(false);
  const [message,setMessage]=useState('');
  const [selectedInstitution,setSelectedInstitution]=useState(false);
  const [globalSearchRequested,setGlobalSearchRequested]=useState(false);
  const countryCode=getCountryCode(countryName,locale);
  useEffect(()=>{
    const query=value.trim();
    if(query.length<2||selectedInstitution||countryCode!=='TR'){setResults([]);setLoading(false);return;}
    let active=true;
    const timer=window.setTimeout(async()=>{
      setLoading(true);
      try{
        const [{default:catalogue},{searchTurkeyInstitutions}]=await Promise.all([
          import('../data/institutions.tr.v1.json'),
          import('../data/institutionSearch'),
        ]);
        const matches=searchTurkeyInstitutions(catalogue as TurkeyInstitutionCatalogue,query,type,30);
        if(active)setResults(matches.map(item=>({id:item.id,type:item.type,name:item.name,countryCode:item.countryCode,countryName:item.countryName,source:item.source})));
      }catch(error){
        console.error('[onboarding-institution-picker] local catalogue search failed',error);
        if(active)setResults([]);
      }finally{if(active)setLoading(false);}
    },120);
    return()=>{active=false;window.clearTimeout(timer);};
  },[value,type,countryCode,selectedInstitution]);
  const searchGlobalDirectory=async()=>{
    const query=value.trim();
    if(query.length<2||countryCode==='TR')return;
    setLoading(true);setMessage('');setGlobalSearchRequested(true);
    try{
      const params=new URLSearchParams({q:query,type});
      if(countryCode)params.set('country',countryCode);
      const response=await fetch('/api/institutions/search?'+params.toString(),{credentials:'include',cache:'no-store'});
      const data=response.ok?await response.json():{};
      setResults(Array.isArray(data.institutions)?data.institutions:[]);
      if(!Array.isArray(data.institutions)||data.institutions.length===0)setMessage('No directory match found. You can submit a suggestion.');
    }catch{setResults([]);setMessage('Directory search failed. Please try again.');}
    finally{setLoading(false);}
  };
  const suggest=async()=>{
    setSuggesting(true);setMessage('');
    try{
      const response=await fetch('/api/institutions/suggest',{method:'POST',credentials:'include',headers:{'content-type':'application/json'},body:JSON.stringify({type,name:value,countryName,countryCode})});
      const data=await response.json();
      if(!response.ok)throw new Error(data.error||'suggestion_failed');
      setMessage(t('onboarding.suggestionReceived'));
    }catch{setMessage(t('onboarding.suggestionSignIn'));}
    finally{setSuggesting(false);}
  };
  const canSuggest=value.trim().length>=2&&!loading&&results.length===0&&!selectedInstitution;
  return <div className="onboarding-field onboarding-institution-field">
    <span>{label}</span>
    <input value={value} onChange={e=>{onChange(e.target.value);setSelectedInstitution(false);setGlobalSearchRequested(false);setResults([]);setMessage('');}} maxLength={180} placeholder={placeholder} autoComplete="organization" aria-label={label}/>
    {loading&&<small className="onboarding-search-status">{t('onboarding.searchingInstitutions')}</small>}
    {results.length>0&&<div className="onboarding-institution-results">{results.map(item=><button type="button" key={item.id} onClick={()=>{onChange(item.name);setSelectedInstitution(true);setResults([]);setMessage('')}}><span><b>{item.name}</b><small>{[item.countryName||item.countryCode,item.source].filter(Boolean).join(' · ')}</small></span><Check size={16}/></button>)}</div>}
    {canSuggest&&countryCode!=='TR'&&!globalSearchRequested&&<button type="button" className="onboarding-suggest-button" onClick={()=>void searchGlobalDirectory()}>Search international directory</button>}
    {canSuggest&&(countryCode==='TR'||globalSearchRequested)&&<button type="button" className="onboarding-suggest-button" onClick={()=>void suggest()} disabled={suggesting}>{suggesting?t('onboarding.suggestingInstitution'):t('onboarding.suggestInstitution')}</button>}
    {message&&<small className="onboarding-search-status" role="status">{message}</small>}
  </div>;
}
function hasExistingJourney() {
  try { const raw = localStorage.getItem('plastquest-state:guest'); if (raw) { const state = JSON.parse(raw); if (state && typeof state === 'object' && (Number(state.xp || 0) > 0 || (state.done || []).length || (state.completedTopics || []).length || state.memberName)) return true; } return Object.keys(localStorage).some(key => key.startsWith('plastquest-state:') && key !== 'plastquest-state:guest'); } catch { return false; }
}
export default function OnboardingGate({ children }: { children: ReactNode }) {
  const [complete, setComplete] = useState(() => { try { return localStorage.getItem(DONE_KEY) === 'complete' || hasExistingJourney(); } catch { return true; } });
  useEffect(() => { try { const preferences = JSON.parse(localStorage.getItem('plastquest-preferences') || '{}'); if (preferences.language && languageLocale[preferences.language as Language]) document.documentElement.lang = languageLocale[preferences.language as Language]; } catch {} }, [complete]);
  const { t } = useI18n();
  const [step, setStep] = useState(0);
  const [language, setLanguage] = useState<Language>(getSavedLanguage);
  const [level, setLevel] = useState<Level>('Resident');
  const [goal, setGoal] = useState<Goal>('EBOPRAS preparation');
  const [startAt, setStartAt] = useState<StartAt>('Study Room');
  const [rankingChoice, setRankingChoice] = useState<'join'|'private'|null>(null);
  const [countryName,setCountryName]=useState('');
  const [universityName,setUniversityName]=useState('');
  const [currentInstitutionName,setCurrentInstitutionName]=useState('');
  const [professionalProfilePublic,setProfessionalProfilePublic]=useState(true);
  const [showCountry,setShowCountry]=useState(true);
  const [showUniversity,setShowUniversity]=useState(true);
  const [showInstitution,setShowInstitution]=useState(true);
  const finish = async () => {
    try {
      localStorage.setItem(DONE_KEY, 'complete');
      localStorage.setItem('plastquest-preferences', JSON.stringify({ language, level, goal, countryName, universityName, currentInstitutionName, professionalProfilePublic, showCountry, showUniversity, showInstitution }));
      if (rankingChoice) localStorage.setItem('plastquest-ranking-opt-in-pending', rankingChoice);
      setAppLanguage(languageLocale[language]);
      document.documentElement.lang = languageLocale[language];
      localStorage.setItem(START_KEY, startAt);
    } catch {}
    try { await fetch('/api/member/professional-profile',{method:'POST',credentials:'include',headers:{'content-type':'application/json'},body:JSON.stringify({countryName,universityName,currentInstitutionName,professionalProfilePublic,showCountry,showUniversity,showInstitution})}); } catch {}
    setComplete(true);
  };
  if (complete) return <>{children}</>;
  return <main className="onboarding-shell"><section className="onboarding-card" aria-labelledby="onboarding-title">
    <div className="onboarding-brand"><span className="onboarding-mark"><img src="/icons/icon-192.png" alt="" aria-hidden="true" width={42} height={42} loading="eager" fetchPriority="high" decoding="sync"/></span><span>PLASTQUEST<small>PLASTIC SURGERY MASTERY RPG</small></span></div>
    <div className="onboarding-progress" aria-label={`Step ${step + 1} of 6`}>{[0,1,2,3,4,5].map(i => <span key={i} className={i <= step ? 'active' : ''}/>)}</div>
    <div className="onboarding-step-label">STEP {step + 1} / 6</div>
    {step === 0 ? <>
      <div className="onboarding-icon"><Languages size={22}/></div><h1 id="onboarding-title">{t('onboarding.chooseLanguage')}</h1><p>{t('onboarding.languageDescription')}</p>
      <div className="onboarding-options">{(['English','Türkçe','Español','Deutsch','Français'] as Language[]).map(item => <button key={item} className={language === item ? 'selected' : ''} onClick={() => { setLanguage(item); setAppLanguage(languageLocale[item]); }}><span className="onboarding-language-label" style={{display:"inline-flex",alignItems:"center",gap:10}}><LanguageFlag language={item}/>{item}</span>{language === item && <Check size={18}/>}</button>)}</div>
    </> : step === 1 ? <>
      <div className="onboarding-icon"><Target size={22}/></div><h1 id="onboarding-title">{t('onboarding.levelTitle')}</h1><p>{t('onboarding.levelDescription')}</p>
      <label className="onboarding-field"><span>{t('onboarding.currentLevel')}</span><select value={level} onChange={e => setLevel(e.target.value as Level)}><option value="Medical student">{t('onboarding.levelStudent')}</option><option value="Resident">{t('onboarding.levelResident')}</option><option value="Specialist">{t('onboarding.levelSpecialist')}</option></select></label>
      <label className="onboarding-field"><span>{t('onboarding.mainGoal')}</span><select value={goal} onChange={e => setGoal(e.target.value as Goal)}><option value="EBOPRAS preparation">{t('onboarding.goalEbopras')}</option><option value="ABPS preparation">{t('onboarding.goalAbps')}</option><option value="Clinical knowledge">{t('onboarding.goalClinical')}</option><option value="Daily practice">{t('onboarding.goalDaily')}</option></select></label>
    </> : step === 2 ? <>
      <div className="onboarding-icon"><Sparkles size={22}/></div><h1 id="onboarding-title">{t('onboarding.avatarTitle')}</h1><p>{t('onboarding.avatarDescription')}</p>
      <AvatarBuilder compact title={t('onboarding.avatarBuilderTitle')}/>
    </> : step === 3 ? <>
      <div className="onboarding-icon"><Sparkles size={22}/></div><h1 id="onboarding-title">{t('onboarding.socialTitle')}</h1><p>{t('onboarding.socialDescription')}</p>
      <div className="onboarding-social-preview"><div className="onboarding-social-icon">🏆</div><div><b>{t('onboarding.weeklyLeagues')}</b><small>{t('onboarding.weeklyLeaguesDescription')}</small></div></div>
      <div className="onboarding-options">
        <button className={rankingChoice === 'join' ? 'selected' : ''} onClick={() => setRankingChoice('join')}><span>🌟 {t('onboarding.joinLeaderboard')}<small>{t('onboarding.joinLeaderboardDescription')}</small></span>{rankingChoice === 'join' && <Check size={18}/>}</button>
        <button className={rankingChoice === 'private' ? 'selected' : ''} onClick={() => setRankingChoice('private')}><span>🔒 {t('onboarding.keepPrivate')}<small>{t('onboarding.keepPrivateDescription')}</small></span>{rankingChoice === 'private' && <Check size={18}/>}</button>
      </div>
    </> : step === 4 ? <>
      <div className="onboarding-icon"><Globe2 size={22}/></div>
      <h1 id="onboarding-title">{t('onboarding.networkTitle')}</h1>
      <p>{t('onboarding.networkDescription')}</p>
      <label className="onboarding-field onboarding-country-field"><span>{t('onboarding.country')}</span><CountrySearchField value={countryName} onChange={value=>{setCountryName(value);setUniversityName("");setCurrentInstitutionName("");}} options={getCountryOptions(languageLocale[language])} placeholder={t('onboarding.countryPlaceholder')} ariaLabel={t('onboarding.country')}/></label>
      <InstitutionSearchField label={t('onboarding.university')} placeholder={t('onboarding.universityPlaceholder')} value={universityName} onChange={setUniversityName} type="university" countryName={countryName} locale={languageLocale[language]} t={t}/>
      <InstitutionSearchField label={t('onboarding.currentInstitution')} placeholder={t('onboarding.institutionPlaceholder')} value={currentInstitutionName} onChange={setCurrentInstitutionName} type="hospital" countryName={countryName} locale={languageLocale[language]} t={t}/>
      <div className="onboarding-privacy-panel">
        <div className="onboarding-privacy-heading"><Eye size={16}/><b>{t('onboarding.networkPrivacyTitle')}</b></div>
        <label className="onboarding-toggle"><span><b>{t('onboarding.profileDiscovery')}</b><small>{t('onboarding.profileDiscoveryDescription')}</small></span><input type="checkbox" checked={professionalProfilePublic} onChange={e=>setProfessionalProfilePublic(e.target.checked)}/></label>
        <div className="onboarding-visibility-options">
          <label><input type="checkbox" checked={showCountry} onChange={e=>setShowCountry(e.target.checked)} disabled={!professionalProfilePublic}/><span>{t('onboarding.showCountry')}</span></label>
          <label><input type="checkbox" checked={showUniversity} onChange={e=>setShowUniversity(e.target.checked)} disabled={!professionalProfilePublic}/><span>{t('onboarding.showUniversity')}</span></label>
          <label><input type="checkbox" checked={showInstitution} onChange={e=>setShowInstitution(e.target.checked)} disabled={!professionalProfilePublic}/><span>{t('onboarding.showInstitution')}</span></label>
        </div>
      </div>
      <div className="onboarding-network-note"><Eye size={14}/>{t('onboarding.networkOptionalNote')}</div>
    </> : <>
      <div className="onboarding-icon"><Target size={22}/></div><h1 id="onboarding-title">{t('onboarding.missionTitle')}</h1><p>{t('onboarding.missionDescription')}</p>
      <div className="onboarding-options activity-options mission-options">
        <button className={startAt === 'AI Oral Exam' ? 'selected' : ''} onClick={() => setStartAt('AI Oral Exam')}><span><Sparkles size={20}/><b>AI Oral Exam</b><small>{t('onboarding.missionOral')}</small></span>{startAt === 'AI Oral Exam' && <Check size={18}/>}</button>
        <button className={startAt === 'Study Room' ? 'selected' : ''} onClick={() => setStartAt('Study Room')}><span><BookOpen size={20}/><b>Study Room</b><small>{t('onboarding.missionStudy')}</small></span>{startAt === 'Study Room' && <Check size={18}/>}</button>
        <button className={startAt === 'Flashcards' ? 'selected' : ''} onClick={() => setStartAt('Flashcards')}><span><Brain size={20}/><b>Flashcards</b><small>{t('onboarding.missionFlashcards')}</small></span>{startAt === 'Flashcards' && <Check size={18}/>}</button>
        <button className={startAt === 'Examiner Mode' ? 'selected' : ''} onClick={() => setStartAt('Examiner Mode')}><span><Shield size={20}/><b>Boss Exam</b><small>{t('onboarding.missionBoss')}</small></span>{startAt === 'Examiner Mode' && <Check size={18}/>}</button>
      </div>
    </>}
    <div className="onboarding-actions">{step > 0 && <button className="onboarding-back" onClick={() => setStep(step - 1)}>{t('onboarding.back')}</button>}<button className="onboarding-next" onClick={() => step < 5 ? setStep(step + 1) : void finish()}>{step < 5 ? t('onboarding.continue') : t('onboarding.startLearning')} <ArrowRight size={17}/></button></div>
    <div className="onboarding-footnote">{t('onboarding.freeToStart')}</div>
  </section></main>;
}
