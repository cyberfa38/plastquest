import { useEffect, useMemo, useState } from 'react';
import { AudioLines, Pause, Play, SkipBack, SkipForward, Volume2 } from 'lucide-react';
import { audioEngine, type AudioLanguage, type AudioSnapshot } from '../../audio/audioEngine';
import './audio-player.css';

type Props = { title: string; text: string; language: AudioLanguage };

const SPEEDS = [0.75, 1, 1.25, 1.5];

export default function AudioPlayer({ title, text, language }: Props) {
  const [snapshot, setSnapshot] = useState<AudioSnapshot>({ state: 'idle', chunkIndex: 0, chunkCount: 0 });
  const [rate, setRate] = useState(1);
  const [available, setAvailable] = useState(true);
  const preparedText = useMemo(() => text.trim(), [text]);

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
      audioEngine.stop();
    };
  }, []);

  useEffect(() => {
    audioEngine.stop();
    setSnapshot({ state: 'idle', chunkIndex: 0, chunkCount: 0 });
  }, [preparedText, language]);

  const progress = snapshot.chunkCount ? Math.min(100, Math.round(((snapshot.chunkIndex + (snapshot.state === 'ended' ? 0 : 0.15)) / snapshot.chunkCount) * 100)) : 0;
  const playing = snapshot.state === 'playing';
  const start = (from = 0) => audioEngine.play(preparedText, language, rate, setSnapshot, from);
  const toggle = () => {
    if (playing) audioEngine.pause();
    else if (snapshot.state === 'paused') audioEngine.resume();
    else start(snapshot.state === 'ended' ? 0 : snapshot.chunkIndex);
  };

  return (
    <section className="study-audio-player" aria-label="Listen to this lesson section">
      <div className="study-audio-topline">
        <span className="study-audio-icon"><AudioLines size={17} /></span>
        <div className="study-audio-heading">
          <strong>Listen to this section</strong>
          <span>{title}</span>
        </div>
        <span className="study-audio-native"><Volume2 size={12} /> DEVICE AUDIO</span>
      </div>
      {available ? <>
        <div className="study-audio-progress" role="progressbar" aria-label="Audio progress" aria-valuemin={0} aria-valuemax={100} aria-valuenow={progress}>
          <span style={{ width: progress + '%' }} />
        </div>
        <div className="study-audio-controls">
          <button type="button" className="study-audio-skip" onClick={() => snapshot.chunkCount ? audioEngine.seek(-1) : start()} disabled={!preparedText} aria-label="Previous phrase"><SkipBack size={17} /></button>
          <button type="button" className="study-audio-play" onClick={toggle} disabled={!preparedText} aria-label={playing ? 'Pause audio' : 'Play audio'}>
            {playing ? <Pause size={18} fill="currentColor" /> : <Play size={18} fill="currentColor" />}
          </button>
          <button type="button" className="study-audio-skip" onClick={() => snapshot.chunkCount ? audioEngine.seek(1) : start()} disabled={!preparedText} aria-label="Next phrase"><SkipForward size={17} /></button>
          <span className="study-audio-status">{snapshot.state === 'playing' ? 'Playing' : snapshot.state === 'paused' ? 'Paused' : snapshot.state === 'ended' ? 'Finished' : 'Ready'}</span>
          <label className="study-audio-speed">Speed
            <select value={rate} onChange={event => { const next = Number(event.target.value); setRate(next); audioEngine.setRate(next); }}>
              {SPEEDS.map(speed => <option key={speed} value={speed}>{speed}×</option>)}
            </select>
          </label>
        </div>
        <p className="study-audio-note">Uses the best available {language.toUpperCase()} voice installed on this device. Voice quality depends on your device settings.</p>
      </> : <p className="study-audio-note">Audio playback is not supported in this browser.</p>}
    </section>
  );
}
