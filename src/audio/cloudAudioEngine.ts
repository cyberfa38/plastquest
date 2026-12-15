import { audioEngine, prepareSpeechText, type AudioLanguage, type AudioSnapshot } from './audioEngine';

function splitCloudText(value: string, maxLength = 3000): string[] {
  const sentences = value.match(/[^.!?;]+[.!?;]?/g) || [value];
  const chunks: string[] = [];
  let current = '';
  for (const raw of sentences) {
    const sentence = raw.trim();
    if (!sentence) continue;
    const parts = sentence.length > maxLength ? sentence.split(/\s+/) : [sentence];
    for (const part of parts) {
      if (part.length > maxLength) {
        if (current) chunks.push(current);
        current = '';
        for (let i = 0; i < part.length; i += maxLength) chunks.push(part.slice(i, i + maxLength));
      } else if ((current + ' ' + part).trim().length > maxLength && current) {
        chunks.push(current);
        current = part;
      } else current = (current + ' ' + part).trim();
    }
  }
  if (current) chunks.push(current);
  return chunks;
}

class PreferredAudioEngine {
  private chunks: string[] = [];
  private originalText = '';
  private language: AudioLanguage = 'en';
  private rate = 1;
  private index = 0;
  private state: AudioSnapshot['state'] = 'idle';
  private listener?: (snapshot: AudioSnapshot) => void;
  private audio?: HTMLAudioElement;
  private objectUrl?: string;
  private requestId = 0;
  private controller?: AbortController;
  private audioCache = new Map<string, string>();
  private usingNative = false;
  private fallbackReason?: string;
  private subscribers = new Set<(snapshot: AudioSnapshot) => void>();

  get supported(): boolean {
    return typeof window !== 'undefined' && typeof Audio !== 'undefined';
  }

  getAvailableVoices(): SpeechSynthesisVoice[] {
    return audioEngine.getAvailableVoices();
  }

  private publish(currentText = this.chunks[this.index] || '') {
    const snapshot: AudioSnapshot = { state: this.state, chunkIndex: this.index, chunkCount: this.chunks.length, currentText, engine: this.usingNative ? 'native' : 'cloud', fallbackReason: this.fallbackReason };
    this.listener?.(snapshot);
    this.subscribers.forEach(subscriber => subscriber(snapshot));
  }

  getSnapshot(): AudioSnapshot {
    return { state: this.state, chunkIndex: this.index, chunkCount: this.chunks.length, currentText: this.chunks[this.index] || '', engine: this.usingNative ? 'native' : 'cloud', fallbackReason: this.fallbackReason };
  }

  subscribe(subscriber: (snapshot: AudioSnapshot) => void): () => void {
    this.subscribers.add(subscriber);
    subscriber(this.getSnapshot());
    return () => this.subscribers.delete(subscriber);
  }

  detach(listener: (snapshot: AudioSnapshot) => void) {
    if (this.listener === listener) this.listener = undefined;
  }

  private releaseAudio() {
    if (this.audio) {
      this.audio.onended = null;
      this.audio.onerror = null;
      this.audio.pause();
      this.audio.src = '';
      this.audio = undefined;
    }
    if (this.objectUrl) {
      URL.revokeObjectURL(this.objectUrl);
      this.objectUrl = undefined;
    }
  }

  async play(text: string, language: AudioLanguage, rate: number, listener: (snapshot: AudioSnapshot) => void, startAt = 0) {
    this.stop();
    this.listener = listener;
    this.originalText = text;
    this.language = language;
    this.rate = rate;
    this.chunks = splitCloudText(prepareSpeechText(text));
    this.index = Math.max(0, Math.min(startAt, Math.max(0, this.chunks.length - 1)));
    this.usingNative = false;
    this.fallbackReason = undefined;
    if (!this.chunks.length) {
      this.state = 'ended';
      this.publish('');
      return;
    }
    this.requestId += 1;
    await this.playCurrent(this.requestId);
  }

