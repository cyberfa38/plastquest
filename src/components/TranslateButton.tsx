import { useEffect, useRef, useState } from 'react';
import { Languages, RotateCcw } from 'lucide-react';
import { useI18n } from '../i18n';
import { readTranslationCache, writeTranslationCache } from '../utils/translationCache';

async function translationCacheKey(contentType: string, contentId: string, sourceText: string, language: string): Promise<string | null> {
  const params = new URLSearchParams({ contentType, contentId, targetLang: language });
  let generation: string;
  try {
    const versionResponse = await fetch('/api/translate/cache-version?' + params.toString(), {
      credentials: 'include', cache: 'no-store'
    });
    if (!versionResponse.ok) return null;
    const versionPayload = await versionResponse.json() as { generation?: string };
    if (!versionPayload.generation) return null;
    generation = versionPayload.generation;
  } catch {
    // A version-check outage must not block translation; it only disables the local cache.
    return null;
  }
  const digest = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(sourceText));
  const hash = Array.from(new Uint8Array(digest), byte => byte.toString(16).padStart(2, '0')).join('');
  return `plastquest:translation:v4:${generation}:${contentType}:${contentId}:${language}:${hash}`;
}

type Props = { contentType: 'lesson' | 'flashcard' | 'case'; contentId: string; sourceText: string; onTranslationChange?: (text: string, language: import('../i18n').AppLanguage) => void };

let translationPrefetchInProgress = false;

/** Warm exactly one likely-next lesson translation; the server and browser caches remain authoritative. */
export async function prefetchTranslation(contentType: Props['contentType'], contentId: string, sourceText: string, language: string): Promise<void> {
  if (language === 'en' || !sourceText.trim()) return;
  let cacheKey: string;
  try {
    cacheKey = await translationCacheKey(contentType, contentId, sourceText, language) || '';
    if (cacheKey && await readTranslationCache(cacheKey)) return;
  } catch { return; }
  if (translationPrefetchInProgress) return;
  translationPrefetchInProgress = true;
  try {
    const response = await fetch('/api/translate', {
      method: 'POST',
      credentials: 'include',
      headers: { 'content-type': 'application/json', accept: 'text/event-stream, application/json' },
      body: JSON.stringify({ contentType, contentId, sourceText, targetLang: language })
    });
    if (!response.ok) return;
    if (response.headers.get('content-type')?.includes('text/event-stream') && response.body) {
      const reader = response.body.getReader();
      const decoder = new TextDecoder();
      const chunks = new Map<number, string>();
      const separators = new Map<number, string>();
      let total = 0;
      let complete = false;
      let buffer = '';
      const consume = async (frame: string) => {
        const data = frame.split('\n').filter(line => line.startsWith('data:')).map(line => line.slice(5).trim()).join('\n');
        if (!data) return;
        const event = JSON.parse(data) as StreamEvent;
        if (event.type === 'chunk') {
          total = event.total;
          chunks.set(event.index, event.translation);
          separators.set(event.index, event.separatorAfter || '');
        } else if (event.type === 'done') {
          total = event.total;
          complete = event.complete && chunks.size === event.total;
        } else if (event.type === 'fatal' || event.type === 'chunk_error') {
          complete = false;
        }
      };
      while (true) {
        const { value, done } = await reader.read();
        if (done) break;
        buffer += decoder.decode(value, { stream: true });
        const frames = buffer.split('\n\n');
        buffer = frames.pop() || '';
        for (const frame of frames) await consume(frame);
      }
      buffer += decoder.decode();
      if (buffer.trim()) await consume(buffer);
      if (!complete || !total || chunks.size !== total) return;
      const full = Array.from({ length: total }, (_, index) => (chunks.get(index) || '') + (separators.get(index) || '')).join('');
      if (cacheKey) await writeTranslationCache(cacheKey, full);
    } else {
      const payload = await response.json();
      if (cacheKey && typeof payload.translation === 'string') await writeTranslationCache(cacheKey, payload.translation);
    }
  } catch {
    // Prefetch is opportunistic: never interrupt reading or surface background errors.
  } finally {
    translationPrefetchInProgress = false;
  }
}
type StreamEvent =
  | { type: 'chunk'; index: number; total: number; translation: string; separatorAfter: string; cached: boolean }
  | { type: 'chunk_error'; index: number; total: number; error: string }
  | { type: 'done'; total: number; failedChunks: number; complete: boolean; sourceHash: string }
  | { type: 'fatal'; error: string };

