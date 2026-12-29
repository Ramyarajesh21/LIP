import { PrimaryHeading } from '../../../components/common/SectionHeading.jsx';
import { useLocale } from '../../../locale.jsx';
import { useState } from 'react';
import { Languages, Building2, Sprout, Users, Globe2, Compass, CheckCircle2 } from 'lucide-react';
import content from '../../../data/roadmapContent.json';
import { useInView } from '../../../hooks/useInView.js';
import s from './Roadmap.module.css';

const paragraphs = lines => lines.map(line => <p key={line}>{line}</p>);

const icons = [Building2, Sprout, Users, Compass, Globe2];

function Milestones({ lines, lang, columns = false }) {
  const items = lines.slice(1, lines.length === 7 ? -1 : undefined);
  const split = Math.ceil(items.length / 2);
  return (
    <div lang={lang}>
      <h4>{lines[0]}</h4>
      {columns ? <div className={s.initiativeColumns}>
        {[items.slice(0, split), items.slice(split)].map((group, i) => <ul key={i}>{group.map(line => <li key={line}>{line}</li>)}</ul>)}
      </div> : <ul>{items.map(line => <li key={line}>{line}</li>)}</ul>}
      {lines.length === 7 && <p>{lines[6]}</p>}
    </div>
  );
}

export function Roadmap() {
  const { language: lang, setLanguage: setLang } = useLocale();
  const timelineRef = useInView();
  const phaseRef = useInView();
  const tableRef = useInView();
  const cardsRef = useInView();
  const progressRef = useInView();
  const closingRef = useInView();
  const c = content[lang];
  const tamil = lang === 'ta';
  const [active, setActive] = useState(0);
  const phase = c.phases[active];
  return (
    <section className={s.section} id="roadmap" lang={lang} aria-labelledby="roadmap-title">
      <div className={s.inner}>
        <header className="hero-entrance editorial-hero">
          <button type="button" lang={tamil ? 'en' : 'ta'} onClick={() => setLang(tamil ? 'en' : 'ta')}>
            <Languages size={18} aria-hidden="true" />{tamil ? 'English' : 'தமிழ்'}
          </button>
          <h1 id="roadmap-title">{c.title}</h1>
          {paragraphs(c.brand)}
          <h2>{c.intro[0]}</h2>
          {paragraphs(c.intro.slice(1))}
        </header>
        <PrimaryHeading>{c.timeline}</PrimaryHeading>
        <div ref={timelineRef} className={`${s.timeline} stagger-reveal`}>
          {c.phases.map((item, i) => {
            const Icon = icons[i];
            return (
              <button key={i} type="button" aria-pressed={active === i}
                aria-controls="roadmap-phase" onClick={() => setActive(i)}>
                <Icon aria-hidden="true" />{item.year}
              </button>
            );
          })}
        </div>
        <article ref={phaseRef} id="roadmap-phase" className={`${s.phase} stagger-reveal`}>
          <h3 aria-live="polite">{phase.title}</h3>
          <p>{phase.objective}</p>
          <div className={s.phaseGrid}>
            <div className={s.initiativesCard}><Milestones lines={phase.initiatives} columns /></div>
            <div className={s.phaseInfoCard}><Milestones lines={phase.targets} /></div>
            <div className={s.phaseInfoCard}><Milestones lines={phase.indicators.length ? phase.indicators : content.en.phases[active].indicators} lang="en" /></div>
          </div>
          {paragraphs(phase.note)}
        </article>
        <h2>{c.summary}</h2>
        <p className={s.notice}>{c.notice}</p>
        <div ref={tableRef} className={`${s.scroll} stagger-reveal`} tabIndex={0} role="region" aria-label={c.summary}>
          <table>
            <thead><tr>{c.table[0].map(label => <th scope="col" key={label}>{label}</th>)}</tr></thead>
            <tbody>{c.table.slice(1).map(([label, ...values]) => (
              <tr key={label}><th scope="row">{label}</th>{values.map((v, i) => <td key={i}>{v}</td>)}</tr>
            ))}</tbody>
          </table>
        </div>
        <h2>{c.priorities[0]}</h2>
        {paragraphs(c.priorities.slice(1))}
        <div ref={cardsRef} className={`${s.grid} stagger-reveal`}>
          {c.cards.map(line => {
            const [title, ...body] = line.split('\n');
            return <article key={title}><CheckCircle2 aria-hidden="true" /><h3>{title}</h3>{paragraphs(body)}</article>;
          })}
        </div>
        <h2>{c.progress[0]}</h2>
        <p>{c.progress[1]}</p>
        <ul ref={progressRef} className={`${s.progress} stagger-reveal`}>{c.progress.slice(2, -1).map(line => <li key={line}>{line}</li>)}</ul>
        <p>{c.progress.at(-1)}</p>
        <div ref={closingRef} className={`${s.closing} stagger-reveal`}>
          <h2>{c.commitment[0]}</h2>
          {paragraphs(c.commitment.slice(1))}
          <h2>{c.join[0]}</h2>
          {paragraphs(c.join.slice(1))}
        </div>
      </div>
    </section>
  );
}
