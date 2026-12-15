import { useEffect, useState, type ReactNode } from 'react';
import { ArrowRight, BookOpen, Brain, Check, Languages, Shield, Sparkles, Target } from 'lucide-react';
import { setAppLanguage, useI18n, type AppLanguage } from '../i18n';
import AvatarBuilder from './AvatarBuilder';

type Language = 'English' | 'Türkçe' | 'Español' | 'Deutsch' | 'Français';
type Level = 'Medical student' | 'Resident' | 'Specialist';
type Goal = 'EBOPRAS preparation' | 'ABPS preparation' | 'Clinical knowledge' | 'Daily practice';
type StartAt = 'AI Oral Exam' | 'Study Room' | 'Flashcards' | 'Examiner Mode';
const DONE_KEY = 'plastquest-onboarding-v1';
const START_KEY = 'plastquest-onboarding-next';
const languageLocale: Record<Language, AppLanguage> = { English: 'en', 'Türkçe': 'tr', Español: 'es', Deutsch: 'de', Français: 'fr' };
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
  const tr = language === 'Türkçe';
  const finish = () => {
    try {
      localStorage.setItem(DONE_KEY, 'complete');
      localStorage.setItem('plastquest-preferences', JSON.stringify({ language, level, goal }));
      if (rankingChoice) localStorage.setItem('plastquest-ranking-opt-in-pending', rankingChoice);
      setAppLanguage(languageLocale[language]);
      document.documentElement.lang = languageLocale[language];
      localStorage.setItem(START_KEY, startAt);
    } catch {}
    setComplete(true);
  };
  if (complete) return <>{children}</>;
  return <main className="onboarding-shell"><section className="onboarding-card" aria-labelledby="onboarding-title">
    <div className="onboarding-brand"><span className="onboarding-mark"><img src="/icons/icon-192.png" alt="" aria-hidden="true" width={42} height={42} loading="eager" fetchPriority="high" decoding="sync"/></span><span>PLASTQUEST<small>PLASTIC SURGERY MASTERY RPG</small></span></div>
    <div className="onboarding-progress" aria-label={`Step ${step + 1} of 5`}>{[0,1,2,3,4].map(i => <span key={i} className={i <= step ? 'active' : ''}/>)}</div>
    <div className="onboarding-step-label">STEP {step + 1} / 5</div>
    {step === 0 ? <>
      <div className="onboarding-icon"><Languages size={22}/></div><h1 id="onboarding-title">{t('onboarding.chooseLanguage')}</h1><p>{t('onboarding.languageDescription')}</p>
      <div className="onboarding-options">{(['English','Türkçe','Español','Deutsch','Français'] as Language[]).map(item => <button key={item} className={language === item ? 'selected' : ''} onClick={() => { setLanguage(item); setAppLanguage(languageLocale[item]); }}><span className="onboarding-language-label" style={{display:"inline-flex",alignItems:"center",gap:10}}><LanguageFlag language={item}/>{item}</span>{language === item && <Check size={18}/>}</button>)}</div>
    </> : step === 1 ? <>
      <div className="onboarding-icon"><Target size={22}/></div><h1 id="onboarding-title">{t('onboarding.levelTitle')}</h1><p>{t('onboarding.levelDescription')}</p>
      <label className="onboarding-field"><span>{t('onboarding.currentLevel')}</span><select value={level} onChange={e => setLevel(e.target.value as Level)}><option value="Medical student">{t('onboarding.levelStudent')}</option><option value="Resident">{t('onboarding.levelResident')}</option><option value="Specialist">{t('onboarding.levelSpecialist')}</option></select></label>
      <label className="onboarding-field"><span>{t('onboarding.mainGoal')}</span><select value={goal} onChange={e => setGoal(e.target.value as Goal)}><option value="EBOPRAS preparation">{t('onboarding.goalEbopras')}</option><option value="ABPS preparation">{t('onboarding.goalAbps')}</option><option value="Clinical knowledge">{t('onboarding.goalClinical')}</option><option value="Daily practice">{t('onboarding.goalDaily')}</option></select></label>
    </> : step === 2 ? <>
      <div className="onboarding-icon"><Sparkles size={22}/></div><h1 id="onboarding-title">{tr ? 'Kendi cerrah karakterini oluştur' : 'Create your surgeon avatar'}</h1><p>{tr ? 'Saçını, sakalını, yüz görünümünü ve aksesuarlarını seç. Dilediğin zaman değiştirebilirsin.' : 'Choose your look, hair, facial hair and accessories. You can change it any time.'}</p>
      <AvatarBuilder compact title={tr ? 'Karakterini tasarla' : 'Design your character'}/>
    </> : step === 3 ? <>
      <div className="onboarding-icon"><Sparkles size={22}/></div><h1 id="onboarding-title">{t('onboarding.socialTitle')}</h1><p>{t('onboarding.socialDescription')}</p>
      <div className="onboarding-social-preview"><div className="onboarding-social-icon">🏆</div><div><b>{t('onboarding.weeklyLeagues')}</b><small>{t('onboarding.weeklyLeaguesDescription')}</small></div></div>
      <div className="onboarding-options">
        <button className={rankingChoice === 'join' ? 'selected' : ''} onClick={() => setRankingChoice('join')}><span>🌟 {t('onboarding.joinLeaderboard')}<small>{t('onboarding.joinLeaderboardDescription')}</small></span>{rankingChoice === 'join' && <Check size={18}/>}</button>
        <button className={rankingChoice === 'private' ? 'selected' : ''} onClick={() => setRankingChoice('private')}><span>🔒 {t('onboarding.keepPrivate')}<small>{t('onboarding.keepPrivateDescription')}</small></span>{rankingChoice === 'private' && <Check size={18}/>}</button>
      </div>
    </> : <>
      <div className="onboarding-icon"><Target size={22}/></div><h1 id="onboarding-title">{t('onboarding.missionTitle')}</h1><p>{t('onboarding.missionDescription')}</p>
      <div className="onboarding-options activity-options mission-options">
        <button className={startAt === 'AI Oral Exam' ? 'selected' : ''} onClick={() => setStartAt('AI Oral Exam')}><span><Sparkles size={20}/><b>AI Oral Exam</b><small>{t('onboarding.missionOral')}</small></span>{startAt === 'AI Oral Exam' && <Check size={18}/>}</button>
        <button className={startAt === 'Study Room' ? 'selected' : ''} onClick={() => setStartAt('Study Room')}><span><BookOpen size={20}/><b>Study Room</b><small>{t('onboarding.missionStudy')}</small></span>{startAt === 'Study Room' && <Check size={18}/>}</button>
        <button className={startAt === 'Flashcards' ? 'selected' : ''} onClick={() => setStartAt('Flashcards')}><span><Brain size={20}/><b>Flashcards</b><small>{t('onboarding.missionFlashcards')}</small></span>{startAt === 'Flashcards' && <Check size={18}/>}</button>
        <button className={startAt === 'Examiner Mode' ? 'selected' : ''} onClick={() => setStartAt('Examiner Mode')}><span><Shield size={20}/><b>{tr ? 'Boss Exam' : 'Boss Exam'}</b><small>{t('onboarding.missionBoss')}</small></span>{startAt === 'Examiner Mode' && <Check size={18}/>}</button>
      </div>
    </>}
    <div className="onboarding-actions">{step > 0 && <button className="onboarding-back" onClick={() => setStep(step - 1)}>{t('onboarding.back')}</button>}<button className="onboarding-next" onClick={() => step < 4 ? setStep(step + 1) : finish()}>{step < 4 ? t('onboarding.continue') : t('onboarding.startLearning')} <ArrowRight size={17}/></button></div>
    <div className="onboarding-footnote">{t('onboarding.freeToStart')}</div>
  </section></main>;
}
