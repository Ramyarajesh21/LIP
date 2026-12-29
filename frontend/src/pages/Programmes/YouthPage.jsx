import { useLocale, LocaleAnchor } from '../../locale.jsx';
﻿import { useEffect } from 'react';
import { ArrowRight, Sprout, HeartPulse, Heart, HandHeart, Users, BookOpen, Coins, Briefcase, Cpu, Globe, Compass, MessageCircle, ShieldCheck, GraduationCap, Lightbulb, CheckCircle, PenLine, Target, Leaf, Flag } from 'lucide-react';
import { SiteHeader } from '../../components/layout/SiteHeader.jsx';
import { SiteFooter } from '../../components/layout/SiteFooter.jsx';
import { useInView } from '../../hooks/useInView.js';
import content from './youth.json';
import s from './YouthPage.module.css';

const base = '/assets/images/Program/';
const dimensions = ['self-awareness','health-wellbeing','wellbeing-resilience','social-responsibility','relationships','learning-knowledge','financial-awareness','career-readiness','technology-ai','leadership'];
const programmes = ['life-skills','leadership-teamwork','career-future','communities/youth-community-leadership.jpg','self-awareness','innovation-purpose','community-action'];
const heritage = ['heritage-culture','heritage-values','communities/education-knowledge-sharing.jpg'];
const icons = [Sprout, HeartPulse, Heart, HandHeart, Users, BookOpen, Coins, Briefcase, Cpu, Globe];
const roles = ['member','volunteer','coordinator','educator','partner'];

function Photo({ name, alt = '', hero = false }) {
  const src = name.includes('.') ? base + name : base + 'Youth/' + name + '.webp';
  return <img src={src} alt={alt} loading={hero ? 'eager' : 'lazy'} fetchPriority={hero ? 'high' : 'auto'} decoding="async" />;
}

function Section({ title, intro, children, note, className = '', id }) {
  const ref = useInView();
  return <section ref={ref} className={className} id={id}>
    <h2>{title}</h2>
    {intro && <p>{intro}</p>}
    {children}
    {note && <p className={s.note}>{note}</p>}
  </section>;
}

function List({ items, symbols, numbered }) {
  const Tag = numbered ? 'ol' : 'ul';
  return <Tag className={symbols ? s.points : undefined}>
    {items.map((item,i) => {
      const Icon = symbols?.[i % symbols.length];
      return <li key={item} style={{ '--i': i }}>
        {Icon && <Icon aria-hidden="true" />}
        {numbered && <b>{String(i+1).padStart(2,'0')}</b>}
        {item}
      </li>;
    })}
  </Tag>;
}

function Cards({ items, photos, symbols }) {
  return <div className={s.cards}>{items.map((entry,i) => {
    const Icon = symbols[i];
    const { title, intro, items: details } = Array.isArray(entry)
      ? { title: entry[0], intro: entry[1] } : entry;
    return <article key={title}>
      <div><Photo name={photos[i]} /></div>
      <Icon aria-hidden="true" />
      {details ? <details><summary><h3>{title}</h3></summary>
        <p>{intro}</p><List items={details} />
      </details> : <><h3>{title}</h3><p>{intro}</p></>}
    </article>;
  })}</div>;
}

function Actions({ labels }) {
  return <div className={s.actions}>{labels.map((label,i) =>
    <LocaleAnchor className="motion-cta" key={label} href={'#' + (i === 3 ? 'partner' : roles[i])}>{label}<ArrowRight size={16} aria-hidden="true" /></LocaleAnchor>
  )}</div>;
}

