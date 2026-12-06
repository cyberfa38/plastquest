import { useEffect, useState } from 'react';
import en from './en.json';
import tr from './tr.json';
import es from './es.json';
import de from './de.json';
import fr from './fr.json';

export type AppLanguage = 'en' | 'tr' | 'es' | 'de' | 'fr';
const dictionaries: Record<AppLanguage, Record<string, string>> = { en, tr, es, de, fr };
const LANGUAGE_KEY = 'plastquest-preferences';
const LANGUAGE_EVENT = 'plastquest-language-change';
const languageNames: Record<string, AppLanguage> = {
  English: 'en', 'Türkçe': 'tr', Español: 'es', Deutsch: 'de', Français: 'fr',
  en: 'en', tr: 'tr', es: 'es', de: 'de', fr: 'fr',
};

export function getAppLanguage(): AppLanguage {
  try {
    const saved = JSON.parse(localStorage.getItem(LANGUAGE_KEY) || '{}').language;
    return languageNames[saved] || 'en';
  } catch { return 'en'; }
}

export function setAppLanguage(language: AppLanguage) {
  try {
    const preferences = JSON.parse(localStorage.getItem(LANGUAGE_KEY) || '{}');
    const displayName = ({ en: 'English', tr: 'Türkçe', es: 'Español', de: 'Deutsch', fr: 'Français' } as const)[language];
    localStorage.setItem(LANGUAGE_KEY, JSON.stringify({ ...preferences, language: displayName }));
    document.documentElement.lang = language;
    window.dispatchEvent(new Event(LANGUAGE_EVENT));
  } catch { /* Preferences are optional; keep the app usable if storage is unavailable. */ }
}

export function translateKey(language: AppLanguage, key: string): string {
  return dictionaries[language][key] || dictionaries.en[key] || key;
}

export function useI18n() {
  const [language, setLanguage] = useState<AppLanguage>(getAppLanguage);
  useEffect(() => {
    const refresh = () => setLanguage(getAppLanguage());
    window.addEventListener(LANGUAGE_EVENT, refresh);
    window.addEventListener('storage', refresh);
    return () => {
      window.removeEventListener(LANGUAGE_EVENT, refresh);
      window.removeEventListener('storage', refresh);
    };
  }, []);
  return { language, setLanguage: setAppLanguage, t: (key: string) => translateKey(language, key) };
}
