import { useEffect, useState } from 'react';
import { AudioLines, Pause, Play, SkipBack, SkipForward, X } from 'lucide-react';
import { preferredAudioEngine as audioEngine } from '../../audio/cloudAudioEngine';
import type { AudioSnapshot } from '../../audio/audioEngine';
import { useI18n } from '../../i18n';
import './audio-dock.css';

type Track = { title: string; language: string; trackId: string; updatedAt: string };
type AudioDockProps = { initialTrack?: Omit<Track, 'updatedAt'> | null };
const TRACK_KEY = 'plastquest-audio-current-track-v1';
const HISTORY_KEY = 'plastquest-audio-history-v1';

function readTrack(): Track | null {
  try { return JSON.parse(localStorage.getItem(TRACK_KEY) || 'null') as Track | null; } catch { return null; }
}
function readHistory(): Track[] {
  try {
    const value = JSON.parse(localStorage.getItem(HISTORY_KEY) || '[]');
    return Array.isArray(value) ? value.filter(item => item && typeof item.title === 'string').slice(0, 5) : [];
  } catch { return []; }
}

export default function AudioDock({ initialTrack = null }: AudioDockProps) {
  const { t } = useI18n();
  const [track, setTrack] = useState<Track | null>(() => initialTrack ? { ...initialTrack, updatedAt: new Date().toISOString() } : readTrack());
  const [history, setHistory] = useState<Track[]>(readHistory);
  const [snapshot, setSnapshot] = useState<AudioSnapshot>(() => audioEngine.getSnapshot());
  const [dismissed, setDismissed] = useState(false);

  useEffect(() => {
    if (!initialTrack?.title || !initialTrack.trackId) return;
    const next = { ...initialTrack, updatedAt: new Date().toISOString() };
    localStorage.setItem(TRACK_KEY, JSON.stringify(next));
    setHistory(current => {
      const updated = [next, ...current.filter(item => item.trackId !== next.trackId)].slice(0, 5);
      localStorage.setItem(HISTORY_KEY, JSON.stringify(updated));
      return updated;
    });
  }, [initialTrack]);

  useEffect(() => {
    const unsubscribe = audioEngine.subscribe(setSnapshot);
    const onTrack = (event: Event) => {
      const detail = (event as CustomEvent<Track>).detail;
      if (!detail?.title || !detail.trackId) return;
      const next = { ...detail, updatedAt: new Date().toISOString() };
      setTrack(next);
      setDismissed(false);
      localStorage.setItem(TRACK_KEY, JSON.stringify(next));
      setHistory(current => {
        const updated = [next, ...current.filter(item => item.trackId !== next.trackId)].slice(0, 5);
        localStorage.setItem(HISTORY_KEY, JSON.stringify(updated));
        return updated;
      });
    };
    window.addEventListener('plastquest-audio-track', onTrack);
    return () => {
      unsubscribe();
      window.removeEventListener('plastquest-audio-track', onTrack);
    };
  }, []);

  useEffect(() => {
    if (!track || !['playing', 'paused', 'ended'].includes(snapshot.state)) return;
    try {
      const raw = JSON.parse(localStorage.getItem('plastquest-audio-resume-v1') || '{}');
      const saved = raw.trackId === track.trackId ? raw : {};
      localStorage.setItem('plastquest-audio-resume-v1', JSON.stringify({
        ...saved,
        trackId: track.trackId,
        title: track.title,
        language: track.language,
        state: snapshot.state,
        chunkIndex: snapshot.chunkIndex,
        updatedAt: new Date().toISOString()
      }));
    } catch { /* Resume history is optional. */ }
  }, [snapshot.state, snapshot.chunkIndex, track]);

  useEffect(() => {
    if (!('mediaSession' in navigator)) return;
    try {
      navigator.mediaSession.metadata = track && 'MediaMetadata' in window
        ? new MediaMetadata({ title: track.title, artist: 'PLASTQUEST Study Room', album: 'Audio learning' })
        : null;
      navigator.mediaSession.setActionHandler('play', () => audioEngine.resume());
      navigator.mediaSession.setActionHandler('pause', () => audioEngine.pause());
      navigator.mediaSession.setActionHandler('previoustrack', () => audioEngine.seek(-1));
      navigator.mediaSession.setActionHandler('nexttrack', () => audioEngine.seek(1));
      navigator.mediaSession.setActionHandler('stop', () => audioEngine.stop());
    } catch { /* Media Session is not supported consistently across browsers. */ }
    return () => {
      if (!('mediaSession' in navigator)) return;
      try {
        ['play', 'pause', 'previoustrack', 'nexttrack', 'stop'].forEach(action => navigator.mediaSession.setActionHandler(action as MediaSessionAction, null));
      } catch { /* Optional browser integration. */ }
    };
  }, [track?.title]);

  if (!track || dismissed || !['playing', 'paused'].includes(snapshot.state)) return null;
  const playing = snapshot.state === 'playing';
  return (
    <aside className="study-audio-dock" aria-label={t('audio.backgroundTitle')}>
      <div className="study-audio-dock-top">
        <span className="study-audio-dock-icon"><AudioLines size={17} /></span>
        <div className="study-audio-dock-copy">
          <strong>{track.title}</strong>
          <span>{t('audio.backgroundTitle')} · {track.language.toUpperCase()}</span>
        </div>
        <button type="button" className="study-audio-dock-close" onClick={() => setDismissed(true)} aria-label={t('audio.close')}><X size={15} /></button>
      </div>
      <div className="study-audio-dock-controls">
        <button type="button" onClick={() => audioEngine.seek(-1)} aria-label={t('audio.previousPhrase')}><SkipBack size={16} /></button>
        <button type="button" className="study-audio-dock-main" onClick={() => playing ? audioEngine.pause() : audioEngine.resume()} aria-label={playing ? t('audio.pause') : t('audio.play')}>
          {playing ? <Pause size={17} fill="currentColor" /> : <Play size={17} fill="currentColor" />}
        </button>
        <button type="button" onClick={() => audioEngine.seek(1)} aria-label={t('audio.nextPhrase')}><SkipForward size={16} /></button>
        <span>{playing ? t('audio.playing') : t('audio.paused')}</span>
        <button type="button" className="study-audio-dock-stop" onClick={() => { audioEngine.stop(); try { const saved = JSON.parse(localStorage.getItem('plastquest-audio-resume-v1') || '{}'); if (saved.trackId === track.trackId) localStorage.setItem('plastquest-audio-resume-v1', JSON.stringify({ ...saved, state: 'ended', updatedAt: new Date().toISOString() })); } catch { /* Resume data is optional. */ } setDismissed(true); }} aria-label={t('audio.stop')}>{t('audio.stop')}</button>
      </div>
      {history.length > 1 && <details className="study-audio-dock-history">
        <summary>{t('audio.history')} · {history.length}</summary>
        <ul>{history.slice(0, 4).map(item => <li key={item.trackId}>{item.title} <span>{item.language.toUpperCase()}</span></li>)}</ul>
      </details>}
    </aside>
  );
}
