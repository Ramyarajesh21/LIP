import { useLocale, LocaleAnchor } from '../../../locale.jsx';
﻿import { useLayoutEffect, useState } from 'react';
import { useLocation } from 'react-router-dom';
import {
  Activity, Apple, ArrowRight, Award, BookOpen, Brain, Check, CircleUserRound,
  Clock, Cog, Globe2, GraduationCap, HandHeart, Heart, Landmark, Leaf, Lightbulb,
  Laptop, MessageSquare, School, ShieldCheck, Sprout, Star, Target, Users,
} from 'lucide-react';
import { SiteHeader } from '../../../components/layout/SiteHeader.jsx';
import { SiteFooter } from '../../../components/layout/SiteFooter.jsx';
import { useInView } from '../../../hooks/useInView.js';
import content from './schools.json';
import s from './Schools.module.css';

const base = '/assets/images/Program/Schools/';
const visionIcons = [Activity, Brain, ShieldCheck, MessageSquare, Heart, Lightbulb, Landmark, Leaf, Users];
const topicIcons = [CircleUserRound, Apple, Brain, ShieldCheck, Users, MessageSquare,
  Landmark, Leaf, Lightbulb, Laptop, HandHeart, Globe2];
const topicPhotos = {
  1: 'physical welbeing.jpg', 6: 'culture &heritage.jpg',
  9: 'Digital learning.jpg', 10: 'social responsibility.jpg',
};
const stepIcons = [Users, BookOpen, Brain, Cog, Target];
const ages = ['age-3-6.jpg', 'age-7-12.jpg', 'age-13-17.jpg'];
const outcomeIcons = [CircleUserRound, Activity, MessageSquare, Heart, Star, Users, Leaf, HandHeart, Globe2];

function Photo({ file }) {
  return <img className={s.photo} src={base + file} loading="lazy" decoding="async" alt="" />;
}

function Paragraphs({ lines }) {
  return lines.map(line => <p key={line}>{line}</p>);
}

function Tiles({ items, icons }) {
  const ref = useInView();
  return (
    <ul ref={ref} className={`${s.tiles} stagger-reveal`}>
      {items.map((text, i) => {
        const Icon = icons[i];
        return <li key={text}><Icon aria-hidden="true" />{text}</li>;
      })}
    </ul>
  );
}

