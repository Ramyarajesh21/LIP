import { useLocale, LocaleAnchor } from '../../locale.jsx';
﻿import { useEffect, useLayoutEffect } from 'react';
import { ArrowRight, BookOpen, HeartHandshake, Leaf, UsersRound } from 'lucide-react';
import { useLocation } from 'react-router-dom';
import { SiteHeader } from '../../components/layout/SiteHeader.jsx';
import { SiteFooter } from '../../components/layout/SiteFooter.jsx';
import { useInView } from '../../hooks/useInView.js';
import { communitiesContent as content } from './communitiesContent.js';
import { communityAssets as assets } from './communitiesAssets.js';
import s from './CommunitiesPage.module.css';

function Reveal({ children, className = '' }) {
  const ref = useInView();
  return <div ref={ref} className={`stagger-reveal ${className}`}>{children}</div>;
}

// COMMUNITIES.docx, Tamil section 4, headings A–G.
const tamilTopics = [
  "சமூக மனித மேம்பாடு",
  "சமூக ஆரோக்கியம் மற்றும் நல்வாழ்வு விழிப்புணர்வு",
  "குடும்ப மற்றும் தலைமுறைகளுக்கிடையிலான நல்வாழ்வு",
  "கல்வி மற்றும் அறிவுப் பகிர்வு",
  "இளைஞர்கள் மற்றும் சமூகத் தலைமைத்துவம்",
  "சுற்றுச்சூழல் பொறுப்புணர்வு",
  "கருணை மற்றும் சமூக ஒத்துழைப்பு"
];

const focusAreas = [
  { title: 'Community learning', icon: BookOpen },
  { title: 'Local initiatives', icon: UsersRound },
  { title: 'Social harmony', icon: HeartHandshake },
  { title: 'Environmental protection', taTitle: 'சுற்றுச்சூழல் பாதுகாப்பு', icon: Leaf },
];

