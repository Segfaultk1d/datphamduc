'use client';

import { useCallback, useEffect, useRef, useState } from 'react';
import type { Profile } from '@/data/profile';
import { useFx } from '@/lib/fx';
import { Decode } from './Decode';
import { Hud } from './Hud';

export function Hero({ name, role, tagline }: Pick<Profile, 'name' | 'role' | 'tagline'>) {
  const motion = useFx('motion');
  const [glitch, setGlitch] = useState(false);
  const timer = useRef<ReturnType<typeof setTimeout>>(undefined);

  const kick = useCallback(() => {
    clearTimeout(timer.current);
    setGlitch(true);
    timer.current = setTimeout(() => setGlitch(false), 650);
  }, []);

  useEffect(() => {
    if (!motion) return;
    const iv = setInterval(() => { if (!document.hidden && scrollY < innerHeight) kick(); }, 6000);
    return () => { clearInterval(iv); clearTimeout(timer.current); setGlitch(false); };
  }, [motion, kick]);

  return (
    <section className="hero" id="top">
      <Hud />
      <div className={`emblem ${glitch ? 'glitch' : ''}`} aria-hidden="true" onPointerEnter={() => motion && kick()}>
        <svg className="e-red" viewBox="0 0 400 400"><use href="#emblem" /></svg>
        <svg className="e-main" viewBox="0 0 400 400">
          <g className="trace">
            <path d="M56 146H22L4 128M344 146H378L396 128M56 190H-8M344 190H408M128 295 96 327H50M272 295 304 327H350" />
            {[[0, 124], [400, 124], [-15, 190], [415, 190], [43, 327], [357, 327]].map(([x, y]) => <circle key={`${x},${y}`} cx={x} cy={y} r="6" />)}
          </g>
          <use href="#emblem" />
        </svg>
        <svg className="e-slice" viewBox="0 0 400 400"><use href="#emblem" /></svg>
      </div>
      <h1 aria-label={`${name.first} ${name.last}`}>
        <Decode className="o" text={name.first} glitch={glitch} /> <Decode className="s" text={name.last} glitch={glitch} />
      </h1>
      <p className="role">{role}</p>
      <p className="tagline">{tagline}</p>
      <div className="cta">
        <a className="btn solid" href="#projects">Xem dự án</a>
        <a className="btn" href="#contact">Liên hệ</a>
      </div>
      <p className="hint">Bấm vào nền để tạo sóng xung kích.</p>
    </section>
  );
}
