// 8-bit sound effect generator using Web Audio API

let audioContext: AudioContext | null = null;

function getAudioContext(): AudioContext {
  if (!audioContext && typeof window !== 'undefined') {
    audioContext = new (window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext)();
  }
  return audioContext!;
}

function playTone(
  frequency: number,
  duration: number,
  type: OscillatorType = 'square',
  volume: number = 0.3
): void {
  try {
    const ctx = getAudioContext();
    if (!ctx) return;

    const oscillator = ctx.createOscillator();
    const gainNode = ctx.createGain();

    oscillator.type = type;
    oscillator.frequency.setValueAtTime(frequency, ctx.currentTime);

    gainNode.gain.setValueAtTime(volume, ctx.currentTime);
    gainNode.gain.exponentialRampToValueAtTime(0.01, ctx.currentTime + duration);

    oscillator.connect(gainNode);
    gainNode.connect(ctx.destination);

    oscillator.start(ctx.currentTime);
    oscillator.stop(ctx.currentTime + duration);
  } catch (e) {
    console.warn('Audio playback failed:', e);
  }
}

export function playInsertCoin(): void {
  playTone(523, 0.1); // C5
  setTimeout(() => playTone(659, 0.1), 100); // E5
  setTimeout(() => playTone(784, 0.2), 200); // G5
}

export function playStart(): void {
  const notes = [262, 330, 392, 523];
  notes.forEach((freq, i) => {
    setTimeout(() => playTone(freq, 0.15), i * 100);
  });
}

export function playScore(): void {
  playTone(880, 0.05);
  setTimeout(() => playTone(1047, 0.1), 50);
}

export function playCheckpoint(): void {
  playTone(523, 0.1);
  setTimeout(() => playTone(659, 0.1), 100);
  setTimeout(() => playTone(784, 0.1), 200);
  setTimeout(() => playTone(1047, 0.2), 300);
}

export function playComplete(): void {
  const melody = [523, 659, 784, 1047, 784, 1047, 1319];
  melody.forEach((freq, i) => {
    setTimeout(() => playTone(freq, 0.15), i * 120);
  });
}

export function playGameOver(): void {
  playTone(392, 0.3, 'square', 0.4);
  setTimeout(() => playTone(330, 0.3, 'square', 0.4), 300);
  setTimeout(() => playTone(262, 0.5, 'square', 0.4), 600);
}

export function playError(): void {
  playTone(200, 0.2, 'sawtooth', 0.3);
}

export function playTick(): void {
  playTone(1000, 0.02, 'square', 0.1);
}

export function playWarning(): void {
  playTone(440, 0.1);
  setTimeout(() => playTone(440, 0.1), 200);
}

export function playButtonPress(): void {
  playTone(660, 0.05, 'square', 0.2);
}

export function playButtonHover(): void {
  playTone(440, 0.02, 'square', 0.1);
}