export function CommunitiesPage() {
  const { language } = useLocale();
  const tamil = language === 'ta';
  const { key, hash } = useLocation();
  useLayoutEffect(() => { if (!hash) window.scrollTo({ top: 0, left: 0, behavior: 'instant' }); }, [key, hash]);
  useEffect(() => {
    const previousTitle = document.title;
    const description = document.querySelector('meta[name="description"]');
    const previousDescription = description?.content;
    document.title = content.title;
    description?.setAttribute('content', content.description);
    return () => {
      document.title = previousTitle;
      if (previousDescription) description?.setAttribute('content', previousDescription);
    };
  }, []);

  return <div className={s.shell}>
    <a className="skip-link" href="#communities-main">{tamil ? 'முக்கிய உள்ளடக்கத்திற்குச் செல்லவும்' : 'Skip to main content'}</a>
    <SiteHeader />
    <main id="communities-main" className={s.page}>
      <section data-hero="split" className={s.hero} aria-labelledby="communities-title">
        <img className={s.heroImage} src={assets.hero.src} width={assets.hero.width} height={assets.hero.height} alt={assets.hero.alt} fetchPriority="high" decoding="async" />
        <div className={s.heroContent + ' hero-entrance'}>
          <p className={s.eyebrow}>{tamil ? 'சமூகங்கள் மற்றும் சமூக மேம்பாடு' : 'Communities Programme'}</p>
          <h1 id="communities-title">{tamil ? 'சமூகங்கள் மற்றும் சமூக மேம்பாடு' : 'Communities Programme'}</h1>
          <p data-hero-lead="" lang="en" className={s.heroLead}>{content.purpose}</p>
          <div className={s.actions}>
            <LocaleAnchor className={s.goldButton + ' motion-cta'} href="/join-membership">{tamil ? 'LIVE IN PEACE இல் இணையுங்கள்' : 'Join LIVE IN PEACE'} <ArrowRight size={17} aria-hidden="true" /></LocaleAnchor>
            <a className={s.outlineButton + ' motion-cta'} href="#community-programmes">Explore community programmes <ArrowRight size={17} aria-hidden="true" /></a>
          </div>
        </div>
        <svg className={s.wave} viewBox="0 0 1200 65" preserveAspectRatio="none" aria-hidden="true"><path d="M0 8Q260 66 535 34T930 38Q1090 53 1200 5V65H0Z" /></svg>
      </section>

      <section className={s.intro} aria-labelledby="why-communities-title">
        <div className={s.container}>
          <Reveal className={s.introGrid}>
            <img className={s.introImage} src={assets.why.src} width={assets.why.width} height={assets.why.height} alt={assets.why.alt} loading="lazy" decoding="async" />
            <div className={s.introCopy}>
              <p className={s.eyebrow}>People, relationships and shared responsibility</p>
              <h2 id="why-communities-title">{tamil ? 'சமூகங்கள் ஏன் முக்கியம்?' : 'Why Communities Matter'}</h2>
              <span className={s.rule} aria-hidden="true" />
              <p>LIVE IN PEACE brings people, families, educators, institutions and communities together to encourage positive human development throughout life.</p>
              <p lang="en" className={s.purpose}>{content.purpose}</p>
            </div>
            <div className={s.vision}>
              <p className={s.eyebrow}>A community-centred approach</p>
              <h2>Shared learning and local participation</h2>
              <div className={s.focusGrid}>{focusAreas.map(({ title, taTitle, icon: Icon }) => <article key={title}><Icon aria-hidden="true" /><h3 lang={tamil && taTitle ? 'ta' : 'en'}>{tamil && taTitle ? taTitle : title}</h3></article>)}</div>
            </div>
          </Reveal>
        </div>
      </section>

      <section className={s.programmes} id="community-programmes" aria-labelledby="community-programmes-title">
        <div className={s.container}>
          <Reveal>
            <div className={s.sectionHeading}><p className={s.eyebrow}>Learning, cooperation and local action</p><h2 id="community-programmes-title">{tamil ? 'LIVE IN PEACE சமூகத் திட்டங்கள்' : content.topicsHeading}</h2><span className={s.rule} aria-hidden="true" /><p>Community learning, local initiatives, social harmony, environmental protection, health awareness, volunteering, intergenerational cooperation and local leadership.</p></div>
            <div className={s.programmeGrid}>{content.topics.map((topic, i) => { const image = assets.programmes[i]; return <article className={s.card} key={topic.title}>
              <div className={s.cardImage}><img src={image.src} alt={image.alt} loading="lazy" decoding="async" /></div>
              <div className={s.cardBody}><span className={s.cardIndex}>{String(i + 1).padStart(2, '0')}</span><h3>{tamil ? tamilTopics[i] : topic.title}</h3><p lang="en">{topic.body}</p></div>
            </article>; })}</div>
          </Reveal>
        </div>
      </section>

      <section className={s.club} id="community-learning" aria-labelledby="community-club-title">
        <div className={s.container}>
          <Reveal className={s.clubPanel}>
            <span className={s.clubMark}><UsersRound aria-hidden="true" /></span>
            <div><p className={s.eyebrow}>A place to learn and take part</p><h2 id="community-club-title">{tamil ? 'LIVE IN PEACE சமூகக் கழகம்' : 'LIVE IN PEACE Community Club'}</h2><p>{tamil ? 'LIVE IN PEACE சமூகக் கழகம் என்பது கற்றல், ஒத்துழைப்பு, நல்வாழ்வு மற்றும் சமூக சேவையை ஊக்குவிக்கும் தன்னார்வ உள்ளூர் குழுவாகும்.' : 'A LIVE IN PEACE Club is intended to be an inclusive learning and community participation platform.'}</p></div>
            <LocaleAnchor className="motion-cta" href="/join-membership">{tamil ? 'LIVE IN PEACE இல் இணையுங்கள்' : 'Join LIVE IN PEACE'} <ArrowRight aria-hidden="true" size={17} /></LocaleAnchor>
          </Reveal>
        </div>
      </section>

      <section className={s.impact} aria-labelledby="community-impact-title">
        <div className={`${s.container} ${s.impactGrid}`}>
          <Reveal><img src={assets.impact.src} width={assets.impact.width} height={assets.impact.height} alt={assets.impact.alt} loading="lazy" decoding="async" /></Reveal>
          <Reveal className={s.impactCopy}><p className={s.eyebrow}>Learning into community participation</p><h2 id="community-impact-title">Community Participation and Collective Responsibility</h2><span className={s.rule} aria-hidden="true" /><p>The programme focus includes community service, local initiatives, volunteering, community health awareness and environmental protection.</p><p>These are areas of focus for learning and participation, not claims of measured impact.</p></Reveal>
        </div>
      </section>

      <section className={s.closing} aria-labelledby="community-closing-title">
        <img src={assets.closing.src} width={assets.closing.width} height={assets.closing.height} alt={assets.closing.alt} loading="lazy" decoding="async" />
        <div className={s.closingInner}><p className={s.eyebrow}>Learn together. Participate locally.</p><h2 id="community-closing-title">Join the LIVE IN PEACE Community Movement.</h2><p>Encourage community participation and collective responsibility.</p><LocaleAnchor className={s.goldButton + ' motion-cta'} href="/join-membership">{tamil ? 'LIVE IN PEACE இல் இணையுங்கள்' : 'Join LIVE IN PEACE'} <ArrowRight size={17} aria-hidden="true" /></LocaleAnchor></div>
      </section>
    </main>
    <SiteFooter />
  </div>;
}
