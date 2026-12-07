import { useEffect, useState } from 'react';
import { Languages, RotateCcw } from 'lucide-react';
import { useI18n } from '../i18n';

const translationRequests = new Map<string, Promise<string>>();

function readTranslationCache(key: string): string | null {
  // localStorage survives app restarts; sessionStorage remains a fallback for
  // private browsing modes that restrict persistent storage.
  for (const storage of [window.localStorage, window.sessionStorage]) {
    try {
      const value = storage.getItem(key);
      if (value) return value;
    } catch { /* Storage is optional. */ }
  }
  return null;
}

function writeTranslationCache(key: string, value: string): void {
  // Persist successful translations across visits so users do not pay the
  // provider latency again for content they have already translated.
  try { window.localStorage.setItem(key, value); } catch { /* Quota/private mode. */ }
  try { window.sessionStorage.setItem(key, value); } catch { /* Best-effort fallback. */ }
}

async function translationCacheKey(contentType: string, contentId: string, sourceText: string, language: string): Promise<string> {
  const digest = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(sourceText));
  const hash = Array.from(new Uint8Array(digest), byte => byte.toString(16).padStart(2, '0')).join('');
  return `plastquest:translation:${contentType}:${contentId}:${language}:${hash}`;
}

type Props = {
  contentType: 'lesson' | 'flashcard' | 'case';
  contentId: string;
  sourceText: string;
};

export default function TranslateButton({ contentType, contentId, sourceText }: Props) {
  const { language, t } = useI18n();
  const [translated, setTranslated] = useState('');
  const [showTranslation, setShowTranslation] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    setTranslated('');
    setShowTranslation(false);
    setError('');
  }, [contentType, contentId, sourceText, language]);

  if (language === 'en' || !sourceText.trim()) return null;

  const translate = async () => {
    if (translated) {
      setShowTranslation(value => !value);
      return;
    }
    const cacheKey = await translationCacheKey(contentType, contentId, sourceText, language);
    try {
      const cached = readTranslationCache(cacheKey);
      if (cached) {
        setTranslated(cached);
        setShowTranslation(true);
        return;
      }
    } catch { /* Browser storage is optional. */ }

    setLoading(true);
    setError('');
    try {
      let request = translationRequests.get(cacheKey);
      if (!request) {
        request = (async () => {
          const response = await fetch('/api/translate', {
            method: 'POST',
            credentials: 'include',
            headers: { 'content-type': 'application/json' },
            body: JSON.stringify({ contentType, contentId, sourceText, targetLang: language }),
          });
          const payload = await response.json();
          if (!response.ok || typeof payload.translation !== 'string') {
            throw new Error(payload.error || 'translation_failed');
          }
          writeTranslationCache(cacheKey, payload.translation);
          return payload.translation as string;
        })();
        translationRequests.set(cacheKey, request);
      }
      const value = await request;
      setTranslated(value);
      setShowTranslation(true);
    } catch {
      setError(t('translate.error'));
    } finally {
      translationRequests.delete(cacheKey);
      setLoading(false);
    }
  };

  return <div className="translate-control">
    <button type="button" className="translate-button" onClick={translate} disabled={loading}>
      {showTranslation ? <RotateCcw size={15} /> : <Languages size={15} />}
      {loading ? t('translate.translating') : showTranslation ? t('translate.hide') : t('translate.button')}
    </button>
    {showTranslation && <section className="translate-result" aria-live="polite">
      <div className="translate-result-label">{t('translate.translation')}</div>
      <div>{translated}</div>
    </section>}
    {error && <p className="translate-error" role="alert">{error}</p>}
  </div>;
}
