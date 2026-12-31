/* Ngôn ngữ đang chọn, lưu lại cho lần xem sau. */
import { useSyncExternalStore } from 'react';
import { profile } from '@/data/profile';
import { SECTIONS } from '@/data/sections';
import { ui } from '@/data/ui';
import { localize, type Lang } from './localize';

const DEFAULT: Lang = 'vi';
const content = {
  vi: { profile: localize(profile, 'vi'), sections: localize(SECTIONS, 'vi'), ui: localize(ui, 'vi') },
  en: { profile: localize(profile, 'en'), sections: localize(SECTIONS, 'en'), ui: localize(ui, 'en') },
};

let lang: Lang = DEFAULT;
const listeners = new Set<() => void>();
const subscribe = (l: () => void) => {
  listeners.add(l);
  return () => { listeners.delete(l); };
};

function apply(next: Lang) {
  lang = next;
  document.documentElement.lang = next;
  listeners.forEach(l => l());
}

export function setLang(next: Lang) {
  try { localStorage.setItem('lang', next); } catch { /* bộ nhớ bị chặn */ }
  apply(next);
}

export function loadLang() {
  try { if (localStorage.getItem('lang') === 'en') apply('en'); } catch { /* bộ nhớ bị chặn */ }
}

export const useLang = () => useSyncExternalStore<Lang>(subscribe, () => lang, () => DEFAULT);

/* Toàn bộ nội dung theo ngôn ngữ đang chọn. */
export const useContent = () => content[useLang()];
