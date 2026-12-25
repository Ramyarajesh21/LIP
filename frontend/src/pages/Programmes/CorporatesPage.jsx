import { useEffect, useLayoutEffect, useState } from 'react';
import { Activity, ArrowRight, Brain, Building2, Check, Compass, Factory, Handshake, Heart, HeartHandshake, Leaf, Lightbulb, Sprout, Users, UsersRound } from 'lucide-react';
import { useLocation } from 'react-router-dom';
import { SiteHeader } from '../../components/layout/SiteHeader.jsx';
import { SiteFooter } from '../../components/layout/SiteFooter.jsx';
import { useInView } from '../../hooks/useInView.js';
import { corporatesContent } from './corporatesContent.js';
import { corporateAssets } from './corporatesAssets.js';
import s from './CorporatesPage.module.css';

const approachIcons = [Brain, UsersRound, Compass, Heart, Leaf];
const participantIcons = [Building2, Factory, Building2, Lightbulb, Building2, Heart, Building2, Users, Handshake];
const modelIcons = [Handshake, Lightbulb, Brain, Activity, Check];

function Reveal({ children, className = '' }) {
  const ref = useInView();
  return <div ref={ref} className={`stagger-reveal ${className}`}>{children}</div>;
}

function BulletList({ items, className = '' }) {
  return <ul className={`${s.bulletList} ${className}`}>{items.map(item => <li key={item}><Check aria-hidden="true" /><span>{item}</span></li>)}</ul>;
}

