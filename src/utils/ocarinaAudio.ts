import { OcarinaNote } from '../types/guide';

// Frequências exatas das 5 notas da Ocarina em Ocarina of Time (escala de Ré Menor / Dó Maior):
// A = D4, C-Down = F4, C-Right = A4, C-Left = B4, C-Up = D5
export const OCARINA_FREQUENCIES: Record<OcarinaNote, number> = {
  A: 293.66, // D4
  'C-Down': 349.23, // F4
  'C-Right': 440.0, // A4
  'C-Left': 493.88, // B4
  'C-Up': 587.33, // D5
};

export const OCARINA_STAFF_POSITIONS: Record<OcarinaNote, number> = {
  // Posição percentual vertical na pauta musical (0 = topo, 100 = base)
  'C-Up': 16,
  'C-Left': 34,
  'C-Right': 48,
  'C-Down': 68,
  A: 84,
};

let sharedAudioCtx: AudioContext | null = null;
let currentSongCancel: (() => void) | null = null;

function getAudioContext(): AudioContext | null {
  if (typeof window === 'undefined') return null;
  const Ctx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
  if (!Ctx) return null;
  if (!sharedAudioCtx) {
    sharedAudioCtx = new Ctx();
  }
  if (sharedAudioCtx.state === 'suspended') {
    sharedAudioCtx.resume().catch(() => {});
  }
  return sharedAudioCtx;
}

export function playOcarinaNote(note: OcarinaNote, durationSec = 0.42): void {
  const ctx = getAudioContext();
  if (!ctx) return;

  const now = ctx.currentTime;
  const freq = OCARINA_FREQUENCIES[note];

  // Oscilador fundamental (senoide doce de ocarina de cerâmica)
  const mainOsc = ctx.createOscillator();
  mainOsc.type = 'sine';
  mainOsc.frequency.setValueAtTime(freq, now);

  // Harmônico suave de sopro (triângulo uma oitava acima bem baixinho)
  const harmonicOsc = ctx.createOscillator();
  harmonicOsc.type = 'triangle';
  harmonicOsc.frequency.setValueAtTime(freq * 2, now);

  // Vibrato suave característico da Ocarina of Time
  const vibratoOsc = ctx.createOscillator();
  const vibratoGain = ctx.createGain();
  vibratoOsc.frequency.setValueAtTime(5.4, now);
  vibratoGain.gain.setValueAtTime(0.0, now);
  vibratoGain.gain.linearRampToValueAtTime(3.2, now + 0.14);
  vibratoOsc.connect(vibratoGain);
  vibratoGain.connect(mainOsc.frequency);

  // Filtro passa-baixa para timbre aveludado
  const filter = ctx.createBiquadFilter();
  filter.type = 'lowpass';
  filter.frequency.setValueAtTime(1650, now);

  const mainGain = ctx.createGain();
  mainGain.gain.setValueAtTime(0.0001, now);
  mainGain.gain.exponentialRampToValueAtTime(0.28, now + 0.035);
  mainGain.gain.setValueAtTime(0.24, now + Math.max(0.06, durationSec - 0.09));
  mainGain.gain.exponentialRampToValueAtTime(0.0001, now + durationSec);

  const harmGain = ctx.createGain();
  harmGain.gain.setValueAtTime(0.0001, now);
  harmGain.gain.exponentialRampToValueAtTime(0.045, now + 0.04);
  harmGain.gain.exponentialRampToValueAtTime(0.0001, now + durationSec);

  mainOsc.connect(filter);
  harmonicOsc.connect(harmGain);
  harmGain.connect(filter);
  filter.connect(mainGain);
  mainGain.connect(ctx.destination);

  mainOsc.start(now);
  harmonicOsc.start(now);
  vibratoOsc.start(now);

  mainOsc.stop(now + durationSec + 0.02);
  harmonicOsc.stop(now + durationSec + 0.02);
  vibratoOsc.stop(now + durationSec + 0.02);
}

export function stopActiveSong(): void {
  if (currentSongCancel) {
    currentSongCancel();
    currentSongCancel = null;
  }
}

export function playOcarinaSequence(
  notes: OcarinaNote[],
  onStep?: (index: number | null) => void,
  tempoMs = 360
): () => void {
  stopActiveSong();
  let cancelled = false;
  const timers: number[] = [];

  notes.forEach((note, idx) => {
    const t = window.setTimeout(() => {
      if (cancelled) return;
      onStep?.(idx);
      playOcarinaNote(note, (tempoMs / 1000) * 0.92);
    }, idx * tempoMs);
    timers.push(t);
  });

  const endTimer = window.setTimeout(() => {
    if (cancelled) return;
    onStep?.(null);
    currentSongCancel = null;
  }, notes.length * tempoMs + 120);
  timers.push(endTimer);

  const cancel = () => {
    cancelled = true;
    timers.forEach((t) => window.clearTimeout(t));
    onStep?.(null);
  };
  currentSongCancel = cancel;
  return cancel;
}
