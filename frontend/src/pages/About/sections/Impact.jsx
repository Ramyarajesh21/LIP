import { Reveal } from '../../../components/common/Reveal.jsx';
import { PrimaryHeading } from '../../../components/common/SectionHeading.jsx';
import { useLocale, LocaleLink as Link } from '../../../locale.jsx';
import { Languages, Users, HandHeart, BookOpen, Sprout, Handshake, Globe2, ChevronDown, CheckCircle2 } from 'lucide-react';
import content from '../../../data/impactContent.json';
import { useInView } from '../../../hooks/useInView.js';
import s from './Impact.module.css';

const paragraphs = lines => lines.map(line => <p key={line}>{line}</p>);

const icons = [Users, HandHeart, BookOpen, Sprout, Handshake, Globe2];

export function Impact() {
  const { language: lang, setLanguage: setLang } = useLocale();
  const stepsRef = useInView();
  const areasRef = useInView();
  const dashboardRef = useInView();
  const reportsRef = useInView();
  const joinRef = useInView();
  const c = content[lang];
  const tamil = lang === 'ta';

  return (
    <section className={s.section} id="impact" lang={lang} aria-labelledby="impact-title">
      <div className={s.inner}>
        <header className="hero-entrance editorial-hero">
          <button type="button" lang={tamil ? 'en' : 'ta'} onClick={() => setLang(tamil ? 'en' : 'ta')}>
            <Languages size={18} aria-hidden="true" />{tamil ? 'English' : 'தமிழ்'}
          </button>
          <h1 id="impact-title">{c.hero[1]}</h1>
          <h2>{c.hero[2]}</h2>
          {paragraphs(c.hero.slice(3, -3))}
          <nav aria-label={c.hero[1]}>
            <a className="motion-cta" href="#impact-areas">{c.hero.at(-2)}</a>
            <a className="motion-cta" href="#impact-measurement">{c.hero.at(-1)}</a>
          </nav>
        </header>
        <PrimaryHeading>{c.meaning[0]}</PrimaryHeading>
        {paragraphs(c.meaning.slice(1, 4))}
        <Reveal as="ul" variant="body" className={s.list}>{c.meaning.slice(4, 12).map(line => <li key={line}>{line}</li>)}</Reveal>
        {paragraphs(c.meaning.slice(12))}
        <h2>{c.framework[0]}</h2>
        <p>{c.framework[1]}</p>
        <div ref={stepsRef} className={`${s.steps} stagger-reveal`}>
          {c.steps.map(([title, ...lines], i) => {
            const Icon = icons[i];
            return (
              <details key={title}>
                <summary><Icon aria-hidden="true" />{title}<ChevronDown aria-hidden="true" /></summary>
                {paragraphs(lines)}
              </details>
            );
          })}
        </div>
        <h2>{c.dimensions[0]}</h2>
        {paragraphs(c.dimensions.slice(1, 3))}
        <ul className={s.list}>{c.dimensions.slice(3, -1).map(line => <li key={line}>{line}</li>)}</ul>
        <p>{c.dimensions.at(-1)}</p>
        <h2 id="impact-areas">{c.areas}</h2>
        <div ref={areasRef} className={`${s.grid} stagger-reveal`}>
          {c.cards.map(([title, ...lines]) => (
            <article key={title}><CheckCircle2 aria-hidden="true" /><h3>{title}</h3>{paragraphs(lines)}</article>
          ))}
        </div>
        <h2 id="impact-measurement">{c.measurement[0]}</h2>
        <p>{c.measurement[1]}</p>
        <table>
          <thead><tr>{c.table[0].map(label => <th scope="col" key={label}>{label}</th>)}</tr></thead>
          <tbody>{c.table.slice(1).map(([label, text]) => (
            <tr key={label}><th scope="row">{label}</th><td>{text}</td></tr>
          ))}</tbody>
        </table>
        {paragraphs(c.notes.slice(0, 2))}
        <ul className={s.list}>{c.notes.slice(2, -1).map(line => <li key={line}>{line}</li>)}</ul>
        <p>{c.notes.at(-1)}</p>
        <div ref={dashboardRef} className={`${s.dashboard} stagger-reveal`}>
          <h2>{c.dashboard[0]}</h2>
          {paragraphs(c.dashboard.slice(1, 3))}
          <p className={s.status}>{c.displayInstructions[1]}</p>
          <h3>{c.dashboard[3]}</h3>
          <div className={s.grid}>
            {c.indicators.map(([title, ...items]) => (
              <article key={title}><h3>{title}</h3><ul>{items.map(item => <li key={item}>{item}</li>)}</ul></article>
            ))}
          </div>
          <details>
            <summary>{c.policy[0]}<ChevronDown aria-hidden="true" /></summary>
            {paragraphs(c.policy.slice(1))}
          </details>
        </div>
        <div ref={reportsRef} className="stagger-reveal">{c.reports.map(([title, ...lines]) => (
          <details key={title}>
            <summary><h2>{title}</h2><ChevronDown aria-hidden="true" /></summary>
            {paragraphs(lines)}
          </details>
        ))}</div>
        <div ref={joinRef} className={`${s.join} stagger-reveal`}>
          <h2>{c.join[1]}</h2>
          {paragraphs(c.join.slice(2, -5))}
          <nav aria-label={c.join[1]}>
            {c.join.slice(-4).map((label, i) => (
              <Link className="motion-cta" key={label} to={['/join-membership', '/programmes/volunteers', '/programmes', '/get-involved/partnerships'][i]}>{label}</Link>
            ))}
          </nav>
        </div>
      </div>
    </section>
  );
}
