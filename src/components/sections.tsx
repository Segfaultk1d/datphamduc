import type { CSSProperties, ReactNode } from 'react';
import { profile } from '@/data/profile';
import { SECTIONS, type SectionId } from '@/data/sections';
import { asset } from '@/lib/asset';
import { Hood, PixelIcon } from './art';
import { CareerStages } from './CareerStages';
import { CopyEmail } from './CopyEmail';
import { Decode } from './Decode';
import { Portrait } from './Portrait';
import { ProjectScreen } from './ProjectScreen';
import { ProjectSlots } from './ProjectSlots';
import { Tag } from './Tag';

function Section({ id, children }: { id: SectionId; children: ReactNode }) {
  const i = SECTIONS.findIndex(s => s.id === id);
  return (
    <section id={id} className={SECTIONS[i].color}>
      <h2><i>0{i + 1}</i><Decode text={SECTIONS[i].title} /></h2>
      {children}
    </section>
  );
}

/* **chữ** trong profile.ts thành chữ đậm */
const rich = (s: string) => s.split('**').map((part, i) => (i % 2 ? <b key={i}>{part}</b> : part));

export function About() {
  return (
    <Section id="about">
      <div className="about">
        <Portrait>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          {profile.avatar ? <img src={asset(profile.avatar)} alt={`Ảnh của ${profile.name.last}`} /> : <Hood />}
        </Portrait>
        <div>
          <div className="prose">{profile.about.map(t => <p key={t}>{rich(t)}</p>)}</div>
          <dl className="facts">
            {profile.facts.map(f => <div key={f.label}><dt>{f.label}</dt><dd>{f.value}<Tag on={f.sample} /></dd></div>)}
          </dl>
        </div>
      </div>
    </Section>
  );
}

export function NowProjects() {
  return <Section id="projects"><ProjectSlots projects={profile.nowProjects} /></Section>;
}

export function DoneProjects() {
  return (
    <Section id="done">
      <div className="levels">
        {profile.doneProjects.map((p, i) => {
          const body = (
            <>
              <div className="shot">
                <ProjectScreen project={p} />
                <svg className="run" aria-hidden="true"><rect width="100%" height="100%" pathLength="100" /></svg>
              </div>
              <h3><i>LV{String(i + 1).padStart(2, '0')}</i>{p.title}<Tag on={p.sample} /></h3>
              <p>{p.sub}</p>
            </>
          );
          const style = { '--c': p.color } as CSSProperties;
          return p.link
            ? <a className="level" style={style} key={i} href={p.link} target="_blank" rel="noopener">{body}</a>
            : <article className="level" style={style} key={i}>{body}</article>;
        })}
      </div>
    </Section>
  );
}

/* Kinh nghiệm bên trái, High score và Học vấn bên phải */
export function Career() {
  const [top, ...rest] = profile.scores;
  return (
    <div className="duo">
      <Section id="work"><CareerStages jobs={profile.work} /></Section>
      <div className="side">
        <Section id="scores">
          {top && (
            <div className="best">
              <svg viewBox="0 0 12 12" shapeRendering="crispEdges" aria-hidden="true"><path d="M3 1h6v1h2v3h-1v1H9v1H7v2h2v2H3V9h2V7H3V6H2V5H1V2h2zM2 3v2h1V3zM9 3v2h1V3z" fillRule="evenodd" /></svg>
              <div>
                <h3>{top.link ? <a href={top.link} target="_blank" rel="noopener">{top.title}</a> : top.title}<Tag on={top.sample} /></h3>
                <p>{top.text}</p>
                {top.badges && <ul>{top.badges.map(b => <li key={b}>{b}</li>)}</ul>}
              </div>
              <b>{top.result}</b>
            </div>
          )}
          <ol className="rows">
            {rest.map((s, i) => (
              <li key={i}>
                <i>{i + 1}UP</i>
                <div>
                  <h3>{s.link ? <a href={s.link} target="_blank" rel="noopener">{s.title}</a> : s.title}<Tag on={s.sample} /></h3>
                  <p>{s.text}</p>
                </div>
                <b>{s.result}</b>
              </li>
            ))}
          </ol>
        </Section>
        <Section id="education">
          <ol className="rows">
            {profile.education.map((e, i) => (
              <li key={i}>
                <i>{e.time.match(/\d{4}/g)?.at(-1) ?? e.time}</i>
                <div>
                  <h3>{e.title}<Tag on={e.sample} /></h3>
                  <p className="at">{e.place}</p>
                  <p><time>{e.time}</time></p>
                  <p>{e.text}</p>
                </div>
              </li>
            ))}
          </ol>
        </Section>
      </div>
    </div>
  );
}

export function Skills() {
  return (
    <Section id="skills">
      <div className="skills">
        {profile.skills.map(g => (
          <div key={g.group}>
            <h3>{g.group}<Tag on={g.sample} /></h3>
            <ul>{g.items.map(s => <li key={s}><span>{s}</span></li>)}</ul>
          </div>
        ))}
      </div>
    </Section>
  );
}

export function Interests() {
  return (
    <Section id="interests">
      <ul className="interests">
        {profile.interests.map(i => (
          <li key={i.title}><PixelIcon name={i.icon} /><h3>{i.title}<Tag on={i.sample} /></h3><p>{i.text}</p></li>
        ))}
      </ul>
    </Section>
  );
}

export function Contact() {
  const { email, links } = profile.contact;
  return (
    <Section id="contact">
      <p>Có dự án, câu hỏi hay chỉ muốn chào một tiếng, cứ viết cho mình.</p>
      <a className="mail" href={`mailto:${email}`}>{email}</a>
      <CopyEmail email={email}>
        {links.map(l => <a key={l.url} className="btn" href={l.url} target="_blank" rel="noopener">{l.label}</a>)}
      </CopyEmail>
    </Section>
  );
}
