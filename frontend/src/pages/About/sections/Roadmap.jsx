import { useLocale } from '../../../locale.jsx';
import { useState } from 'react';
import { Languages, Building2, Sprout, Users, Globe2, Compass, CheckCircle2 } from 'lucide-react';
import content from '../../../data/roadmapContent.json';
import { useInView } from '../../../hooks/useInView.js';
import s from './Roadmap.module.css';

const paragraphs = lines => lines.map(line => <p key={line}>{line}</p>);

const icons = [Building2, Sprout, Users, Compass, Globe2];

function Milestones({ lines, lang }) {
  return (
    <div lang={lang}>
      <h5>{lines[0]}</h5>
      <ul>{lines.slice(1, lines.length === 7 ? -1 : undefined).map(line => <li key={line}>{line}</li>)}</ul>
      {lines.length === 7 && <p>{lines[6]}</p>}
    </div>
  );
}

export function Roadmap() {
  const { language: lang, setLanguage: setLang } = useLocale();
  const ref = useInView();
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
        <header ref={ref} className="stagger-reveal">
          <button type="button" lang={tamil ? 'en' : 'ta'} onClick={() => setLang(tamil ? 'en' : 'ta')}>
            <Languages size={18} aria-hidden="true" />{tamil ? 'English' : 'தமிழ்'}
          </button>
          <h2 id="roadmap-title">{c.title}</h2>
          {paragraphs(c.brand)}
          <h3>{c.intro[0]}</h3>
          {paragraphs(c.intro.slice(1))}
        </header>
        <h3>{c.timeline}</h3>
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
          <h4 aria-live="polite">{phase.title}</h4>
          <p>{phase.objective}</p>
          <div className={s.grid}>
            <Milestones lines={phase.initiatives} />
            <Milestones lines={phase.targets} />
            <Milestones lines={phase.indicators.length ? phase.indicators : content.en.phases[active].indicators} lang="en" />
          </div>
          {paragraphs(phase.note)}
        </article>
        <h3>{c.summary}</h3>
        <p className={s.notice}>{c.notice}</p>
        <div ref={tableRef} className={`${s.scroll} stagger-reveal`} tabIndex={0} role="region" aria-label={c.summary}>
          <table>
            <thead><tr>{c.table[0].map(label => <th scope="col" key={label}>{label}</th>)}</tr></thead>
            <tbody>{c.table.slice(1).map(([label, ...values]) => (
              <tr key={label}><th scope="row">{label}</th>{values.map((v, i) => <td key={i}>{v}</td>)}</tr>
            ))}</tbody>
          </table>
        </div>
        <h3>{c.priorities[0]}</h3>
        {paragraphs(c.priorities.slice(1))}
        <div ref={cardsRef} className={`${s.grid} stagger-reveal`}>
          {c.cards.map(line => {
            const [title, ...body] = line.split('\n');
            return <article key={title}><CheckCircle2 aria-hidden="true" /><h4>{title}</h4>{paragraphs(body)}</article>;
          })}
        </div>
        <h3>{c.progress[0]}</h3>
        <p>{c.progress[1]}</p>
        <ul ref={progressRef} className={`${s.progress} stagger-reveal`}>{c.progress.slice(2, -1).map(line => <li key={line}>{line}</li>)}</ul>
        <p>{c.progress.at(-1)}</p>
        <div ref={closingRef} className={`${s.closing} stagger-reveal`}>
          <h3>{c.commitment[0]}</h3>
          {paragraphs(c.commitment.slice(1))}
          <h3>{c.join[0]}</h3>
          {paragraphs(c.join.slice(1))}
        </div>
      </div>
    </section>
  );
}
