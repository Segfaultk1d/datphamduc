'use client';

import { useRef, useState, type CSSProperties, type KeyboardEvent } from 'react';
import type { NowProject } from '@/data/profile';
import { asset } from '@/lib/asset';
import { blip } from '@/lib/fx';
import { useContent } from '@/lib/lang';
import { ProjectScreen } from './ProjectScreen';
import { Tag } from './Tag';

const color = (c: string, dx = 40) => ({ '--c': c, '--dx': `${dx}px` }) as CSSProperties;

export function ProjectSlots({ projects }: { projects: NowProject[] }) {
  const [{ current, dx, moved }, setState] = useState({ current: 0, dx: 40, moved: false });
  const { ui } = useContent();
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);

  const go = (i: number) => {
    if (i === current) return;
    setState({ current: i, dx: i > current ? 40 : -40, moved: true });
    blip(700 + i * 120, 0.08);
  };
  const onKeyDown = (e: KeyboardEvent) => {
    const step = { ArrowRight: 1, ArrowLeft: -1 }[e.key];
    if (!step) return;
    e.preventDefault();
    const next = (current + step + projects.length) % projects.length;
    go(next);
    tabs.current[next]?.focus();
  };

  if (!projects.length) return null;
  return (
    <div className="slots" style={color(projects[current].color)}>
      <div className="slot-tabs" role="tablist" aria-label={ui.currentProjects} onKeyDown={onKeyDown}>
        {projects.map((p, i) => (
          <button
            key={i}
            ref={el => { tabs.current[i] = el; }}
            id={`slot-tab-${i}`}
            role="tab"
            aria-selected={i === current}
            aria-controls={`slot-${i}`}
            tabIndex={i === current ? 0 : -1}
            style={color(p.color)}
            onClick={() => go(i)}
          >
            <i>SLOT {String(i + 1).padStart(2, '0')}</i><b>{p.title}</b><span>{p.sub}</span>
          </button>
        ))}
      </div>
      <div className={`stack ${moved ? 'go' : ''}`}>
        {projects.map((p, i) => (
          <div
            key={i}
            id={`slot-${i}`}
            role="tabpanel"
            aria-labelledby={`slot-tab-${i}`}
            className={`slot ${i === current ? 'on' : ''}`}
            style={color(p.color, dx)}
          >
            <div className="slide">
              <h3>{p.title}<Tag on={p.sample} /></h3>
              {p.badge && <span className="live">{p.badge}</span>}
              <p>{p.text}</p>
              <ul className="scope">{p.tags.map(t => <li key={t}>{t}</li>)}</ul>
              {p.link && <a className="more" href={p.link} target="_blank" rel="noopener">{ui.viewProject}</a>}
            </div>
            <div className="slide">
              <div className="devices">
                <ProjectScreen project={p} />
                {p.mobileImage && <img className="phone" src={asset(p.mobileImage)} alt={`${p.title} ${ui.onPhone}`} loading="lazy" />}
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
