import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { AudioLines, Pause, Play, SkipBack, SkipForward, Volume2 } from 'lucide-react';
import { preferredAudioEngine as audioEngine } from '../../audio/cloudAudioEngine';
import type { AudioLanguage, AudioSnapshot } from '../../audio/audioEngine';
import { useI18n } from '../../i18n';
import './audio-player.css';

type Props = { title: string; text: string; language: AudioLanguage; trackId?: string };
type SavedResume = { trackId: string; title: string; language: AudioLanguage; chunkIndex: number; state: string; updatedAt: string };
const SPEEDS = [0.75, 1, 1.25, 1.5];
const RESUME_KEY = 'plastquest-audio-resume-v1';

function readResume(trackId: string, language: AudioLanguage): SavedResume | null {
  try {
    const value = JSON.parse(localStorage.getItem(RESUME_KEY) || 'null') as SavedResume | null;
    return value?.trackId === trackId && value.language === language && value.state !== 'ended' ? value : null;
  } catch { return null; }
}

export default function AudioPlayer({ title, text, language, trackId }: Props) {
  const { t } = useI18n();
  const [snapshot, setSnapshot] = useState<AudioSnapshot>({ state: 'idle', chunkIndex: 0, chunkCount: 0 });
  const [rate, setRate] = useState(1);
  const [available, setAvailable] = useState(true);
  const preparedText = useMemo(() => text.trim(), [text]);
  const stableTrackId = trackId || title;
  const trackSignature = stableTrackId + ':' + language;
  const previousTrack = useRef(trackSignature);
  const [resumePoint, setResumePoint] = useState<SavedResume | null>(() => readResume(stableTrackId, language));

  const handleSnapshot = useCallback((next: AudioSnapshot) => {
    setSnapshot(next);
    try {
      const saved: SavedResume = { trackId: stableTrackId, title, language, chunkIndex: next.chunkIndex, state: next.state, updatedAt: new Date().toISOString() };
      localStorage.setItem(RESUME_KEY, JSON.stringify(saved));
      setResumePoint(next.state === 'ended' ? null : saved);
    } catch { /* Listening progress is best-effort when storage is unavailable. */ }
  }, [stableTrackId, title, language]);

  useEffect(() => {
    const refresh = () => {
      setAvailable(audioEngine.supported);
      audioEngine.getAvailableVoices();
    };
    refresh();
    if (!audioEngine.supported) return;
    window.speechSynthesis.addEventListener?.('voiceschanged', refresh);
    return () => {
      window.speechSynthesis.removeEventListener?.('voiceschanged', refresh);
      audioEngine.detach(handleSnapshot);
    };
  }, [handleSnapshot]);

  useEffect(() => {
    if (previousTrack.current !== trackSignature) {
      audioEngine.stop();
      setSnapshot({ state: 'idle', chunkIndex: 0, chunkCount: 0 });
      previousTrack.current = trackSignature;
    }
    setResumePoint(readResume(stableTrackId, language));
  }, [trackSignature, stableTrackId]);

  useEffect(() => audioEngine.subscribe(next => {
    try {
      const current = JSON.parse(localStorage.getItem('plastquest-audio-current-track-v1') || 'null');
      if (current?.trackId === stableTrackId) setSnapshot(next);
    } catch { /* The dock remains the primary playback surface if storage is unavailable. */ }
  }), [stableTrackId]);

  const progress = snapshot.state === 'ended' ? 100 : snapshot.chunkCount ? Math.min(100, Math.round(((snapshot.chunkIndex + 0.15) / snapshot.chunkCount) * 100)) : 0;
  const playing = snapshot.state === 'playing';
  const start = (from = 0) => {
    window.dispatchEvent(new CustomEvent('plastquest-audio-track', { detail: { title, language, trackId: stableTrackId } }));
    void audioEngine.play(preparedText, language, rate, handleSnapshot, from);
  };
  const toggle = () => {
    if (playing) audioEngine.pause();
    else if (snapshot.state === 'paused') audioEngine.resume();
    else start(snapshot.state === 'ended' ? 0 : (resumePoint?.chunkIndex ?? snapshot.chunkIndex));
  };

  return (
    <section className="study-audio-player" aria-label={t('audio.listen')}>
      <div className="study-audio-topline">
        <span className="study-audio-icon"><AudioLines size={17} /></span>
        <div className="study-audio-heading">
          <strong>{t('audio.listen')}</strong>
          <span>{title}</span>
        </div>
        <span className="study-audio-native"><Volume2 size={12} /> {t(snapshot.engine === 'cloud' ? 'audio.cloudVoice' : snapshot.engine === 'native' ? 'audio.deviceVoice' : 'audio.cloudPreferred')}</span>
      </div>
      {available ? <>
        {resumePoint && snapshot.state === 'idle' && <button type="button" className="study-audio-resume" onClick={() => start(resumePoint.chunkIndex)}>{t('audio.resume')} · {t('audio.history')}</button>}
        <div className="study-audio-progress" role="progressbar" aria-label="Audio progress" aria-valuemin={0} aria-valuemax={100} aria-valuenow={progress}>
          <span style={{ width: progress + '%' }} />
        </div>
        {snapshot.currentText && (playing || snapshot.state === 'paused') && <p className="study-audio-caption" aria-live="polite">{snapshot.currentText}</p>}
        <div className="study-audio-controls">
          <button type="button" className="study-audio-skip" onClick={() => snapshot.chunkCount ? audioEngine.seek(-1) : start()} disabled={!preparedText} aria-label={t('audio.previousPhrase')}><SkipBack size={17} /></button>
          <button type="button" className="study-audio-play" onClick={toggle} disabled={!preparedText} aria-label={playing ? t('audio.pause') : t('audio.play')}>
            {playing ? <Pause size={18} fill="currentColor" /> : <Play size={18} fill="currentColor" />}
          </button>
          <button type="button" className="study-audio-skip" onClick={() => snapshot.chunkCount ? audioEngine.seek(1) : start()} disabled={!preparedText} aria-label={t('audio.nextPhrase')}><SkipForward size={17} /></button>
          <span className="study-audio-status">{snapshot.state === 'playing' ? t('audio.playing') : snapshot.state === 'paused' ? t('audio.paused') : snapshot.state === 'ended' ? t('audio.finished') : t('audio.ready')}</span>
          <label className="study-audio-speed">{t('audio.speed')}
            <select value={rate} onChange={event => { const next = Number(event.target.value); setRate(next); audioEngine.setRate(next); }}>
              {SPEEDS.map(speed => <option key={speed} value={speed}>{speed}×</option>)}
            </select>
          </label>
        </div>
        <p className="study-audio-note">{snapshot.engine === 'native' ? t(snapshot.fallbackReason === 'monthly_tts_limit_reached' ? 'audio.fallbackQuota' : 'audio.fallbackUnavailable') : t('audio.note')}</p>
      </> : <p className="study-audio-note">{t('audio.unsupported')}</p>}
    </section>
  );
}