export default function TranslateButton({ contentType, contentId, sourceText, onTranslationChange }: Props) {
  const { language, t } = useI18n();
  const [translated, setTranslated] = useState('');
  const [showTranslation, setShowTranslation] = useState(false);
  const [loading, setLoading] = useState(false);
  const [progress, setProgress] = useState('');
  const [error, setError] = useState('');
  const generation = useRef(0);
  const abortRef = useRef<AbortController | null>(null);
  const requestStartedAtRef = useRef<number | null>(null);
  const firstVisibleMsRef = useRef<number | null>(null);
  const firstChunkCacheStatusRef = useRef<'hit' | 'miss' | 'unknown'>('unknown');
  const pendingTelemetryRef = useRef<{ totalMs: number; resultStatus: 'success' | 'partial' | 'error'; finished: boolean } | null>(null);
  const telemetrySentRef = useRef(false);

  useEffect(() => {
    const useCompletedTranslation = showTranslation && !!translated && !loading && !error;
    onTranslationChange?.(useCompletedTranslation ? translated : sourceText, useCompletedTranslation ? language : 'en');
  }, [onTranslationChange, showTranslation, translated, sourceText, language, loading, error]);

  const flushTelemetry = () => {
    const pending = pendingTelemetryRef.current;
    if (!pending?.finished || telemetrySentRef.current || requestStartedAtRef.current === null) return;
    telemetrySentRef.current = true;
    void fetch('/api/translate/telemetry', {
      method: 'POST',
      credentials: 'include',
      keepalive: true,
      headers: { 'content-type': 'application/json' },
      body: JSON.stringify({
        contentType,
        targetLang: language,
        firstChunkCacheStatus: firstChunkCacheStatusRef.current,
        firstVisibleMs: firstVisibleMsRef.current,
        totalMs: pending.totalMs,
        resultStatus: pending.resultStatus
      })
    }).catch(() => { /* Telemetry is best-effort and must never affect translation. */ });
  };

  useEffect(() => {
    if (!translated || requestStartedAtRef.current === null || firstVisibleMsRef.current !== null) return;
    let secondFrame = 0;
    const firstFrame = window.requestAnimationFrame(() => {
      secondFrame = window.requestAnimationFrame(() => {
        if (firstVisibleMsRef.current === null && requestStartedAtRef.current !== null) {
          firstVisibleMsRef.current = Math.max(0, Math.round(performance.now() - requestStartedAtRef.current));
          flushTelemetry();
        }
      });
    });
    return () => {
      window.cancelAnimationFrame(firstFrame);
      if (secondFrame) window.cancelAnimationFrame(secondFrame);
    };
  }, [translated]);

  useEffect(() => {
    generation.current += 1;
    abortRef.current?.abort();
    setTranslated('');
    setShowTranslation(false);
    setLoading(false);
    setProgress('');
    setError('');
    return () => abortRef.current?.abort();
  }, [contentType, contentId, sourceText, language]);

  if (language === 'en' || !sourceText.trim()) return null;

  const translate = async () => {
    if (translated && !error) { setShowTranslation(value => !value); return; }
    const requestGeneration = generation.current;
    // Give immediate feedback while hashing the source and checking IndexedDB.
    setLoading(true);
    setShowTranslation(true);
    setProgress(t('translate.translating'));
    setError('');
    let cacheKey: string;
    try {
      cacheKey = await translationCacheKey(contentType, contentId, sourceText, language) || '';
      if (requestGeneration !== generation.current) return;
      const cached = cacheKey ? await readTranslationCache(cacheKey) : null;
      if (requestGeneration !== generation.current) return;
      if (cached) {
        setTranslated(cached);
        setShowTranslation(true);
        setLoading(false);
        setProgress('');
        return;
      }
    } catch {
      if (requestGeneration === generation.current) {
        setLoading(false);
        setShowTranslation(false);
        setProgress('');
        setError(t('translate.error'));
      }
      return;
    }

    const controller = new AbortController();
    abortRef.current?.abort();
    abortRef.current = controller;
    setLoading(true);
    setError('');
    setProgress('');
    setTranslated('');
    setShowTranslation(true);
    requestStartedAtRef.current = performance.now();
    firstVisibleMsRef.current = null;
    firstChunkCacheStatusRef.current = 'unknown';
    pendingTelemetryRef.current = null;
    telemetrySentRef.current = false;
    let telemetryResultStatus: 'success' | 'partial' | 'error' = 'success';
    let telemetryEligible = true;

    const completed = new Map<number, string>();
    const separators = new Map<number, string>();
    const failed = new Set<number>();
    let busyFailure = false;
    let expectedTotal = 0;
    let done = false;

    const applyChunk = (event: Extract<StreamEvent, { type: 'chunk' }>) => {
      completed.set(event.index, event.translation);
      if (event.index === 0) firstChunkCacheStatusRef.current = event.cached ? 'hit' : 'miss';
      separators.set(event.index, event.separatorAfter || '');
      expectedTotal = event.total;
      let ordered = '';
      for (let index = 0; index < expectedTotal && completed.has(index); index += 1) ordered += completed.get(index)! + (separators.get(index) || '');
      if (requestGeneration === generation.current) {
        setTranslated(ordered);
        setProgress(`${completed.size}/${expectedTotal}`);
      }
    };

    try {
      const response = await fetch('/api/translate', {
        method: 'POST',
        credentials: 'include',
        headers: { 'content-type': 'application/json', accept: 'text/event-stream, application/json' },
        body: JSON.stringify({ contentType, contentId, sourceText, targetLang: language }),
        signal: controller.signal
      });
      if (!response.ok) {
        let code = 'translation_failed';
        try { code = (await response.json()).error || code; } catch { /* Non-JSON error. */ }
        throw new Error(code);
      }

      if (response.headers.get('content-type')?.includes('text/event-stream') && response.body) {
        const reader = response.body.getReader();
        const decoder = new TextDecoder();
        let buffer = '';
        const handleFrame = async (frame: string) => {
          const data = frame.split('\n').filter(line => line.startsWith('data:')).map(line => line.slice(5).trim()).join('\n');
          if (!data) return;
          const event = JSON.parse(data) as StreamEvent;
          if (event.type === 'chunk') applyChunk(event);
          else if (event.type === 'chunk_error') { failed.add(event.index); if (event.error === 'translation_busy_retry') busyFailure = true; expectedTotal = event.total; }
          else if (event.type === 'fatal') throw new Error(event.error);
          else if (event.type === 'done') {
            done = true;
            expectedTotal = event.total;
            if (event.complete && completed.size === event.total) {
              const full = Array.from({ length: event.total }, (_, index) => (completed.get(index) || '') + (separators.get(index) || '')).join('');
              if (cacheKey) await writeTranslationCache(cacheKey, full);
              if (requestGeneration === generation.current) { setTranslated(full); setProgress(''); }
            } else if (requestGeneration === generation.current) {
              telemetryResultStatus = 'partial';
              setError(busyFailure ? t('translate.busy') : t('translate.error'));
              setProgress('');
            }
          }
        };
        while (true) {
          const { value, done: streamDone } = await reader.read();
          if (streamDone) break;
          buffer += decoder.decode(value, { stream: true });
          const frames = buffer.split('\n\n');
          buffer = frames.pop() || '';
          for (const frame of frames) await handleFrame(frame);
        }
        buffer += decoder.decode();
        if (buffer.trim()) await handleFrame(buffer);
        if (!done) throw new Error('translation_stream_incomplete');
      } else {
        const payload = await response.json();
        if (typeof payload.translation !== 'string') throw new Error(payload.error || 'translation_failed');
        if (cacheKey) await writeTranslationCache(cacheKey, payload.translation);
        if (requestGeneration === generation.current) setTranslated(payload.translation);
      }
    } catch (err) {
      if (err instanceof Error && err.name === 'AbortError') {
        telemetryEligible = false;
        return;
      }
      telemetryResultStatus = 'error';
      if (requestGeneration === generation.current) {
        if (!completed.size) setShowTranslation(false);
        setError(err instanceof Error && err.message === 'translation_busy_retry' ? t('translate.busy') : t('translate.error'));
      }
    } finally {
      if (telemetryEligible && requestStartedAtRef.current !== null) {
        pendingTelemetryRef.current = {
          totalMs: Math.max(0, Math.round(performance.now() - requestStartedAtRef.current)),
          resultStatus: telemetryResultStatus,
          finished: true
        };
        flushTelemetry();
      }
      if (requestGeneration === generation.current) {
        setLoading(false);
        if (!failed.size) setProgress('');
      }
      if (abortRef.current === controller) abortRef.current = null;
    }
  };

  return <div className="translate-control">
    <button type="button" className="translate-button" onClick={translate} disabled={loading}>
      {showTranslation ? <RotateCcw size={15} /> : <Languages size={15} />}
      {loading ? t('translate.translating') : error ? t('translate.retry') : showTranslation ? t('translate.hide') : t('translate.button')}
    </button>
    {showTranslation && <section className="translate-result" aria-live="polite">
      <div className="translate-result-label">{t('translate.translation')}{progress ? ` · ${progress}` : ''}</div>
      <div>{translated}</div>
      {loading && <p className="translate-progress" role="status">{t('translate.translating')}</p>}
    </section>}
    {error && <p className="translate-error" role="alert">{error}</p>}
  </div>;
}