export function CorporatesPage() {
  const { key, hash } = useLocation();
  const [lang, onLanguageChange] = useState(() => document.documentElement.lang === 'ta' ? 'ta' : 'en');
  const content = corporatesContent[lang];

  useLayoutEffect(() => { if (!hash) window.scrollTo({ top: 0, left: 0, behavior: 'instant' }); }, [key, hash]);
  useEffect(() => {
    const previousTitle = document.title;
    const description = document.querySelector('meta[name="description"]');
    const previousDescription = description?.content;
    const previousLanguage = document.documentElement.lang;
    document.title = content.title;
    description?.setAttribute('content', content.description);
    document.documentElement.lang = lang;
    return () => {
      document.title = previousTitle;
      if (previousDescription) description?.setAttribute('content', previousDescription);
      document.documentElement.lang = previousLanguage;
    };
  }, [content, lang]);

  return <div className={s.shell}>
    <a className="skip-link" href="#corporates-main">{content.skip}</a>
    <SiteHeader language={lang} onLanguageChange={onLanguageChange} />
    <main id="corporates-main" className={s.page} lang={lang}>
      <section className={s.hero} aria-labelledby="corporates-title">
        <img className={s.heroPhoto} src={corporateAssets.hero.src} width={corporateAssets.hero.width} height={corporateAssets.hero.height} alt={corporateAssets.hero.alt} fetchPriority="high" decoding="async" />
        <div className={s.heroInner}>
          <p className={s.eyebrow}>{content.heroEyebrow}</p>
          <h1 id="corporates-title">{content.heroTitle}</h1>
          <p className={s.heroLead}>{content.heroLead}</p>
          <p className={s.heroBody}>{content.heroBody}</p>
          <p className={s.heroBelief}>{content.heroBelief}</p>
          <div className={s.heroActions}>
            <a className={s.primaryAction} href="#corporate-partnerships">{content.heroActions[0]} <ArrowRight aria-hidden="true" size={17} /></a>
            <a className={s.secondaryAction} href="#corporate-programmes">{content.heroActions[1]} <ArrowRight aria-hidden="true" size={17} /></a>
          </div>
        </div>
        <svg className={s.heroWave} viewBox="0 0 1200 70" preserveAspectRatio="none" aria-hidden="true"><path d="M0 10Q240 75 520 38T910 37Q1080 54 1200 8V70H0Z" /></svg>
      </section>

      <section className={s.introSection} id="why-live-in-peace">
        <div className={s.container}>
          <Reveal className={s.introLayout}>
            <div className={s.introStory}>
              <img src={corporateAssets.workplace.src} width={corporateAssets.workplace.width} height={corporateAssets.workplace.height} alt={corporateAssets.workplace.alt} loading="lazy" decoding="async" />
              <div><p className={s.sectionEyebrow}>LIVE IN PEACE</p><h2>{content.whyTitle}</h2><span className={s.goldRule} aria-hidden="true" /><p>{content.whyBody}</p><p className={s.introLead}>{content.whyLead}</p><BulletList items={content.whyPoints} /></div>
            </div>
            <div className={s.approach}>
              <p className={s.sectionEyebrow}>A HUMAN-CENTRED FRAMEWORK</p><h2>{content.approachTitle}</h2><p>{content.approachLead}</p><p className={s.approachIntro}>{content.approachIntro}</p>
              <div className={s.approachGrid}>{content.approach.map(([title, body], i) => { const Icon = approachIcons[i]; return <article key={title}><Icon aria-hidden="true" /><h3>{title}</h3><p>{body}</p></article>; })}</div>
            </div>
          </Reveal>
        </div>
      </section>

      <section className={s.programmesSection} id="corporate-programmes" aria-labelledby="corporate-programmes-title">
        <div className={s.container}>
          <Reveal><div className={s.centerHeading}><p className={s.sectionEyebrow}>LEARNING FOR PEOPLE AND WORKPLACES</p><h2 id="corporate-programmes-title">{content.programmesTitle}</h2><span className={s.goldRule} aria-hidden="true" /><p>{content.programmesLead}</p></div>
            <div className={s.programmeGrid}>{content.programmes.map((programme, i) => { const image = corporateAssets.programmes[i]; const Icon = approachIcons[i % approachIcons.length]; return <article className={s.programmeCard} key={programme.title}>
              <div className={s.programmeImage}><img src={image.src} width={image.width} height={image.height} alt={image.alt} loading="lazy" decoding="async" style={{ objectPosition: image.position }} /></div>
              <div className={s.programmeBody}><span className={s.cardIcon}><Icon aria-hidden="true" /></span><h3>{programme.title}</h3><BulletList items={programme.points} /></div>
            </article>; })}</div>
          </Reveal>
        </div>
      </section>

      <section className={s.modelSection} aria-labelledby="learning-model-title">
        <div className={s.container}>
          <Reveal><div className={s.modelHeading}><p className={s.sectionEyebrow}>A SIMPLE, ADAPTABLE FORMAT</p><h2 id="learning-model-title">{content.modelTitle}</h2><p>{content.modelIntro}</p></div>
            <ol className={s.modelSteps}>{content.model.map(([name, duration, description], i) => { const Icon = modelIcons[i]; return <li key={name}><span className={s.modelIcon}><Icon aria-hidden="true" /></span><h3>{name}</h3><strong>{duration}</strong><p>{description}</p></li>; })}</ol>
            <p className={s.modelNote}>{content.modelNote}</p>
          </Reveal>
        </div>
      </section>

      <section className={s.participationSection} id="corporate-partnerships">
        <div className={`${s.container} ${s.participationLayout}`}>
          <Reveal className={s.participants}><p className={s.sectionEyebrow}>WORKING TOGETHER</p><h2>{content.whoTitle}</h2><p>{content.whoIntro}</p><ul>{content.participants.map((item, i) => { const Icon = participantIcons[i]; return <li key={item}><Icon aria-hidden="true" /><span>{item}</span></li>; })}</ul></Reveal>
          <Reveal className={s.partnerships}><p className={s.sectionEyebrow}>WAYS TO ENGAGE</p><h2>{content.partnersTitle}</h2><p>{content.partnersIntro}</p><div>{content.partnerships.map(([title, body], i) => <article key={title}><span>{String(i + 1).padStart(2, '0')}</span><section><h3>{title}</h3><p>{body}</p></section></article>)}</div></Reveal>
        </div>
      </section>

      <section className={s.outcomesSection}>
        <div className={`${s.container} ${s.outcomesLayout}`}>
          <Reveal className={s.outcomes}>
            <img src={corporateAssets.outcomes.src} width={corporateAssets.outcomes.width} height={corporateAssets.outcomes.height} alt={corporateAssets.outcomes.alt} loading="lazy" decoding="async" />
            <div><p className={s.sectionEyebrow}>INTENDED LEARNING AND CULTURAL OUTCOMES</p><h2>{content.outcomesTitle}</h2><p>{content.outcomesLead}</p><BulletList items={content.outcomes} /><p className={s.outcomesNote}>{content.outcomesNote}</p></div>
          </Reveal>
          <Reveal className={s.principles}><p className={s.sectionEyebrow}>TRUST AND DIGNITY</p><h2>{content.principlesTitle}</h2><p>{content.principlesIntro}</p><BulletList items={content.principles} /></Reveal>
        </div>
      </section>

      <section className={s.closing} aria-labelledby="corporate-closing-title">
        <img src={corporateAssets.partnership.src} width={corporateAssets.partnership.width} height={corporateAssets.partnership.height} alt={corporateAssets.partnership.alt} loading="lazy" decoding="async" />
        <div className={s.closingInner}><p className={s.sectionEyebrow}>A SHARED COMMITMENT</p><h2 id="corporate-closing-title">{content.closingTitle}</h2><span className={s.goldRule} aria-hidden="true" /><p className={s.closingLead}>{content.closingLead}</p><p>{content.closingBody}</p><p>{content.closingLine}</p><div className={s.closingActions}>{content.closingActions.map((label, i) => <a key={label} href={i === 1 ? '#corporate-programmes' : '#corporate-partnerships'}>{label}<ArrowRight aria-hidden="true" size={16} /></a>)}</div></div>
      </section>
    </main>
    <SiteFooter />
  </div>;
}
