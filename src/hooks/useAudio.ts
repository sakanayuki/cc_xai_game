import { useRef, useCallback, useEffect } from 'react';

let ctx: AudioContext | null = null;

function getCtx(): AudioContext {
  if (!ctx) ctx = new AudioContext();
  return ctx;
}

function playTone(
  frequency: number,
  duration: number,
  type: OscillatorType = 'square',
  gainVal = 0.15,
  delay = 0,
  detune = 0
): void {
  try {
    const ac = getCtx();
    const osc = ac.createOscillator();
    const gain = ac.createGain();
    osc.connect(gain);
    gain.connect(ac.destination);
    osc.type = type;
    osc.frequency.setValueAtTime(frequency, ac.currentTime + delay);
    osc.detune.setValueAtTime(detune, ac.currentTime + delay);
    gain.gain.setValueAtTime(gainVal, ac.currentTime + delay);
    gain.gain.exponentialRampToValueAtTime(0.001, ac.currentTime + delay + duration);
    osc.start(ac.currentTime + delay);
    osc.stop(ac.currentTime + delay + duration);
  } catch {
    // Audio not available
  }
}

export function playSE(type: 'correct' | 'incorrect' | 'item' | 'clear' | 'gameover' | 'move' | 'smoke'): void {
  switch (type) {
    case 'correct':
      // Rising arpeggio
      playTone(523, 0.1, 'square', 0.12, 0);
      playTone(659, 0.1, 'square', 0.12, 0.1);
      playTone(784, 0.18, 'square', 0.12, 0.2);
      break;
    case 'incorrect':
      // Low buzz
      playTone(196, 0.15, 'sawtooth', 0.15, 0);
      playTone(147, 0.2, 'sawtooth', 0.15, 0.15);
      break;
    case 'item':
      // Sparkle
      playTone(880, 0.08, 'square', 0.1, 0);
      playTone(1047, 0.08, 'square', 0.1, 0.08);
      playTone(1319, 0.08, 'square', 0.1, 0.16);
      playTone(1568, 0.12, 'square', 0.1, 0.24);
      break;
    case 'clear':
      // Fanfare
      playTone(523, 0.12, 'square', 0.12, 0);
      playTone(659, 0.12, 'square', 0.12, 0.12);
      playTone(784, 0.12, 'square', 0.12, 0.24);
      playTone(1047, 0.3, 'square', 0.15, 0.36);
      break;
    case 'gameover':
      // Descending doom
      playTone(392, 0.2, 'sawtooth', 0.12, 0);
      playTone(330, 0.2, 'sawtooth', 0.12, 0.2);
      playTone(262, 0.3, 'sawtooth', 0.12, 0.4);
      break;
    case 'move':
      playTone(440, 0.06, 'square', 0.08, 0);
      break;
    case 'smoke':
      // Whoosh
      playTone(600, 0.05, 'sawtooth', 0.1, 0);
      playTone(300, 0.1, 'sawtooth', 0.1, 0.05);
      playTone(150, 0.1, 'sawtooth', 0.08, 0.15);
      break;
  }
}

// Simple looping BGM
const BGM_NOTES = [523, 494, 523, 659, 784, 659, 523, 440];
const BGM_DURATIONS = [0.2, 0.2, 0.2, 0.2, 0.3, 0.2, 0.2, 0.3];

export function useBGM(playing: boolean): void {
  const intervalRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const noteIdxRef = useRef(0);

  const playNext = useCallback(() => {
    if (!playing) return;
    const idx = noteIdxRef.current % BGM_NOTES.length;
    playTone(BGM_NOTES[idx], BGM_DURATIONS[idx] * 0.9, 'square', 0.07, 0);
    noteIdxRef.current = (idx + 1) % BGM_NOTES.length;
    const dur = BGM_DURATIONS[idx] * 1000;
    intervalRef.current = setTimeout(playNext, dur);
  }, [playing]);

  useEffect(() => {
    if (playing) {
      intervalRef.current = setTimeout(playNext, 100);
    } else {
      if (intervalRef.current) clearTimeout(intervalRef.current);
    }
    return () => {
      if (intervalRef.current) clearTimeout(intervalRef.current);
    };
  }, [playing, playNext]);
}
