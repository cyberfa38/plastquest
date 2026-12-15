export type AudioLanguage = 'en' | 'tr' | 'de' | 'es' | 'fr';
export type AudioPlaybackState = 'idle' | 'playing' | 'paused' | 'ended' | 'unsupported';
export type AudioSnapshot = { state: AudioPlaybackState; chunkIndex: number; chunkCount: number; currentText?: string; engine?: 'cloud' | 'native'; fallbackReason?: string };

const LOCALES: Record<AudioLanguage, string> = {
  en: 'en-US', tr: 'tr-TR', de: 'de-DE', es: 'es-ES', fr: 'fr-FR',
};

// Speech-only substitutions. The visible clinical lesson text is never changed.
const PRONUNCIATION: Array<[RegExp, string]> = [
  [/\bDIEP\b/gi, 'D I E P'],
  [/\bSIEA\b/gi, 'S I E A'],
  [/\bSGAP\b/gi, 'S G A P'],
  [/\bIGAP\b/gi, 'I G A P'],
  [/\bALT\b/g, 'A L T'],
  [/\bSMAS\b/gi, 'S M A S'],
  [/\bFTSG\b/gi, 'F T S G'],
  [/\bSTSG\b/gi, 'S T S G'],
  [/\bATLS\b/gi, 'A T L S'],
  [/\bEBOPRAS\b/gi, 'E B O P R A S'],
];

export function prepareSpeechText(value: string): string {
  return PRONUNCIATION.reduce((text, [pattern, replacement]) => text.replace(pattern, replacement), value)
    .replace(/[•▪]/g, '. ')
    .replace(/\s+/g, ' ')
    .trim();
}

function splitForSpeech(value: string, maxLength = 220): string[] {
  const sentences = value.match(/[^.!?;]+[.!?;]?/g) || [value];
  const chunks: string[] = [];
  let current = '';
  for (const raw of sentences) {
    const sentence = raw.trim();
    if (!sentence) continue;
    if (sentence.length > maxLength) {
      if (current) chunks.push(current);
      current = '';
      const words = sentence.split(/\s+/);
      for (const word of words) {
        if ((current + ' ' + word).trim().length > maxLength && current) {
          chunks.push(current);
          current = word;
        } else current = (current + ' ' + word).trim();
      }
    } else if ((current + ' ' + sentence).trim().length > maxLength && current) {
      chunks.push(current);
      current = sentence;
    } else current = (current + ' ' + sentence).trim();
  }
  if (current) chunks.push(current);
  return chunks;
}

class NativeAudioEngine {
  private chunks: string[] = [];
  private index = 0;
  private language: AudioLanguage = 'en';
  private rate = 1;
  private state: AudioPlaybackState = 'idle';
  private listener?: (snapshot: AudioSnapshot) => void;
  private voices: SpeechSynthesisVoice[] = [];
  private pauseAfterStart = false;

  get supported(): boolean {
    return typeof window !== 'undefined' && 'speechSynthesis' in window && 'SpeechSynthesisUtterance' in window;
  }

  getAvailableVoices(): SpeechSynthesisVoice[] {
    if (!this.supported) return [];
    this.voices = window.speechSynthesis.getVoices();
    return this.voices;
  }

  private publish() {
    this.listener?.({ state: this.state, chunkIndex: this.index, chunkCount: this.chunks.length, currentText: this.chunks[this.index] || '' });
  }

  private selectVoice(locale: string): SpeechSynthesisVoice | undefined {
    const voices = this.getAvailableVoices();
    const matching = voices.filter(voice => voice.lang.toLowerCase() === locale.toLowerCase());
    return matching.find(voice => /enhanced|premium|neural|natural/i.test(voice.name)) ||
      matching.find(voice => voice.default) || matching[0] ||
      voices.find(voice => voice.lang.toLowerCase().startsWith(locale.slice(0, 2)) && /enhanced|premium|neural|natural/i.test(voice.name)) ||
      voices.find(voice => voice.lang.toLowerCase().startsWith(locale.slice(0, 2))) ||
      voices.find(voice => voice.default);
  }

  play(text: string, language: AudioLanguage, rate: number, listener: (snapshot: AudioSnapshot) => void, startAt = 0) {
    this.listener = listener;
    if (!this.supported) {
      this.state = 'unsupported';
      this.publish();
      return;
    }
    this.chunks = splitForSpeech(prepareSpeechText(text));
    this.language = language;
    this.rate = rate;
    this.index = Math.max(0, Math.min(startAt, this.chunks.length - 1));
    window.speechSynthesis.cancel();
    if (!this.chunks.length) {
      this.state = 'ended';
      this.publish();
      return;
    }
    this.speakCurrent();
  }

  private speakCurrent() {
    if (!this.supported || this.index >= this.chunks.length) {
      this.state = 'ended';
      this.publish();
      return;
    }
    const utterance = new SpeechSynthesisUtterance(this.chunks[this.index]);
    const locale = LOCALES[this.language];
    utterance.lang = locale;
    utterance.rate = this.rate;
    const voice = this.selectVoice(locale);
    if (voice) utterance.voice = voice;
    utterance.onstart = () => {
      if (this.pauseAfterStart) {
        this.pauseAfterStart = false;
        window.speechSynthesis.pause();
        this.state = 'paused';
      } else this.state = 'playing';
      this.publish();
    };
    utterance.onend = () => {
      if (this.state !== 'playing') return;
      this.index += 1;
      if (this.index >= this.chunks.length) {
        this.state = 'ended';
        this.publish();
      } else this.speakCurrent();
    };
    utterance.onerror = event => {
      if (event.error === 'canceled' || event.error === 'interrupted') return;
      this.state = 'idle';
      this.publish();
    };
    window.speechSynthesis.speak(utterance);
  }

  pause() {
    if (!this.supported || this.state !== 'playing') return;
    window.speechSynthesis.pause();
    this.state = 'paused';
    this.publish();
  }

  resume() {
    if (!this.supported || this.state !== 'paused') return;
    window.speechSynthesis.resume();
    this.state = 'playing';
    this.publish();
  }

  stop() {
    if (this.supported) window.speechSynthesis.cancel();
    this.state = 'idle';
    this.publish();
  }

  dispose() {
    if (this.supported) window.speechSynthesis.cancel();
    this.state = 'idle';
    this.listener = undefined;
  }

  seek(delta: number) {
    if (!this.chunks.length || !this.supported) return;
    const wasPaused = this.state === 'paused';
    this.index = Math.max(0, Math.min(this.chunks.length - 1, this.index + delta));
    window.speechSynthesis.cancel();
    this.pauseAfterStart = wasPaused;
    this.speakCurrent();
  }

  setRate(rate: number) {
    this.rate = rate;
    if (this.state === 'playing' || this.state === 'paused') {
      const wasPaused = this.state === 'paused';
      if (this.supported) window.speechSynthesis.cancel();
      this.pauseAfterStart = wasPaused;
      this.speakCurrent();
    }
  }
}

export const audioEngine = new NativeAudioEngine();
