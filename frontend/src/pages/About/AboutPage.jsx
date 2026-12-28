import { useLocale, LocaleAnchor } from '../../locale.jsx';
import { useEffect, useRef, useState } from 'react';
import { ArrowLeft, ArrowRight, BookOpen, Brain, Heart, HandHeart, Users, Leaf, GraduationCap, Handshake, Globe2, UserRound, Accessibility, HeartPulse, Home, Sprout, CheckCircle2, Lightbulb, Compass, BriefcaseBusiness, Pause, Play, Building2 } from 'lucide-react';
import { SiteHeader } from '../../components/layout/SiteHeader.jsx';
import { SiteFooter } from '../../components/layout/SiteFooter.jsx';
import styles from './AboutPage.module.css';
import tamilContent from '../../data/aboutContent.ta.json';
import englishContent from '../../data/aboutContent.json';
import { AboutDetails } from './AboutDetails.jsx';
import { useLocation } from 'react-router-dom';
import { useInView } from '../../hooks/useInView.js';
const asset = (name) => `/assets/images/About/${name}`;
const values = [
  ['Human Dignity', Users], ['Peace & Non-violence', Leaf], ['Compassion & Empathy', Heart], ['Integrity & Honesty', Handshake], ['Respect & Inclusion', Accessibility],
  ['Health & Wellbeing', HeartPulse], ['Knowledge & Lifelong Learning', BookOpen], ['Family & Social Responsibility', Home], ['Environmental Responsibility', Sprout], ['Service & Cooperation', HandHeart],
];
const missionIcons = [Brain, HeartPulse, Heart, Home, Compass, Heart, BookOpen, Leaf, Lightbulb, Sprout, HandHeart, Globe2];
const approaches = [['Inclusive Education', GraduationCap], ['Practical Learning', BookOpen], ['Lifelong Development', Sprout], ['Family & Community Participation', Users], ['Responsible Action', Globe2]];
const journey = [
  ['Healthy Individuals', 'Healthy Individuals.jpg', 'Wellbeing and growth for every person.'],
  ['Harmonious Families', 'Harmonious Families.jpg', 'Care, respect and responsibility at home.'],
  ['Responsible Communities', 'Responsible Communities.jpg', 'People learning, serving and growing together.'],
  ['Peaceful Humanity', 'Peaceful Humanity.jpg', 'A shared future shaped by peace and dignity.'],
];
const standIcons = [HeartPulse, Users, GraduationCap, BriefcaseBusiness, HandHeart, Sprout, Handshake];
const invitationAudiences = [['Individuals', UserRound], ['Families', Users], ['Students', GraduationCap], ['Teachers & Educators', BookOpen], ['Healthcare Professionals', HeartPulse], ['Institutions & Organisations', Building2], ['Volunteers & Well-wishers', HandHeart]];

function Reveal({ children, className = '' }) {
  const ref = useInView();
  return <div ref={ref} className={`${styles.reveal} ${className}`}>{children}</div>;
}
function SectionTitle({ label, title, light = false }) {
  return <div className={`${styles.sectionTitle} ${light ? styles.light : ''}`}><p className={styles.eyebrow}>{label}</p><h2>{title}</h2></div>;
}

