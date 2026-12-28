import { useLocale, LocaleAnchor } from '../../locale.jsx';
import { useEffect, useLayoutEffect } from 'react';
import { Activity, ArrowRight, Brain, Check, Compass, Globe2, HandHeart, Heart, Home, Leaf, Sprout, Users } from 'lucide-react';
import { useLocation } from 'react-router-dom';
import { SiteHeader } from '../../components/layout/SiteHeader.jsx';
import { SiteFooter } from '../../components/layout/SiteFooter.jsx';
import { useInView } from '../../hooks/useInView.js';
import source from './teachers.json';
import s from './TeachersPage.module.css';

const base = '/assets/images/Program/Teachers&educators/';
const photos = { 2: ['educator welbeing.jpg', 'Educator studying in a library'], 3: ['human&development.jpg', 'Teacher supporting a student in a classroom'], 4: ['Teacher development program.jpg', 'Educators taking part in a development programme'], 7: ['Teaching resouurces.jpg', 'LIVE IN PEACE educator resources'], 8: ['positive classroom culture.jpg', 'Teacher and students learning together'], 11: ['educator community &knowledge sharing.jpg', 'Educators sharing knowledge'], 13: ['educational partnership.webp', 'Educational partners in conversation'] };
const listRanges = { 2: [2, 11], 3: [2, 8], 4: [2, 14], 5: [1, 11], 7: [2, 13], 8: [2, 12], 9: [2, 9], 11: [2, 10], 12: [2, 9], 13: [1, 8], 14: [1, 10] };
const dimensionIcons = [Activity, Brain, Heart, Users, Home, Sprout, Compass, HandHeart, Leaf, Globe2];

function Copy({ lines, listStart = -1, listEnd = -1, icons = [] }) {
  const chunks = [];
  lines.forEach((line, i) => {
    if (i >= listStart && i < listEnd) {
      if (!chunks.length || chunks.at(-1).type !== 'list') chunks.push({ type: 'list', items: [] });
      chunks.at(-1).items.push(line);
    } else chunks.push({ type: 'paragraph', text: line });
  });
  return chunks.map((chunk, i) => chunk.type === 'list'
    ? <ul key={i}>{chunk.items.map((item, j) => { const Icon = icons[j] || Check; return <li key={`${j}-${item}`}><Icon aria-hidden="true" />{item}</li>; })}</ul>
    : <p key={i}>{chunk.text}</p>);
}

function Section({ item, index }) {
  const ref = useInView();
  const photo = photos[item.number];
  const [start, end] = listRanges[item.number] || [-1, -1];
  const isModel = item.number === 6;
  const isClosing = item.number === 15;
  const titleId = `teacher-section-${item.number}`;
  const heading = item.title.replace(/^\d+\.\s*/, '');
  const beforeModel = 1;
  const sectionStyle = {
    2: s.vision,
    3: s.facilitator,
    5: s.dimensions,
    8: s.classroom,
    9: s.safeguarding,
    10: s.pathwaysSection,
    14: s.commitment,
  }[item.number] || '';
  const pathways = item.number === 10;
  return (
    <section id={isClosing ? 'educator-community' : undefined} className={`${s.section} ${index % 2 ? s.tinted : ''} ${sectionStyle} ${isClosing ? s.closing : ''}`} aria-labelledby={titleId}>
      <div ref={ref} className={`${s.container} stagger-reveal`}>
        <h2 id={titleId}>{heading}</h2><span className={s.rule} aria-hidden="true" />
        <div className={`${s.body} ${photo ? s.withPhoto : ''} ${index % 2 ? s.reverse : ''}`}>
          {photo && <img className={s.photo} src={base + photo[0]} alt={photo[1]} loading="lazy" decoding="async" />}
          <div className={s.copy}>
            {isModel && item.lines.slice(0, beforeModel).map((line, i) => <p key={i}>{line}</p>)}
            {isModel && <ol className={s.model}>{Array.from({ length: 5 }, (_, i) => <li key={i}><span>{item.lines[beforeModel + i * 2]}</span><p>{item.lines[beforeModel + i * 2 + 1]}</p></li>)}</ol>}
            {pathways ? <>
              <Copy lines={item.lines.slice(0, 2)} />
              <div className={s.pathways}>
                {[0, 1, 2].map(level => <article key={level}><span className={s.pathwayNumber}>{`0${level + 1}`}</span><div><h3>{item.lines[2 + level * 2]}</h3><p>{item.lines[3 + level * 2]}</p></div></article>)}
              </div>
              <Copy lines={item.lines.slice(8)} />
            </> : <Copy lines={isClosing ? item.lines.slice(0, -2) : isModel ? item.lines.slice(11) : item.lines} listStart={isModel ? -1 : start} listEnd={isModel ? -1 : end} icons={item.number === 5 ? dimensionIcons : []} />}
          </div>
        </div>
      </div>
    </section>
  );
}

