/* Trạng thái hiệu ứng dùng chung: chuyển động, âm thanh, FPS. */
import { useSyncExternalStore } from 'react';

/* ready: màn nhiễu tivi đã tan, hiệu ứng chữ có thể bắt đầu */
type Fx = { motion: boolean; sound: boolean; fps: number | null; ready: boolean };

const initial: Fx = { motion: true, sound: false, fps: null, ready: false };
let state = initial;
const listeners = new Set<() => void>();

function set(patch: Partial<Fx>) {
  state = { ...state, ...patch };
  listeners.forEach(l => l());
}

const subscribe = (l: () => void) => {
  listeners.add(l);
  return () => { listeners.delete(l); };
};

export const useFx = <K extends keyof Fx>(key: K): Fx[K] =>
  useSyncExternalStore(subscribe, () => state[key], () => initial[key]);

export const setReady = () => { if (!state.ready) set({ ready: true }); };
export const setFps = (fps: number | null) => set({ fps });

export function loadMotion() {
  let saved: string | null = null;
  try { saved = localStorage.getItem('motion'); } catch { /* bộ nhớ bị chặn */ }
  set({ motion: saved ? saved === 'on' : !matchMedia('(prefers-reduced-motion:reduce)').matches });
}

export function toggleMotion() {
  set({ motion: !state.motion });
  try { localStorage.setItem('motion', state.motion ? 'on' : 'off'); } catch { /* bộ nhớ bị chặn */ }
  blip();
}

let audio: AudioContext | null = null;

export function blip(freq = 660, dur = 0.05) {
  if (!state.sound || !audio) return;
  const o = audio.createOscillator(), g = audio.createGain(), t = audio.currentTime;
  o.type = 'square';
  o.frequency.value = freq;
  g.gain.setValueAtTime(0.035, t);
  g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
  o.connect(g).connect(audio.destination);
  o.start(t);
  o.stop(t + dur);
}

export function toggleSound() {
  set({ sound: !state.sound });
  if (!state.sound) return;
  audio ??= new AudioContext();
  void audio.resume();
  blip(880, 0.1);
}
