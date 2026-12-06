import { useEffect, useState } from 'react';
import { Languages, RotateCcw } from 'lucide-react';
import { useI18n } from '../i18n';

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
    setLoading(true);
    setError('');
    try {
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
      setTranslated(payload.translation);
      setShowTranslation(true);
    } catch {
      setError(t('translate.error'));
    } finally {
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