  private async playCurrent(requestId: number) {
    if (this.usingNative) return;
    if (this.index >= this.chunks.length) {
      this.state = 'ended';
      this.publish('');
      return;
    }
    try {
      const cacheKey = this.language + ':' + this.chunks[this.index];
      let audioContent = this.audioCache.get(cacheKey);
      if (audioContent) {
        this.audioCache.delete(cacheKey);
        this.audioCache.set(cacheKey, audioContent);
      } else {
        const controller = new AbortController();
        this.controller = controller;
        const response = await fetch('/api/audio/synthesize', {
          method: 'POST',
          credentials: 'include',
          headers: { 'content-type': 'application/json', accept: 'application/json' },
          body: JSON.stringify({ text: this.chunks[this.index], language: this.language }),
          signal: controller.signal
        });
        const payload = await response.json().catch(() => ({})) as { audioContent?: string; error?: string };
        if (!response.ok) throw new Error(payload.error || `cloud_tts_http_${response.status}`);
        if (requestId !== this.requestId) return;
        if (this.controller === controller) this.controller = undefined;
        if (!payload.audioContent) throw new Error('empty_audio');
        audioContent = payload.audioContent;
        this.audioCache.set(cacheKey, audioContent);
        if (this.audioCache.size > 24) this.audioCache.delete(this.audioCache.keys().next().value!);
      }
      if (requestId !== this.requestId) return;
      const binary = atob(audioContent);
      const bytes = new Uint8Array(binary.length);
      for (let i = 0; i < binary.length; i += 1) bytes[i] = binary.charCodeAt(i);
      this.objectUrl = URL.createObjectURL(new Blob([bytes], { type: 'audio/mpeg' }));
      this.audio = new Audio(this.objectUrl);
      this.audio.playbackRate = this.rate;
      this.audio.onended = () => {
        if (requestId !== this.requestId || this.usingNative) return;
        this.releaseAudio();
        this.index += 1;
        void this.playCurrent(requestId);
      };
      this.audio.onerror = () => this.fallbackToNative('cloud_audio_playback_error');
      await this.audio.play();
      if (requestId !== this.requestId) return;
      this.state = 'playing';
      this.publish();
    } catch (error) {
      if (requestId === this.requestId) this.fallbackToNative(error instanceof Error ? error.message : 'cloud_tts_unavailable');
    }
  }

  private fallbackToNative(reason = 'cloud_tts_unavailable') {
    if (this.usingNative) return;
    this.usingNative = true;
    this.fallbackReason = reason;
    this.releaseAudio();
    this.state = 'idle';
    this.publish();
    audioEngine.play(this.originalText, this.language, this.rate, snapshot => {
      this.state = snapshot.state;
      const next: AudioSnapshot = { ...snapshot, engine: 'native', fallbackReason: this.fallbackReason };
      this.listener?.(next);
      this.subscribers.forEach(subscriber => subscriber(next));
    });
  }

  pause() {
    if (this.usingNative) return audioEngine.pause();
    if (!this.audio || this.state !== 'playing') return;
    this.audio.pause();
    this.state = 'paused';
    this.publish();
  }

  resume() {
    if (this.usingNative) return audioEngine.resume();
    if (!this.audio || this.state !== 'paused') return;
    void this.audio.play().then(() => {
      this.state = 'playing';
      this.publish();
    }).catch(() => this.fallbackToNative());
  }

  stop() {
    this.requestId += 1;
    this.controller?.abort();
    this.controller = undefined;
    this.releaseAudio();
    audioEngine.stop();
    this.state = 'idle';
    this.usingNative = false;
    this.fallbackReason = undefined;
    this.publish('');
  }

  dispose() {
    this.requestId += 1;
    this.controller?.abort();
    this.controller = undefined;
    this.releaseAudio();
    audioEngine.dispose();
    this.state = 'idle';
    this.listener = undefined;
  }

  seek(delta: number) {
    if (this.usingNative) return audioEngine.seek(delta);
    if (!this.chunks.length) return;
    this.index = Math.max(0, Math.min(this.chunks.length - 1, this.index + delta));
    this.requestId += 1;
    this.controller?.abort();
    this.controller = undefined;
    this.releaseAudio();
    void this.playCurrent(this.requestId);
  }

  setRate(rate: number) {
    this.rate = rate;
    if (this.usingNative) return audioEngine.setRate(rate);
    if (this.audio) this.audio.playbackRate = rate;
  }
}

export const preferredAudioEngine = new PreferredAudioEngine();
