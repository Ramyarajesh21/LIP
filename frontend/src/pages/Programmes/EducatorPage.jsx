import { Reveal, RevealImage } from '../../components/common/Reveal.jsx';
import { PrimaryHeading } from '../../components/common/SectionHeading.jsx';
import { useLocale, LocaleAnchor } from '../../locale.jsx';
import { useEffect, useLayoutEffect } from 'react';
import { ArrowRight, BookOpen, Brain, CalendarDays, Check, Compass, Globe2, HandHeart, Heart, HeartPulse, Leaf, Lightbulb, MessageCircle, Network, ShieldCheck, Sprout, Target, UsersRound, UserRoundCheck, GraduationCap } from 'lucide-react';
import { useLocation } from 'react-router-dom';
import { SiteHeader } from '../../components/layout/SiteHeader.jsx';
import { SiteFooter } from '../../components/layout/SiteFooter.jsx';
import { educatorContent } from './educatorContent.js';
import s from './EducatorPage.module.css';

const base = '/assets/images/Program/LIVE IN PEACE Educator/';
const dimensionIcons = [HeartPulse,Brain,Heart,MessageCircle,UsersRound,ShieldCheck,Lightbulb,HandHeart,Sprout,Globe2];
const philosophyIcons = [Heart,Target,BookOpen,HandHeart,Lightbulb,Globe2,ShieldCheck,UserRoundCheck];
const modelIcons = [UsersRound,BookOpen,Lightbulb,HandHeart,Target];
const environmentIcons = [GraduationCap,BookOpen,UsersRound,Network,Heart,UsersRound,Compass,Heart,Leaf,Globe2];

function Photo({ as: Image = 'img', file, alt = '', className = '', eager = false }) {
  return <Image className={className} src={base + file} alt={alt} loading={eager ? 'eager' : 'lazy'} fetchPriority={eager ? 'high' : 'auto'} decoding="async" />;
}
function Heading({ titleTag: Title = 'h2',  title, intro, eyebrow }) {
  return <header className={s.heading}>{eyebrow && <p className={s.eyebrow}>{eyebrow}</p>}<Title>{title}</Title>{intro && <p>{intro}</p>}</header>;
}
function Checks({ items }) {
  return <ul className={s.checks}>{items.map((item, i) => <li key={`${i}-${item}`}><Check aria-hidden="true"/>{item}</li>)}</ul>;
}
function Numbered({ items }) {
  return <ol className={s.numbered}>{items.map((item, i) => <li key={`${i}-${item}`}><b>{String(i + 1).padStart(2,'0')}</b>{item}</li>)}</ol>;
}