export function YouthPage() {
  const { language } = useLocale();
  const ta = language === 'ta';
  const { seo, hero, actions, why, framework, programmes: courses, knowledge, club, model, participants, partners, measurement, commitment, closing } = content[language];

  useEffect(() => {
    if (!location.hash) window.scrollTo(0,0);
  }, []);
  useEffect(() => {
    const previous = document.title;
    document.title = seo[0];
    const restore = ['name="description"','property="og:title"','property="og:description"'].map((selector,i) => {
      const tag = document.querySelector('meta[' + selector + ']');
      const value = tag?.content;
      if (tag) tag.content = seo[i === 1 ? 0 : 1];
      return () => { if (tag) tag.content = value; };
    });
    return () => { document.title = previous; restore.forEach(reset => reset()); };
  }, [seo]);

  return <>
    <a className="skip-link" href="#youth">{ta ? 'முக்கிய உள்ளடக்கத்திற்குச் செல்லவும்' : 'Skip to main content'}</a>
    <SiteHeader />
    <main className={s.page} lang={language} id="youth">
      <section data-hero="split" className={s.hero}>
        <Photo hero name="Hero-image" alt={ta ? 'இளம் மாணவர்கள்' : 'Young students looking ahead together'} />
        <div className="hero-entrance">
          <strong>LIVE IN PEACE<br />{ta ? 'இளைஞர் திட்டம்' : 'Youth Programme'}</strong>
          <h1>{hero[0]}</h1>
          <p>{hero[1]}</p>
          <Actions labels={actions} />
        </div>
      </section>
      <div className={s.message}><p>{hero[2]} {hero[3]}</p><strong>{hero[4]}</strong></div>
      <Section className={s.split} title={why.title} intro={why.intro.join(' ')} note={why.note}>
        <Photo name="why-youth-development" alt={ta ? 'குழு விவாதம்' : 'Young people in a group discussion'} />
        <List numbered items={why.items} symbols={[Compass,Heart,Users,Briefcase,Target,GraduationCap,Cpu,Flag,HandHeart,Globe]} />
      </Section>
      <Section {...framework} className={s.tint}>
        <Cards items={framework.items} photos={dimensions} symbols={icons} />
      </Section>
      <Section {...courses} className={s.courses} id="youth-programmes">
        <Cards items={courses.items} photos={programmes} symbols={[Sprout,Users,GraduationCap,Flag,Heart,Cpu,Leaf]} />
      </Section>
      <Section {...knowledge} className={s.navy}>
        <div className={s.columns}>{knowledge.items.map(([title,items],i) =>
          <article key={title}><Photo name={heritage[i]} /><h3>{title}</h3><List items={items} /></article>
        )}</div>
      </Section>
      <Section className={s.split} title={club.title} intro={club.intro[0]} note={club.note}>
        <Photo name="Live-in-peace-club/liveinpeace club.png" />
        <p>{club.intro[1]}</p><h3>{club.intro[2]}</h3>
        <List items={club.items} symbols={[BookOpen,MessageCircle,Briefcase,Users,HeartPulse,Leaf,HandHeart,Lightbulb,Globe]} />
      </Section>
      <Section {...model} className={s.tint}>
        <ol className={s.timeline} aria-label={model.labels.join(' · ')}>
          {model.items.map(([stage,time],i) => {
            const Icon = [Users,BookOpen,Lightbulb,PenLine,Target][i];
            return <li key={stage} style={{ '--i': i }}><Icon aria-hidden="true" /><strong>{time}</strong>{stage}</li>;
          })}
        </ol><strong>{model.total}</strong>
      </Section>
      <Section {...participants}>
        <List items={participants.items} symbols={[BookOpen,GraduationCap,Briefcase,Compass,Lightbulb,Cpu,HandHeart,Users,Globe,Heart]} />
      </Section>
      <Section {...partners} className={s.tint}>
        <div className={s.roles}>{partners.items.map(([title,body],i) => {
          const Icon = [Users,HandHeart,Flag,GraduationCap,Lightbulb][i];
          return <article id={roles[i]} tabIndex={-1} key={title}><Icon aria-hidden="true" /><h3>{title}</h3><p>{body}</p></article>;
        })}</div>
      </Section>
      <Section {...measurement}><List items={measurement.items} symbols={[CheckCircle]} /></Section>
      <Section {...commitment} className={s.tint}><List items={commitment.items} symbols={[ShieldCheck]} /></Section>
      <Section title={closing.title} className={s.closing}>
        {closing.body.map(line => <p key={line}>{line}</p>)}
        <Actions labels={closing.actions} />
      </Section>
    </main>
    <SiteFooter />
  </>;
}

