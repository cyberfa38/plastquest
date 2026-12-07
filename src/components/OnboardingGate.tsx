import { useEffect, useState, type ReactNode } from 'react';
import { ArrowRight, BookOpen, Check, Languages, Sparkles, Stethoscope, Target } from 'lucide-react';
import { setAppLanguage, useI18n, type AppLanguage } from '../i18n';

type Language = 'English' | 'Türkçe' | 'Español' | 'Deutsch' | 'Français';
type Level = 'Medical student' | 'Resident' | 'Specialist';
type Goal = 'EBOPRAS preparation' | 'ABPS preparation' | 'Clinical knowledge' | 'Daily practice';
type StartAt = 'Case Arena' | 'Flashcards';

const DONE_KEY = 'plastquest-onboarding-v1';
const START_KEY = 'plastquest-onboarding-next';
const languageLocale: Record<Language, AppLanguage> = { English: 'en', 'Türkçe': 'tr', Español: 'es', Deutsch: 'de', Français: 'fr' };
function getSavedLanguage(): Language {
  try {
    const saved = JSON.parse(localStorage.getItem('plastquest-preferences') || '{}').language;
    return ['English', 'Türkçe', 'Español', 'Deutsch', 'Français'].includes(saved) ? saved as Language : 'English';
  } catch { return 'English'; }
}

function hasExistingJourney() {
  try {
    const raw = localStorage.getItem('plastquest-state:guest');
    if (raw) {
      const state = JSON.parse(raw);
      if (state && typeof state === 'object' && (Number(state.xp || 0) > 0 || (state.done || []).length || (state.completedTopics || []).length || state.memberName)) return true;
    }
    return Object.keys(localStorage).some(key => key.startsWith('plastquest-state:') && key !== 'plastquest-state:guest');
  } catch { return false; }
}

export default function OnboardingGate({ children }: { children: ReactNode }) {
  const [complete, setComplete] = useState(() => {
    try { return localStorage.getItem(DONE_KEY) === 'complete' || hasExistingJourney(); } catch { return true; }
  });
  useEffect(() => { try { const preferences = JSON.parse(localStorage.getItem('plastquest-preferences') || '{}'); if (preferences.language && languageLocale[preferences.language as Language]) document.documentElement.lang = languageLocale[preferences.language as Language]; } catch {} }, [complete]);
  const { t } = useI18n();
  const [step, setStep] = useState(0);
  const [language, setLanguage] = useState<Language>(getSavedLanguage);
  const [level, setLevel] = useState<Level>('Resident');
  const [goal, setGoal] = useState<Goal>('EBOPRAS preparation');
  const [startAt, setStartAt] = useState<StartAt>('Case Arena');
  const tr = language === 'Türkçe';
  const finish = () => {
    try {
      localStorage.setItem(DONE_KEY, 'complete');
      localStorage.setItem('plastquest-preferences', JSON.stringify({ language, level, goal }));
      setAppLanguage(languageLocale[language]);
      document.documentElement.lang = languageLocale[language];
      localStorage.setItem(START_KEY, startAt);
    } catch {}
    setComplete(true);
  };

  if (complete) return <>{children}</>;
  return <main className="onboarding-shell">
    <section className="onboarding-card" aria-labelledby="onboarding-title">
      <div className="onboarding-brand"><span className="onboarding-mark"><img src="/icons/icon-192.png" alt="" aria-hidden="true" width={42} height={42} loading="eager" fetchPriority="high" decoding="sync"/></span><span>PLASTQUEST<small>PLASTIC SURGERY MASTERY RPG</small></span></div>
      <div className="onboarding-progress" aria-label={`Step ${step + 1} of 3`}>{[0,1,2].map(i => <span key={i} className={i <= step ? 'active' : ''}/>)}</div>
      <div className="onboarding-step-label">STEP {step + 1} / 3</div>
      {step === 0 ? <>
        <div className="onboarding-icon"><Languages size={22}/></div>
        <h1 id="onboarding-title">{t('onboarding.chooseLanguage')}</h1>
        <p>{t('onboarding.languageDescription')}</p>
        <div className="onboarding-options">
          {(['English','Türkçe','Español','Deutsch','Français'] as Language[]).map(item => <button key={item} className={language === item ? 'selected' : ''} onClick={() => { setLanguage(item); setAppLanguage(languageLocale[item]); }}><span>{({English:'🇬🇧', 'Türkçe':'🇹🇷', Español:'🇪🇸', Deutsch:'🇩🇪', Français:'🇫🇷'} as Record<Language,string>)[item]} {item}</span>{language === item && <Check size={18}/>}</button>)}
        </div>
      </> : step === 1 ? <>
        <div className="onboarding-icon"><Target size={22}/></div>
        <h1 id="onboarding-title">{tr ? 'Seviyeni ve hedefini seç' : 'Set your level and goal'}</h1>
        <p>{tr ? 'İçeriğini ve günlük rotanı buna göre şekillendirelim.' : 'We will use this to shape your learning journey.'}</p>
        <label className="onboarding-field"><span>{tr ? 'Mevcut seviye' : 'Your level'}</span><select value={level} onChange={e => setLevel(e.target.value as Level)}><option>Medical student</option><option>Resident</option><option>Specialist</option></select></label>
        <label className="onboarding-field"><span>{tr ? 'Ana hedefin' : 'Main goal'}</span><select value={goal} onChange={e => setGoal(e.target.value as Goal)}><option>EBOPRAS preparation</option><option>ABPS preparation</option><option>Clinical knowledge</option><option>Daily practice</option></select></label>
      </> : <>
        <div className="onboarding-icon"><Sparkles size={22}/></div>
        <h1 id="onboarding-title">{tr ? 'İlk görevine başla' : 'Start your first mission'}</h1>
        <p>{tr ? 'Giriş yapmadan öğrenmeye başlayabilirsin. Hesabını daha sonra bağlayabilirsin.' : 'Start learning now. You can connect an account later to sync your progress.'}</p>
        <div className="onboarding-options activity-options">
          <button className={startAt === 'Case Arena' ? 'selected' : ''} onClick={() => setStartAt('Case Arena')}><span><Stethoscope size={19}/> {tr ? 'Günlük klinik vaka' : 'Daily clinical case'}<small>{tr ? 'Bir vaka çözerek başla' : 'Start with a clinical case'}</small></span>{startAt === 'Case Arena' && <Check size={18}/>}</button>
          <button className={startAt === 'Flashcards' ? 'selected' : ''} onClick={() => setStartAt('Flashcards')}><span><BookOpen size={19}/> Flashcards<small>{tr ? 'Hızlı aktif hatırlama' : 'Quick active recall'}</small></span>{startAt === 'Flashcards' && <Check size={18}/>}</button>
        </div>
      </>}
      <div className="onboarding-actions">
        {step > 0 && <button className="onboarding-back" onClick={() => setStep(step - 1)}>{tr ? 'Geri' : 'Back'}</button>}
        <button className="onboarding-next" onClick={() => step < 2 ? setStep(step + 1) : finish()}>{step < 2 ? (tr ? 'Devam et' : 'Continue') : (tr ? 'Öğrenmeye başla' : 'Start learning')} <ArrowRight size={17}/></button>
      </div>
      <div className="onboarding-footnote">{tr ? 'Ücretsiz başlayabilirsin · Hesap oluşturmak isteğe bağlı' : 'Free to start · Account creation is optional'}</div>
    </section>
  </main>;
}