export function EducatorPage() {
  const { key, hash } = useLocation();
  const { language } = useLocale();
  const c = educatorContent[language];
  useLayoutEffect(() => {
    if (!hash) window.scrollTo({ top: 0, left: 0, behavior: 'instant' });
    else if (hash === '#application') document.getElementById('application')?.scrollIntoView({ behavior: 'instant' });
  }, [key, hash]);
  useEffect(() => {
    const oldTitle = document.title;
    const tags = ['meta[name="description"]','meta[property="og:title"]','meta[property="og:description"]'].map(sel => document.querySelector(sel));
    const oldValues = tags.map(tag => tag?.content);
    document.title = c.title;
    tags[0]?.setAttribute('content', c.description);
    tags[1]?.setAttribute('content', c.title);
    tags[2]?.setAttribute('content', c.description);
    return () => { document.title = oldTitle; tags.forEach((tag, i) => { if (tag && oldValues[i]) tag.setAttribute('content', oldValues[i]); }); };
  }, [c]);

  return <div className={s.shell} lang={c.lang}>
    <a className="skip-link" href="#educator-main">{language === 'ta' ? 'முக்கிய உள்ளடக்கத்திற்குச் செல்லவும்' : 'Skip to main content'}</a>
    <SiteHeader />
    <main id="educator-main" className={s.page}>
      <section data-hero="story" className={s.hero} aria-labelledby="educator-title">
        <Photo file="hero-background.png" alt="An educator facilitating a group learning conversation" className={s.heroImage} eager/>
        <div data-hero-shade="" className={s.heroShade}/><div className={s.heroContent + ' hero-entrance'}><p className={s.heroEyebrow}>LIVE IN PEACE EDUCATOR</p><h1 id="educator-title">{c.hero}</h1><span className={s.goldRule}/><p>{c.heroBody}</p>
          <div className={s.actions}><LocaleAnchor className={s.goldButton + ' motion-cta'} href="#application">{c.actions[0]}<ArrowRight aria-hidden="true" size={16}/></LocaleAnchor><a className={s.outlineButton + ' motion-cta'} href="#training">{c.actions[1]}<ArrowRight aria-hidden="true" size={16}/></a><LocaleAnchor className={s.outlineButton + ' motion-cta'} href="/get-involved/partnerships">{c.actions[2]}<ArrowRight aria-hidden="true" size={16}/></LocaleAnchor></div>
        </div><div className={s.heroEdge}/>
      </section>

      <section className={s.section}><div className={s.container}><div className={s.introGrid}><div><Heading titleTag={PrimaryHeading} title={c.who}/><p className={s.lead}>{c.definition}</p><p>{c.heroMore}</p><p>{c.principle}</p><h3 className={s.minor}>An educator helps participants:</h3><Checks items={c.helps}/><p className={s.note}>{c.roleSummary}</p></div><Photo as={RevealImage} file="about-educator.png" alt="An educator guiding a small group of learners" className={s.introPhoto}/></div></div></section>

      <section className={`${s.section} ${s.ivory}`}><div className={s.container}><Heading title={c.why} intro={c.whyIntro}/><Reveal variant="body" className={s.objectives}>{c.objectives.map((item,i) => { const Icon = [BookOpen,HeartPulse,Heart,UsersRound,Lightbulb,Network,Globe2,HandHeart][i]; return <article key={item}><Icon aria-hidden="true"/><p>{item}</p></article>; })}</Reveal></div></section>

      <section className={`${s.section} ${s.philosophy}`}><div className={s.container}><Heading title={c.philosophyTitle} intro={c.philosophyIntro}/><Reveal variant="group" className={s.philosophyGrid}>{c.philosophy.map(([title,body],i) => { const Icon=philosophyIcons[i]; return <article key={title}><span><Icon aria-hidden="true"/></span><h3>{title}</h3><p>{body}</p></article>; })}</Reveal></div></section>

      <section className={s.section}><div className={s.container}><Heading title={c.teachingTitle} intro={c.dimensionIntro}/><Reveal variant="group" className={s.dimensionGrid}>{c.dimensions.map((title,i) => <article key={title}><Photo file={`${['physical-health.jpg','mental-development.jpg','emotional-wellbeing.jpg','relationships.jpg','family-responsibility.jpg','character-development.jpg','purpose-life-skills.jpg','compassion-empathy.jpg','service-to-society.jpg','peace-global-humanity.jpg'][i]}`} alt=""/><span>{String(i+1).padStart(2,'0')}</span><h3>{title}</h3></article>)}</Reveal>
        <div className={s.subsection}><Heading title={c.knowledgeTitle} intro={c.knowledgeIntro}/><Reveal variant="body" className={s.knowledgeGrid}>{c.knowledge.map(([title,file]) => <article key={title}><Photo file={file} alt=""/><h3>{title}</h3></article>)}</Reveal><p className={s.note}>{c.knowledgeNote}</p></div>
      </div></section>

      <section className={`${s.section} ${s.ivory}`}><div className={s.container}><Heading title={c.eligibilityTitle} intro={c.eligibilityIntro}/><Reveal variant="group" className={s.applicantGrid}>{c.applicants.map(([title,file]) => <article key={title}><Photo file={file} alt="Illustrative portrait representing potential educator applicants"/><h3>{title}</h3></article>)}</Reveal><div className={s.qualities}><Heading title={c.qualitiesTitle}/><Checks items={c.qualities}/><p className={s.note}>{c.eligibilityNote}</p></div></div></section>

      <section id="training" className={`${s.section} ${s.training}`}><div className={s.container}><Heading title={c.trainingTitle} intro={c.trainingIntro}/><p className={s.trainingLabel}>{c.trainingLabel}</p><p className={s.duration}><BookOpen aria-hidden="true"/>{c.duration}</p><Reveal variant="body" className={s.moduleGrid}>{c.modules.map((title,i) => <article key={title}><b>{String(i+1).padStart(2,'0')}</b><h3>{title}</h3></article>)}</Reveal><p className={s.note}>{c.trainingBody}</p></div></section>

      <section className={s.section}><div className={s.container}><Heading title={c.assessmentTitle} intro={c.assessmentIntro}/><Reveal variant="group" className={s.assessmentGrid}>{c.assessment.map((title,i)=>{const Icon=[Compass,BookOpen,MessageCircle,CalendarDays,UserRoundCheck,UsersRound,ShieldCheck,Lightbulb][i];return <article key={title}><Icon aria-hidden="true"/><h3>{title}</h3></article>;})}</Reveal><p className={s.note}>{c.assessmentNote}</p></div></section>

      <section className={`${s.section} ${s.ivory}`}><div className={s.container}><Heading title={c.levelsTitle} intro={c.levelsIntro}/><div className={s.levelGrid}>{c.levels.map(([title,level,body,items],i)=><article key={title} className={`${s.levelCard} ${s[`level${i+1}`]}`}><span className={s.levelNum}>0{i+1}</span><p className={s.levelEyebrow}>{level}</p><h3>{title}</h3><p>{body}</p><Checks items={items}/></article>)}</div><p className={s.notice}><ShieldCheck aria-hidden="true"/>{c.levelsNote}</p></div></section>

      <section className={s.section}><div className={s.container}><Heading title={c.serveTitle} intro={c.serveIntro}/><Reveal variant="body" className={s.environmentGrid}>{c.environments.map((item,i)=>{const Icon=environmentIcons[i];return <article key={item}><Icon aria-hidden="true"/><h3>{item}</h3></article>;})}</Reveal><p className={s.notice}><ShieldCheck aria-hidden="true"/>{c.serveNote}</p></div></section>

      <section className={`${s.section} ${s.training}`}><div className={s.container}><Heading title={c.modelTitle} intro={c.modelIntro}/><ol className={s.timeline}>{c.model.map(([title,time,body],i)=>{const Icon=modelIcons[i];return <li key={title}><span><Icon aria-hidden="true"/></span><h3>{title}</h3><b>{time}</b><p>{body}</p></li>;})}</ol><p className={s.duration}><Target aria-hidden="true"/>{language==='ta'?'மொத்த நேரம்: 45 நிமிடங்கள்':'Total duration: 45 minutes'}</p><p className={s.note}>{c.modelNote}</p></div></section>

      <section className={`${s.section} ${s.conduct}`}><div className={s.container}><Heading title={c.conductTitle} intro={c.conductIntro}/><div className={s.conductGrid}><Checks items={c.conduct.slice(0,6)}/><Checks items={c.conduct.slice(6)}/></div><p className={s.notice}><ShieldCheck aria-hidden="true"/>{c.conductEnd}</p></div></section>

      <section className={s.section}><div className={s.container}><Heading title={c.supportTitle} intro={c.supportIntro}/><Reveal variant="group" className={s.supportGrid}>{c.support.map((title,i)=>{const Icon=[BookOpen,BookOpen,UsersRound,Network,HandHeart,MessageCircle,GraduationCap,Globe2][i];return <article key={title}><Icon aria-hidden="true"/><h3>{title}</h3></article>;})}</Reveal><p className={s.note}>{c.supportEnd}</p></div></section>

      <section className={`${s.section} ${s.ivory}`} id="application"><div className={s.container}><Heading title={c.applyTitle} intro={c.applyIntro}/><h3 className={s.minor}>{c.applyLabel}</h3><Numbered items={c.steps}/><p className={s.notice}><ShieldCheck aria-hidden="true"/>{c.applyNote}</p><LocaleAnchor className={s.goldButton + ' motion-cta'} href="/get-involved#involved-enquiry">{c.closingCta}<ArrowRight aria-hidden="true" size={16}/></LocaleAnchor></div></section>

      <section className={s.closing}><Photo file="closing-cta.jpg" alt="Educators and learners looking toward a shared future"/><div className={s.closingShade}/><div className={s.closingContent}><p className={s.heroEyebrow}>LIVE IN PEACE EDUCATOR</p><h2>{c.closingTitle}</h2>{c.closingLines.map(line=><p key={line}>{line}</p>)}<strong>{c.closingSlogan}</strong><p className={s.closingMotto}>{c.motto}</p><LocaleAnchor className={s.goldButton + ' motion-cta'} href="#application">{c.closingCta}<ArrowRight aria-hidden="true" size={16}/></LocaleAnchor></div></section>
    </main><SiteFooter/>
  </div>;
}