export function TeachersPage() {
  const { language } = useLocale();
  const { key, hash } = useLocation();
  const data = source[language];
  const hero = data[0];
  const openingRef = useInView();
  const closingRef = useInView();
  useLayoutEffect(() => { if (!hash) window.scrollTo({ top: 0, behavior: 'instant' }); }, [key, hash]);
  useEffect(() => {
    const previous = document.title;
    const description = document.querySelector('meta[name="description"]');
    const previousDescription = description?.content;
    document.title = `${language === 'ta' ? 'ஆசிரியர்கள்' : 'Teachers & Educators'} | LIVE IN PEACE GLOBAL`;
    if (description) description.content = hero.lines[0];
    return () => { document.title = previous; if (description && previousDescription) description.content = previousDescription; };
  }, [language, hero.lines]);
  return <div className={s.page}>
    <a className="skip-link" href="#teachers-main">{language === 'ta' ? 'முக்கிய உள்ளடக்கத்திற்குச் செல்லவும்' : 'Skip to main content'}</a>
    <SiteHeader />
    <main id="teachers-main" lang={language}>
      <section data-hero="photo" className={s.hero} aria-labelledby="teachers-title">
        <img src={base + 'hero image.webp'} alt="Teacher guiding students during a classroom activity" fetchPriority="high" />
        <div className={`${s.heroCopy} hero-entrance`}><p className="eyebrow eyebrow--gold">{language === 'ta' ? 'ஆசிரியர்கள்' : 'Teachers & Educators'}</p><h1 id="teachers-title">{hero.title.replace(/^\d+\.\s*/, '')}</h1><span className={s.rule} aria-hidden="true" /><LocaleAnchor className="button button--gold" href="/programmes/educators">{language === 'ta' ? data[14].title.replace(/^\d+\.\s*/, '').replace(/^LIVE IN PEACE\s*/, '') : 'Join the Educator Community'}<ArrowRight aria-hidden="true" size={17}/></LocaleAnchor></div>
        <svg viewBox="0 0 1200 84" preserveAspectRatio="none" aria-hidden="true"><path fill="var(--gold-light)" d="M0 4Q158 95 420 49T862 46Q1090 84 1200 6V84H0Z" /><path fill="#fcf9f1" d="M0 12Q158 98 420 53T862 52Q1090 90 1200 21V84H0Z" /></svg>
      </section>
      <section className={s.opening} aria-label={hero.title}><div ref={openingRef} className={`${s.container} stagger-reveal`}><Copy lines={hero.lines} /></div></section>
      {data.slice(1, 14).map((item, index) => <Section key={item.number} item={item} index={index} />)}
      <section className={s.closingBanner} aria-label={data[14].title.replace(/^\d+\.\s*/, '')}>
        <img src={base + 'closing image.webp'} alt="" loading="lazy" decoding="async" />
        <div ref={closingRef} className="stagger-reveal"><Leaf aria-hidden="true" /><h2>{data[14].title.replace(/^\d+\.\s*/, '')}</h2><span className={s.closingRule} aria-hidden="true" />{data[14].lines.slice(0, 2).map((line, i) => <p key={i}>{line}</p>)}<strong>{data[14].lines.at(-2)}</strong><strong>{data[14].lines.at(-1)}</strong></div>
      </section>
    </main>
    <SiteFooter />
  </div>;
}
