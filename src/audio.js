// Sonidos opcionales generados con WebAudio (sin archivos externos).

let ctx = null;

function getContext() {
  if (typeof window === 'undefined') return null;
  if (!ctx) {
    const AudioCtx = window.AudioContext || window.webkitAudioContext;
    if (!AudioCtx) return null;
    ctx = new AudioCtx();
  }
  if (ctx.state === 'suspended') {
    ctx.resume().catch(() => {});
  }
  return ctx;
}

function tone(audio, { freq, start = 0, duration = 0.12, type = 'sine', volume = 0.06 }) {
  const osc = audio.createOscillator();
  const gain = audio.createGain();
  const now = audio.currentTime + start;

  osc.type = type;
  osc.frequency.setValueAtTime(freq, now);
  gain.gain.setValueAtTime(0.0001, now);
  gain.gain.exponentialRampToValueAtTime(volume, now + 0.015);
  gain.gain.exponentialRampToValueAtTime(0.0001, now + duration);

  osc.connect(gain);
  gain.connect(audio.destination);
  osc.start(now);
  osc.stop(now + duration + 0.02);
}

export function playTap(enabled) {
  if (!enabled) return;
  const a = getContext();
  if (!a) return;
  tone(a, { freq: 660, duration: 0.05, type: 'sine', volume: 0.025 });
}

export function playCorrect(enabled) {
  if (!enabled) return;
  const a = getContext();
  if (!a) return;
  tone(a, { freq: 523.25, duration: 0.09, type: 'triangle', volume: 0.07 });
  tone(a, { freq: 659.25, start: 0.06, duration: 0.09, type: 'triangle', volume: 0.07 });
  tone(a, { freq: 783.99, start: 0.12, duration: 0.14, type: 'triangle', volume: 0.07 });
}

export function playWrong(enabled) {
  if (!enabled) return;
  const a = getContext();
  if (!a) return;
  tone(a, { freq: 196, duration: 0.16, type: 'sawtooth', volume: 0.05 });
  tone(a, { freq: 146.83, start: 0.09, duration: 0.2, type: 'sawtooth', volume: 0.05 });
}

export function playWin(enabled) {
  if (!enabled) return;
  const a = getContext();
  if (!a) return;
  const notes = [523.25, 659.25, 783.99, 1046.5];
  notes.forEach((freq, i) => {
    tone(a, { freq, start: i * 0.09, duration: 0.2, type: 'square', volume: 0.05 });
  });
}
