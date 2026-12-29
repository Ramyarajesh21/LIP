import { Reveal } from '../../../components/common/Reveal.jsx';
import { PrimaryHeading } from '../../../components/common/SectionHeading.jsx';
import { useLocale } from '../../../locale.jsx';
import { Languages, ShieldCheck, Users, ChevronDown } from 'lucide-react';
import content from '../../../data/governanceContent.json';
import { useInView } from '../../../hooks/useInView.js';
import s from './Governance.module.css';

const paragraphs = lines => lines.map(line => <p key={line}>{line}</p>);

export function Governance() {
  const { language: lang, setLanguage: setLang } = useLocale();
  const commitmentRef = useInView();
  const structureRef = useInView();
  const policiesRef = useInView();
  const faqRef = useInView();
  const promiseRef = useInView();
  const c = content[lang];
  const tamil = lang === 'ta';

  return (
    <section className={s.section} id="transparency-governance" lang={lang} aria-labelledby="transparency-governance-title">
      <div className={s.inner}>
        <header className="hero-entrance editorial-hero">
          <button type="button" lang={tamil ? 'en' : 'ta'} onClick={() => setLang(tamil ? 'en' : 'ta')}>
            <Languages size={18} aria-hidden="true" />{tamil ? 'English' : 'தமிழ்'}
          </button>
          <h1 id="transparency-governance-title">{c.title}</h1>
          <h2>{c.hero[1]}</h2>
          {paragraphs(c.hero.slice(2))}
        </header>
        <article ref={commitmentRef} className={`${s.commitment} stagger-reveal`}>
          <ShieldCheck aria-hidden="true" />
          <h2>{c.commitment[0]}</h2>
          {paragraphs(c.commitment.slice(1, 3))}
          <ul>{c.commitment.slice(3, -1).map(line => <li key={line}>{line}</li>)}</ul>
          <p>{c.commitment.at(-1)}</p>
        </article>
        <PrimaryHeading>{c.principles[0]}</PrimaryHeading>
        <p>{c.principles[1]}</p>
        <div ref={structureRef} className={`${s.grid} stagger-reveal`}>
          {c.principles.slice(2).map(line => {
            const split = line.indexOf(':') + 1;
            return <article key={line}><ShieldCheck aria-hidden="true" /><p><strong>{line.slice(0, split)}</strong>{line.slice(split)}</p></article>;
          })}
        </div>
        <h2>{c.structure[0]}</h2>
        {paragraphs(c.structure.slice(1, 3))}
        <Reveal variant="group" className={s.grid}>
          {c.structure.slice(3, 13).map((title, i) => i % 2 === 0 && (
            <article key={title}><Users aria-hidden="true" /><h3>{title}</h3><p>{c.structure[i + 4]}</p></article>
          ))}
        </Reveal>
        <aside>{paragraphs(c.structure.slice(13))}</aside>
        <div ref={policiesRef} className="stagger-reveal">{c.policies.map(([title, ...lines]) => (
          <details key={title}>
            <summary><h2>{title}</h2><ChevronDown aria-hidden="true" /></summary>
            <div>{paragraphs(lines)}</div>
          </details>
        ))}</div>
        <h2>{c.faq[0]}</h2>
        <div ref={faqRef} className="stagger-reveal">{c.faq.slice(1).map(item => {
          const [question, ...answer] = item.split('\n');
          return (
            <details key={question} name="governance-faq">
              <summary>{question}<ChevronDown aria-hidden="true" /></summary>
              <div>{paragraphs(answer)}</div>
            </details>
          );
        })}</div>
        <div ref={promiseRef} className={`${s.promise} stagger-reveal`}>
          <h2>{c.promise[0]}</h2>
          {paragraphs(c.promise.slice(1))}
        </div>
      </div>
    </section>
  );
}
