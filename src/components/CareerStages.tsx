'use client';

import { useState, type CSSProperties, type KeyboardEvent } from 'react';
import type { Entry } from '@/data/profile';
import { blip } from '@/lib/fx';
import { useContent } from '@/lib/lang';
import { Tag } from './Tag';

const PALETTE = ['#20C20E', '#FFC23D', '#3DE8FF', '#FF3D5A'];
const ROW = 76; // khớp grid-auto-rows của .rail

export function CareerStages({ jobs }: { jobs: Entry[] }) {
  const [{ current, dx, moved }, setState] = useState({ current: 0, dx: 40, moved: false });
  const { ui } = useContent();
  const style = (i: number) => ({ '--c': jobs[i].color ?? PALETTE[i % PALETTE.length], '--dx': `${dx}px` }) as CSSProperties;

  const go = (i: number) => {
    if (i === current || i < 0 || i >= jobs.length) return;
    setState({ current: i, dx: i > current ? 40 : -40, moved: true });
    blip(500 + i * 120, 0.08);
  };
  const onKeyDown = (e: KeyboardEvent) => {
    const step = { ArrowRight: 1, ArrowDown: 1, ArrowLeft: -1, ArrowUp: -1 }[e.key];
    if (!step) return;
    e.preventDefault();
    go(current + step);
  };

  if (!jobs.length) return null;
  return (
    <div className="career" style={style(current)} onKeyDown={onKeyDown}>
      <div className="bar">
        <button aria-label={ui.newerJob} disabled={current === 0} onClick={() => go(current - 1)}>
          <svg viewBox="0 0 10 10" aria-hidden="true"><path d="M9 0v10L1 5z" /></svg>
        </button>
        <button aria-label={ui.olderJob} disabled={current === jobs.length - 1} onClick={() => go(current + 1)}>
          <svg viewBox="0 0 10 10" aria-hidden="true"><path d="M1 0v10l8-5z" /></svg>
        </button>
        <span>{current + 1} / {jobs.length}</span>
      </div>
      <div className="rail">
        {jobs.map((j, i) => (
          <button key={i} style={style(i)} aria-current={i === current ? 'step' : undefined} aria-label={`${j.title}, ${j.place}`} onClick={() => go(i)}>
            <i />{j.time.match(/\d{4}/)?.[0] ?? j.time}
          </button>
        ))}
        <svg className="ship" viewBox="0 0 24 24" aria-hidden="true" style={{ transform: `translateY(${(current - (jobs.length - 1) / 2) * ROW}px)` }}>
          <path d="M3 4 21 12 3 20 7 12Z" />
        </svg>
      </div>
      <div className={`stack ${moved ? 'go' : ''}`} aria-live="polite">
        {jobs.map((j, i) => {
          const [from, to] = j.time.split(/\s+[-–]\s+/);
          return (
            <article key={i} className={`stage ${i === current ? 'on' : ''}`} style={style(i)}>
              <div className="slide">
                <p className="yr">{from}{to && <> <span>- {to}</span></>}</p>
                <p className="role">{j.title}</p>
                <h3>{j.place}<Tag on={j.sample} /></h3>
                <p className="txt">{j.text}</p>
                {j.tags && <ul className="chips">{j.tags.map(t => <li key={t}>{t}</li>)}</ul>}
              </div>
            </article>
          );
        })}
      </div>
    </div>
  );
}