function LearningTopics({ data }) {
  const [selected, select] = useState(0);
  const ref = useInView();
  return (
    <section ref={ref} className={`${s.topics} stagger-reveal`}>
      <div className={s.lead}>
        <h2>{data.title}</h2>
        <div><Paragraphs lines={data.intro} /></div>
      </div>
      <div className={s.explorer}>
        <div className={s.preview}>
          <Photo file={topicPhotos[selected] || 'beyond academic education.jpg'} />
          <p aria-live="polite" id="topic-detail">
            <strong>{data.items[selected].title}</strong> – {data.items[selected].detail}
          </p>
        </div>
        <div className={s.choices}>
          {data.items.map(({ title }, i) => {
            const Icon = topicIcons[i];
            return (
              <button className="motion-choice" key={i} type="button" aria-pressed={selected === i}
                aria-controls="topic-detail" onClick={() => select(i)}>
                <Icon aria-hidden="true" />{title}
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
}

function Timeline({ data }) {
  const [active, setActive] = useState(0);
  const ref = useInView();
  return (
    <section ref={ref} className={`${s.timeline} stagger-reveal`}>
      <div>
        <Clock aria-hidden="true" />
        <h2>{data.title}</h2>
        <Paragraphs lines={data.intro} />
      </div>
      <div>
        <div className={s.steps}>
          {data.items.map(({ title, duration }, i) => {
            const Icon = stepIcons[i];
            return (
              <button className="motion-choice" type="button" key={i} aria-pressed={active === i}
                aria-controls="step-detail" onClick={() => setActive(i)}>
                <Icon aria-hidden="true" /><strong>{title}</strong>{duration}
              </button>
            );
          })}
        </div>
        <p id="step-detail" aria-live="polite">{data.items[active].detail}</p>
        <Paragraphs lines={data.notes} />
      </div>
    </section>
  );
}

function Checklist({ items }) {
  return (
    <ul className={s.checks}>
      {items.map(text => <li key={text}><Check size={17} aria-hidden="true" />{text}</li>)}
    </ul>
  );
}

function Pathways({ data }) {
  const ref = useInView();
  return (
    <section ref={ref} className={`${s.pathways} stagger-reveal`}>
      <div className={s.lead}><h2>{data.title}</h2><p>{data.intro}</p></div>
      <div className={s.three}>
        {data.groups.map((group, i) => (
          <article key={i} className={s.age}>
            <div><Photo file={ages[i]} /><h3>{group.title}</h3></div>
            <Paragraphs lines={group.intro} />
            <Checklist items={group.items} />
          </article>
        ))}
      </div>
      <p>{data.note}</p>
    </section>
  );
}

function Panel({ data, file, icon: Icon, variant = '' }) {
  const ref = useInView();
  return (
    <section ref={ref} className={`${s.panel} ${variant} stagger-reveal`}>
      <div className={s.banner}>
        <Photo file={file} />
        <div><Icon aria-hidden="true" /><h2>{data.title}</h2></div>
      </div>
      <div className={s.copy}>
        <Paragraphs lines={data.intro} />
        <Checklist items={data.items} />
        <Paragraphs lines={data.notes} />
      </div>
    </section>
  );
}

function Hero({ data, tamil }) {
  const introRef = useInView();
  const words = data.title.replace(/^\d+\.\s*/, '').split(/\s+/);
  const titleLines = [];
  for (let start = 0; start < words.length;) {
    const remaining = words.length - start;
    const size = remaining <= 3 ? remaining : remaining % 2 === 0 ? 2 : 3;
    titleLines.push(words.slice(start, start + size).join(' '));
    start += size;
  }
  return (
    <>
      <section data-hero="photo" className={s.hero}>
        <img src={base + 'hero.png'} alt="" fetchPriority="high" />
        <div className={`${s.heroInner} hero-entrance`}>
          <span className="eyebrow eyebrow--gold" lang={tamil ? 'ta' : 'en'}>{tamil ? 'பள்ளிகள் மற்றும் கல்வி நிறுவனங்கள்' : 'Schools & Educational Institutions'}</span>
          <h1 id="schools-hero-title">{titleLines.map((line, index) => <span key={index}>{line}</span>)}</h1>
          <p>{data.intro[0]}</p>
          <a className="button button--gold" href="#schools-content">
            {tamil ? 'பள்ளித் திட்டத்தை ஆராயுங்கள்' : 'Explore the School Programme'}
            <ArrowRight aria-hidden="true" size={18} />
          </a>
        </div>
        <svg viewBox="0 0 1200 84" preserveAspectRatio="none" aria-hidden="true">
          <path fill="var(--gold-light)" d="M0 4Q158 95 420 49T862 46Q1090 84 1200 6V84H0Z" />
          <path fill="var(--school-paper)" d="M0 12Q158 98 420 53T862 52Q1090 90 1200 21V84H0Z" />
        </svg>
      </section>
      <div ref={introRef} className={`page-container ${s.intro} stagger-reveal`}><Paragraphs lines={data.intro.slice(1)} /></div>
    </>
  );
}

export function SchoolsPage() {
  const { language } = useLocale();
  const { key, hash } = useLocation();
  const d = content[language];
  const tamil = language === 'ta';
  const visionRef = useInView();
  const outcomesRef = useInView();
  const closingRef = useInView();

  useLayoutEffect(() => {
    if (!hash) window.scrollTo({ top: 0, behavior: 'instant' });
  }, [key, hash]);

  useLayoutEffect(() => {
    const previous = document.title;
    document.title = (tamil ? 'பள்ளிகள்' : 'Schools & Educational Institutions') + ' | LIVE IN PEACE GLOBAL';
    return () => { document.title = previous; };
  }, [tamil]);

  return (
    <div id="home">
      <a className="skip-link" href="#schools-main">{tamil ? 'முக்கிய உள்ளடக்கத்திற்குச் செல்லவும்' : 'Skip to main content'}</a>
      <SiteHeader />
      <main id="schools-main" className={s.page} lang={language}>
        <Hero data={d.hero} tamil={tamil} />
        <div id="schools-content" className={`page-container ${s.sections}`}>
          <section ref={visionRef} className={`${s.vision} stagger-reveal`}>
            <div><h2>{d.vision.title}</h2><Paragraphs lines={d.vision.intro} /></div>
            <Tiles items={d.vision.items} icons={visionIcons} />
          </section>
          <LearningTopics data={d.topics} />
          <Panel data={d.programme} file="learning &knowledge.jpg" icon={BookOpen} variant={s.programme} />
          <Timeline data={d.model} />
          <Pathways data={d.pathways} />
          <div className={s.three}>
            <Panel data={d.teachers} file="the role of teachers.jpg" icon={GraduationCap} />
            <Panel data={d.clubs} file="live in peace club in schools.jpg" icon={Users} />
            <Panel data={d.practice} file="learning through practice.jpg" icon={Sprout} />
          </div>
          <div className={s.pair}>
            <Panel data={d.families} file="family partnership and welbeing.jpg" icon={Heart} />
            <Panel data={d.partnerships} file="school partnership.jpg" icon={School} variant={s.partner} />
          </div>
          <div className={s.pair}>
            <Panel data={d.assessment} file="learning assessment.jpg" icon={Award} />
            <Panel data={d.safety} file="child safeguard.jpg" icon={ShieldCheck} variant={s.safety} />
          </div>
          <section ref={outcomesRef} className={`${s.vision} stagger-reveal`}>
            <div>
              <Photo file="what we hope.jpg" />
              <h2>{d.outcomes.title}</h2>
              <Paragraphs lines={d.outcomes.intro} />
            </div>
            <Tiles items={d.outcomes.items} icons={outcomeIcons} />
            <div className={s.note}><Paragraphs lines={d.outcomes.notes} /></div>
          </section>
        </div>
        <section ref={closingRef} className={`${s.closing} stagger-reveal`}>
          <Photo file="closing.jpg" />
          <Leaf aria-hidden="true" />
          <h2>{d.closing.title}</h2>
          <Paragraphs lines={d.closing.intro} />
          <LocaleAnchor href="/get-involved/partnerships" className="button button--gold">
            {tamil ? d.closing.title.replace(/^\d+\. /, '') : 'Get in Touch for School Partnership'}
            <ArrowRight aria-hidden="true" size={18} />
          </LocaleAnchor>
        </section>
      </main>
      <SiteFooter />
    </div>
  );
}
