'use client';

import { useEffect } from 'react';
import { blip } from '@/lib/fx';
import { loadLang, setLang, useLang } from '@/lib/lang';

export function LangSwitch() {
  const lang = useLang();
  useEffect(loadLang, []);
  return (
    <button
      className="lang"
      aria-label={lang === 'vi' ? 'VI EN, chuyển sang tiếng Anh' : 'VI EN, switch to Vietnamese'}
      onClick={() => { setLang(lang === 'vi' ? 'en' : 'vi'); blip(990, 0.08); }}
    >
      <span className={lang === 'vi' ? 'on' : ''}>VI</span>
      <span className={lang === 'en' ? 'on' : ''}>EN</span>
    </button>
  );
}