function MissionSlider({ missionAims }) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [transition, setTransition] = useState(null);
  const [hovered, setHovered] = useState(false);
  const [focusWithin, setFocusWithin] = useState(false);
  const [manuallyPaused, setManuallyPaused] = useState(false);
  const [tabHidden, setTabHidden] = useState(() => document.visibilityState !== 'visible');
  const [reducedMotion, setReducedMotion] = useState(() => window.matchMedia('(prefers-reduced-motion: reduce)').matches);
  const paused = hovered || focusWithin || manuallyPaused || tabHidden;
  useEffect(() => {
    const visibility = () => setTabHidden(document.visibilityState !== 'visible');
    const media = window.matchMedia('(prefers-reduced-motion: reduce)');
    const motionChange = (event) => setReducedMotion(event.matches);
    document.addEventListener('visibilitychange', visibility);
    media.addEventListener?.('change', motionChange);
    return () => { document.removeEventListener('visibilitychange', visibility); media.removeEventListener?.('change', motionChange); };
  }, []);
  useEffect(() => {
    if (reducedMotion || paused || transition) return undefined;
    const timer = window.setTimeout(() => setTransition({ from: activeIndex, to: (activeIndex + 1) % missionAims.length }), 3000);
    return () => window.clearTimeout(timer);
  }, [activeIndex, paused, reducedMotion, transition]);
  useEffect(() => {
    if (!transition) return undefined;
    if (paused || reducedMotion) { setTransition(null); return undefined; }
    const timer = window.setTimeout(() => { setActiveIndex(transition.to); setTransition(null); }, 420);
    return () => window.clearTimeout(timer);
  }, [paused, reducedMotion, transition]);
  const displayIndex = transition?.to ?? activeIndex;
  const renderPoint = (index, phase) => {
    const Icon = missionIcons[index];
    return <div key={`${index}-${phase}`} className={`${styles.missionContent} ${phase === 'incoming' ? styles.missionIncoming : phase === 'outgoing' ? styles.missionOutgoing : ''}`} aria-hidden={phase === 'outgoing'}><span className={styles.missionNumber}>{String(index + 1).padStart(2, '0')}</span><span className={styles.missionIcon}><Icon aria-hidden="true"/></span><p>{missionAims[index]}</p></div>;
  };
  return <section className={styles.missionAims} aria-label="Our Mission in Action"><div className={styles.container}>
    <SectionTitle label="Our Mission in Action" title="Learning for every part of life" />
    {reducedMotion ? <ol className={styles.missionReducedList}>{missionAims.map((point, index) => <li key={point}><span>{String(index + 1).padStart(2, '0')}</span>{point}</li>)}</ol> : <>
      <div className={styles.missionStage} tabIndex={0} onMouseEnter={() => setHovered(true)} onMouseLeave={() => setHovered(false)} onFocusCapture={() => setFocusWithin(true)} onBlurCapture={(event) => { if (!event.currentTarget.contains(event.relatedTarget)) setFocusWithin(false); }} aria-live="polite">
        <div className={styles.missionViewport}>{transition ? <>{renderPoint(transition.from, 'outgoing')}{renderPoint(transition.to, 'incoming')}</> : renderPoint(activeIndex, 'current')}</div>
        <div className={styles.missionStageBottom}><span className={styles.missionCount}>{String(displayIndex + 1).padStart(2, '0')} / 12</span><div className={styles.missionProgress} role="img" aria-label={`Mission ${String(displayIndex + 1).padStart(2, '0')} of 12`}>{missionAims.map((aim, index) => <span key={aim} className={index === displayIndex ? styles.missionProgressActive : ''}/>)}</div></div>
      </div>
      <button className={styles.missionAutoplayToggle} type="button" aria-pressed={manuallyPaused} onClick={() => setManuallyPaused((value) => !value)}>{manuallyPaused ? <Play aria-hidden="true"/> : <Pause aria-hidden="true"/>}{manuallyPaused ? 'Resume automatic rotation' : 'Pause automatic rotation'}</button>
    </>}
  </div></section>;
}
function StandSlider({ section }) {
  const standStatements = section.lines.slice(1, 8);
  const [activeIndex, setActiveIndex] = useState(0);
  const [transition, setTransition] = useState(null);
  const [hovered, setHovered] = useState(false);
  const [focusWithin, setFocusWithin] = useState(false);
  const [manuallyPaused, setManuallyPaused] = useState(false);
  const [tabHidden, setTabHidden] = useState(() => document.visibilityState !== 'visible');
  const [reducedMotion, setReducedMotion] = useState(() => window.matchMedia('(prefers-reduced-motion: reduce)').matches);
  const paused = hovered || focusWithin || manuallyPaused || tabHidden;
  useEffect(() => {
    const visibility = () => setTabHidden(document.visibilityState !== 'visible');
    const media = window.matchMedia('(prefers-reduced-motion: reduce)');
    const motionChange = (event) => setReducedMotion(event.matches);
    document.addEventListener('visibilitychange', visibility);
    media.addEventListener?.('change', motionChange);
    return () => { document.removeEventListener('visibilitychange', visibility); media.removeEventListener?.('change', motionChange); };
  }, []);
  useEffect(() => {
    if (reducedMotion || paused || transition) return undefined;
    const timer = window.setTimeout(() => setTransition({ from: activeIndex, to: (activeIndex + 1) % standStatements.length }), 3000);
    return () => window.clearTimeout(timer);
  }, [activeIndex, paused, reducedMotion, transition]);
  useEffect(() => {
    if (!transition) return undefined;
    if (paused || reducedMotion) { setTransition(null); return undefined; }
    const timer = window.setTimeout(() => { setActiveIndex(transition.to); setTransition(null); }, 420);
    return () => window.clearTimeout(timer);
  }, [paused, reducedMotion, transition]);
  const displayIndex = transition?.to ?? activeIndex;
  const renderPoint = (index, phase) => {
    const Icon = standIcons[index];
    return <div key={`${index}-${phase}`} className={`${styles.aboutStandContent} ${phase === 'incoming' ? styles.aboutStandIncoming : phase === 'outgoing' ? styles.aboutStandOutgoing : ''}`} aria-hidden={phase === 'outgoing'}><span className={styles.aboutStandNumber}>{String(index + 1).padStart(2, '0')}</span><span className={styles.aboutStandIcon}><Icon aria-hidden="true"/></span><p>{standStatements[index]}</p></div>;
  };
  return <div className={styles.aboutStandSlider} aria-label={section.title}>
    {reducedMotion ? <ol className={styles.aboutStandReducedList}>{standStatements.map((statement, index) => <li key={statement}><span>{String(index + 1).padStart(2, '0')}</span>{statement}</li>)}</ol> : <>
      <div className={styles.aboutStandCard} tabIndex={0} onMouseEnter={() => setHovered(true)} onMouseLeave={() => setHovered(false)} onFocusCapture={() => setFocusWithin(true)} onBlurCapture={(event) => { if (!event.currentTarget.contains(event.relatedTarget)) setFocusWithin(false); }} aria-live="polite">
        <div className={styles.aboutStandViewport}>{transition ? <>{renderPoint(transition.from, 'outgoing')}{renderPoint(transition.to, 'incoming')}</> : renderPoint(activeIndex, 'current')}</div>
        <div className={styles.aboutStandBottom}><span className={styles.aboutStandCount}>{String(displayIndex + 1).padStart(2, '0')} / 07</span><div className={styles.aboutStandProgress} role="img" aria-label={`Statement ${String(displayIndex + 1).padStart(2, '0')} of 07`}>{standStatements.map((statement, index) => <span key={statement} className={index === displayIndex ? styles.aboutStandProgressActive : ''}/>)}</div></div>
      </div>
      <button className={styles.aboutStandToggle} type="button" aria-pressed={manuallyPaused} onClick={() => setManuallyPaused((value) => !value)}>{manuallyPaused ? <Play aria-hidden="true"/> : <Pause aria-hidden="true"/>}{manuallyPaused ? 'Resume automatic rotation' : 'Pause automatic rotation'}</button>
    </>}
  </div>;
}
export function AboutPage() {
  const { language } = useLocale();
  const tamil = language === 'ta';
  const aboutContent = tamil ? tamilContent : englishContent;
  const valueDetails = aboutContent.visionMission[4].lines.slice(1).filter((_, i) => i % 2 === 1);
  const missionAims = aboutContent.visionMission[1].lines.slice(3);
  const commitments = aboutContent.visionMission[5].lines.slice(1);

const { hash, key } = useLocation();

useEffect(() => {
  const frame = requestAnimationFrame(() => {
    if (!hash) {
      window.scrollTo({
        top: 0,
        behavior: 'instant',
      });
      return;
    }

    const section = document.getElementById(
      decodeURIComponent(hash.slice(1))
    );

    section?.scrollIntoView({
      behavior: window.matchMedia(
        '(prefers-reduced-motion: reduce)'
      ).matches ? 'instant' : 'smooth',
      block: 'start',
    });
  });

  return () => cancelAnimationFrame(frame);
}, [hash, key]);

  useEffect(() => {
    const oldTitle = document.title;
    document.title = 'About Us | LIVE IN PEACE GLOBAL';
    return () => { document.title = oldTitle; };
  }, []);
  return <div className={styles.page} id="about-top">
    <a className="skip-link" href="#about-main">Skip to main content</a>
    <SiteHeader />
    <main id="about-main">
      <section data-hero="scenic" className={styles.hero} aria-labelledby="about-hero-title">
        <div className={`${styles.heroInner} hero-entrance`}>
          <p className={styles.heroEyebrow}>About LIVE IN PEACE</p>
          <h1 id="about-hero-title">{tamil ? <>மனிதகுலத்தின் சிறந்த எதிர்காலம் நம்மிடமிருந்தே <em>தொடங்குகிறது!</em></> : <>Building a Better Humanity <em>Begins With Us.</em></>}</h1>
          <p data-hero-lead="" className={styles.heroTagline}>Learn Peace <span>•</span> Live Peace <span>•</span> Share Peace</p>
          <div className={styles.heroActions}><a className={styles.goldButton} href="#purpose">Explore Our Purpose <ArrowRight size={18}/></a><LocaleAnchor className={styles.outlineButton} href="/#join">Join LIVE IN PEACE <ArrowRight size={17}/></LocaleAnchor></div>
        </div>
      </section>

      <section className={styles.identity} id="purpose">
        <div className={styles.identityGrid}>
          <Reveal className={styles.identityPhoto}><img src={asset('whoweare.jpg')} width="4380" height="2920" alt="People sharing ideas and learning together outdoors" loading="lazy" /></Reveal>
          <Reveal className={styles.identityCopy}><p className={styles.eyebrow}>Our Identity</p><h2>Who We Are</h2><p>LIVE IN PEACE is an inclusive lifelong human-development education and community initiative that brings individuals, families, educators, institutions and communities together to encourage healthy, responsible and peaceful living.</p><p>Through lifelong education, practical learning and community participation, we encourage healthy living, emotional wellbeing, human values, responsible relationships and social harmony.</p></Reveal>
        </div>
      </section>

      <section
  className={styles.why}
  id="why-live-in-peace"
>
        <div className={styles.container}><SectionTitle label={tamil ? 'ஏன் LIVE IN PEACE?' : 'Why LIVE IN PEACE?'} title="Peaceful living grows through every part of life"/><div className={styles.restoredCopy}>{aboutContent.why[0].lines.map(line => <p key={line}>{line}</p>)}</div>
          <div className={styles.journey}>{journey.map(([title, image, text], i) => <Reveal className={styles.journeyItem} key={title}><article className={styles.journeyCard}><div className={styles.journeyImage}><img src={asset(image)} alt="" loading="lazy" width="2121" height="1414" /></div><div className={styles.journeyText}><h3>{title}</h3><p>{text}</p></div></article>{i < journey.length - 1 && <ArrowRight className={styles.journeyArrow} aria-hidden="true"/>}</Reveal>)}</div>
        </div>
      </section>

      <AboutDetails tamil={tamil} content={aboutContent} />

      <section className={styles.vision} id="vision"><div className={styles.visionStatement}><p className={styles.eyebrow}>{aboutContent.visionMission[0].title}</p><h2>{tamil ? aboutContent.visionMission[0].lines[0] : <>One Humanity.<br/>One Shared Future.</>}</h2>{aboutContent.visionMission[0].lines.slice(1).map(line => <p key={line}>{line}</p>)}</div><div className={styles.mission}><p className={styles.eyebrow}>{aboutContent.visionMission[1].title}</p><h2>{tamil ? aboutContent.visionMission[1].lines[0] : 'Making Human Development a Lifelong Learning Journey'}</h2><p>{aboutContent.visionMission[1].lines[1]}</p></div></section>

      <MissionSlider missionAims={missionAims} />

      <section className={styles.purpose} aria-labelledby="about-purpose-title"><div className={styles.purposeInner}><p className={styles.eyebrow}>{aboutContent.visionMission[2].title}</p><h2 id="about-purpose-title">Education for a meaningful, healthy and peaceful life</h2><div className={styles.purposeDivider} aria-hidden="true"><span/><Leaf/><span/></div><Reveal className={styles.purposePanel}><div className={styles.purposeRow}><span className={styles.purposeIcon}><BookOpen aria-hidden="true"/></span><p>{aboutContent.visionMission[2].lines[0]}</p></div><div className={styles.purposeRow}><span className={styles.purposeIcon}><Sprout aria-hidden="true"/></span><p>{aboutContent.visionMission[2].lines[1]}</p></div><div className={styles.purposeRow}><span className={styles.purposeIcon}><Globe2 aria-hidden="true"/></span><p>{aboutContent.visionMission[2].lines[2]}</p></div></Reveal></div></section>

      <section className={styles.valuesSection}><div className={styles.container}><SectionTitle label={aboutContent.visionMission[4].title} title="Values that guide how we live and learn"/><p className={styles.valuesIntro}>These values guide our thinking, learning, decisions, relationships and actions.</p><div className={styles.valueGrid}>{values.map(([name, Icon], index) => <Reveal key={name}><article className={styles.valueCard}><Icon aria-hidden="true"/><h3>{aboutContent.visionMission[4].lines[1 + index * 2].replace(/^\d+\. /, "")}</h3><p>{valueDetails[index]}</p></article></Reveal>)}</div></div></section>

      <section className={styles.philosophy}>
        <div className={`${styles.philosophyImage} ${styles.philosophyTemple}`}><img src={asset('Tamil Heritage.jpg')} alt="Tamil heritage temple" loading="lazy" width="1280" height="850" /></div>
        <div className={styles.philosophyShade}><p className={styles.eyebrow}>{aboutContent.visionMission[3].title}</p><h2>Rooted in Tamil Heritage. Enriched by Indian Wisdom.<br className={styles.desktopBreak}/> Guided by Modern Knowledge. Dedicated to Humanity.</h2></div>
        <div className={`${styles.philosophyImage} ${styles.philosophyBooks}`}><img src={asset('Knowledge & Wisdom.jpg')} alt="Books representing knowledge and wisdom" loading="lazy" width="1200" height="747" /></div>
      </section>

      <div className={`${styles.container} ${styles.restoredCopy}`}>{aboutContent.visionMission[3].lines.slice(1).map(line => <p key={line}>{line}</p>)}</div>

      <section className={styles.approach} style={{ backgroundImage: `linear-gradient(rgba(255,255,255,.95),rgba(255,255,255,.95)),url("${asset('Knowledge & Wisdom.jpg')}")` }}><div className={styles.container}><SectionTitle label="Our Approach" title="Learning that leads to meaningful action"/><div className={styles.approachGrid}>{approaches.map(([name, Icon]) => <Reveal key={name}><article className={styles.approachCard}><Icon aria-hidden="true"/><h3>{name}</h3></article></Reveal>)}</div></div></section>

      <section className={styles.commitments} id="commitment"><div className={styles.container}><SectionTitle label={aboutContent.visionMission[5].title} title="A responsible foundation for participation"/><div className={styles.commitmentGrid}>{commitments.map((item) => <p key={item}><CheckCircle2 aria-hidden="true"/>{item}</p>)}</div></div></section>

      <section className={styles.invitation}><div className={styles.invitationInner}><p className={styles.eyebrow}>{aboutContent.visionMission[6].title}</p><h2>A healthier, kinder and more peaceful world grows together</h2><StandSlider section={aboutContent.visionMission[6]} /><p className={styles.collective}>{aboutContent.visionMission[6].lines.at(-1)}</p><div className={styles.invitationCall}><h3>A universal invitation</h3><div className={styles.invitationDivider} aria-hidden="true"><span/><Leaf/><span/></div><Reveal className={styles.invitationRibbon}>
  <svg className={styles.invitationRibbonLine} viewBox="0 0 1120 64" preserveAspectRatio="none" aria-hidden="true">
    <path d="M80 32 Q160 16 240 32 T400 32 T560 32 T720 32 T880 32 T1040 32"/>
    <path className={styles.invitationRibbonGlint} d="M80 32 Q160 16 240 32 T400 32 T560 32 T720 32 T880 32 T1040 32"/>
  </svg>
  <div className={styles.invitationAudienceList}>
    {invitationAudiences.map(([label, Icon]) => (
      <div className={styles.invitationAudience} key={label}>
        <span className={styles.invitationAudienceIcon}><Icon aria-hidden="true"/></span>
        <span className={styles.invitationAudienceLabel}>{label}</span>
      </div>
    ))}
  </div>
</Reveal><Reveal className={styles.invitationEditorial}><div>{aboutContent.visionMission[7].lines.slice(0,3).map(line => <p key={line}>{line}</p>)}</div></Reveal><Reveal className={styles.invitationQuote}><span aria-hidden="true">“</span><blockquote>A peaceful world is not built by words alone. It grows through the knowledge we share, the values we practise, the people we respect and the positive actions we take every day.</blockquote><span aria-hidden="true">”</span></Reveal></div></div></section>

      <section className={styles.cta} id="join"><div className={styles.ctaInner}><div className={styles.ctaIntro}><p className={styles.eyebrow}>Be Part of the Movement</p><h2>A Better Future Is a Shared Responsibility</h2></div><div className={styles.ctaCards}>{[['Become a Member', UserRound], ['Volunteer', HandHeart], ['Become an Educator', GraduationCap], ['Partner With Us', Handshake]].map(([label, Icon]) => <LocaleAnchor key={label} href="/#join" className={styles.ctaCard}><Icon aria-hidden="true"/><span>{label}</span><ArrowRight className={styles.ctaArrow} aria-hidden="true"/></LocaleAnchor>)}</div></div></section>
    </main>
    <SiteFooter />
  </div>;
}
