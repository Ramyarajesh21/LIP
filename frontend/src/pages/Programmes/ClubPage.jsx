import { Reveal, RevealImage } from '../../components/common/Reveal.jsx';
import { PrimaryHeading } from '../../components/common/SectionHeading.jsx';
import { useLocale, LocaleAnchor } from '../../locale.jsx';
import { useEffect, useLayoutEffect } from 'react';
import { ArrowRight, BookOpen, Brain, CalendarDays, Check, Compass, HandHeart, Heart, HeartPulse, Leaf, Lightbulb, MessageCircle, Network, ShieldCheck, Sprout, Target, UsersRound } from 'lucide-react';
import { useLocation } from 'react-router-dom';
import { SiteHeader } from '../../components/layout/SiteHeader.jsx';
import { SiteFooter } from '../../components/layout/SiteFooter.jsx';
import { clubContent } from './clubContent.js';
import s from './ClubPage.module.css';

const base = '/assets/images/Program/Live-in-peace-club/';
const dimensionIcons = [HeartPulse, Brain, Heart, MessageCircle, UsersRound, ShieldCheck, Lightbulb, HandHeart, Sprout, Network];
const activityImages = ['weekly-learning.jpg','discussion.jpg','nutrition.jpg','family-wellbeing.jpg','reading.jpg','leadership.jpg','tree-planting.jpg','cleanliness.jpg','heritage.jpg','intergenerational.jpg','peace-nonviolence.jpg'];
const volunteerImages = ['Learning-Facilitator.jpg','Club-coordinator.jpg','youth.jpg','nutrition.jpg','tree-planting.jpg','reading.jpg','heritage.jpg','Documentation-Coordinator.jpg','community.jpg'];

function Photo({ as: Image = 'img', file, alt = '', className = '', eager = false }) {
  return <Image className={className} src={base + file} alt={alt} loading={eager ? 'eager' : 'lazy'} fetchPriority={eager ? 'high' : 'auto'} decoding="async" />;
}
function Heading({ titleTag: Title = 'h2',  eyebrow, title, intro, light = false }) {
  return <header className={`${s.heading}${light ? ` ${s.light}` : ''}`}><p className={s.eyebrow}>{eyebrow}</p><Title>{title}</Title>{intro && <p className={s.headingIntro}>{intro}</p>}</header>;
}
function List({ items, numbered = false }) {
  const Tag = numbered ? 'ol' : 'ul';
  return <Tag className={numbered ? s.steps : s.checkList}>{items.map((item, i) => <li key={`${i}-${item}`}>{numbered ? <b>{String(i + 1).padStart(2, '0')}</b> : <Check aria-hidden="true" />}{item}</li>)}</Tag>;
}

export function ClubPage() {
  const { key, hash } = useLocation();
  const { language } = useLocale();
  const c = clubContent[language];
  useLayoutEffect(() => { if (!hash) window.scrollTo({ top: 0, left: 0, behavior: 'instant' }); }, [key, hash]);
  useEffect(() => {
    const prevTitle = document.title;
    const meta = document.querySelector('meta[name="description"]');
    const prevDescription = meta?.content;
    const ogTitle = document.querySelector('meta[property="og:title"]');
    const prevOgTitle = ogTitle?.content;
    const ogDescription = document.querySelector('meta[property="og:description"]');
    const prevOgDescription = ogDescription?.content;
    document.title = c.seoTitle;
    meta?.setAttribute('content', c.description);
    ogTitle?.setAttribute('content', c.seoTitle);
    ogDescription?.setAttribute('content', c.description);
    return () => {
      document.title = prevTitle;
      if (prevDescription) meta?.setAttribute('content', prevDescription);
      if (prevOgTitle) ogTitle?.setAttribute('content', prevOgTitle);
      if (prevOgDescription) ogDescription?.setAttribute('content', prevOgDescription);
    };
  }, [c]);
  const actionHref = (i) => ['#membership', '#start', '/programmes/volunteers'][i];

  return <div className={s.shell} lang={c.lang}>
    <a className="skip-link" href="#club-main">{language === 'ta' ? 'முக்கிய உள்ளடக்கத்திற்குச் செல்லவும்' : 'Skip to main content'}</a>
    <SiteHeader />
    <main id="club-main" className={s.page}>
      <section data-hero="story" className={s.hero} aria-labelledby="club-title">
        <Photo file="hero.png" className={s.heroImage} alt="A multigenerational group sharing a conversation outdoors" eager />
        <div data-hero-shade="" className={s.heroShade} />
        <div className={s.heroContent + ' hero-entrance'}><p className={s.heroEyebrow}>{c.eyebrow}</p><h1 id="club-title">{c.heroTitle}</h1><span className={s.goldRule} />
          <p>{c.heroBody}</p>
          <div className={s.actions}>{c.actions.map((label, i) => <LocaleAnchor className={(i === 0 ? s.goldButton : s.outlineButton) + ' motion-cta'} key={label} href={actionHref(i)}>{label}<ArrowRight size={16} aria-hidden="true" /></LocaleAnchor>)}</div>
        </div><div className={s.heroBottom} aria-hidden="true" />
      </section>

      <section className={s.section} aria-labelledby="about-title"><div className={s.container}>
        <div className={s.aboutGrid}><div><Heading titleTag={PrimaryHeading} eyebrow={c.eyebrow} title={c.aboutTitle} /><span className={s.rule} /><p className={s.prose}>{c.heroMore}</p>{c.about.map(x => <p className={s.prose} key={x}>{x}</p>)}</div><Photo as={RevealImage} file="membership.jpg" className={s.aboutPhoto} alt="Club participants learning together" /></div>
        <div className={s.subsection}><Heading title={c.settingsTitle} /><Reveal variant="group" className={s.settingGrid}>{c.settings.map((item, i) => { const Icon = [BookOpen,BookOpen,UsersRound,Network,Compass,UsersRound,Heart][i]; return <article key={item}><Icon aria-hidden="true"/><h3>{item}</h3></article>; })}</Reveal></div>
      </div></section>

      <section className={`${s.section} ${s.wash}`}><div className={s.container}>
        <Heading title={c.whyTitle} intro={c.whyLead} /><Reveal variant="body" className={s.objectiveGrid}><List items={c.objectives.slice(0,5)} /><List items={c.objectives.slice(5)} /></Reveal><p className={s.note}>{c.whyOutro}</p>
      </div></section>

      <section className={s.section}><div className={s.container}><Heading title={c.frameworkTitle} intro={c.frameworkIntro} />
        <Reveal variant="group" className={s.dimensionGrid}>{c.dimensions.map((item, i) => { const Icon = dimensionIcons[i]; return <article key={item}><span><Icon aria-hidden="true" /></span><h3>{item}</h3></article>; })}</Reveal>
      </div></section>

      <section className={`${s.section} ${s.wash}`}><div className={s.container}><Heading title={c.typesTitle} />
        <Reveal variant="group" className={s.typeGrid}>{c.types.map(([title, body, file]) => <article className={s.imageCard} key={title}><div className={s.cardPhoto}><Photo file={file} alt="" /></div><div className={s.cardCopy}><h3>{title}</h3><p>{body}</p></div></article>)}</Reveal><p className={s.note}>{c.typesNote}</p>
      </div></section>

      <section className={s.section}><div className={s.container}><Heading title={c.functionTitle} intro={c.functionIntro} />
        <Reveal variant="body" className={s.activityGrid}>{c.activities.map((title, i) => <article className={s.activityCard} key={title}><div className={s.activityPhoto}><Photo file={activityImages[i]} alt="" /></div><h3>{title}</h3></article>)}</Reveal><p className={s.note}>{c.activityNote}</p>
      </div></section>

      <section className={`${s.section} ${s.greenWash}`}><div className={s.container}><Heading title={c.modelTitle} intro={c.modelIntro} />
        <ol className={s.timeline}>{c.model.map(([stage, time, body], i) => <li key={stage}><span className={s.timelineIcon}>{[UsersRound,BookOpen,Lightbulb,HandHeart,Target].map((Icon, n) => n === i ? <Icon key={stage} aria-hidden="true"/> : null)}</span><strong>{stage}</strong><b>{time}</b><p>{body}</p></li>)}</ol><p className={s.total}>{c.modelTotal}</p><p className={s.note}>{c.modelNote}</p>
      </div></section>

      <section className={s.section}><div className={s.container}><Heading title={c.rolesTitle} intro={c.rolesIntro} />
        <Reveal variant="group" className={s.roleGrid}>{c.roles.map(([title, body, file]) => <article key={title}><Photo file={file} alt=""/><div><h3>{title}</h3><p>{body}</p></div></article>)}</Reveal><p className={s.note}>{c.rolesNote}</p>
      </div></section>

      <section className={`${s.section} ${s.wash}`} id="start"><div className={s.container}><Heading title={c.startTitle} intro={c.startIntro} />
        <List items={c.startSteps} numbered /><p className={s.notice}><ShieldCheck aria-hidden="true"/><span>{c.startNotice}</span></p><LocaleAnchor className={s.goldButton + ' motion-cta'} href="/get-involved#involved-enquiry">{c.actions[1]}<ArrowRight size={16} aria-hidden="true"/></LocaleAnchor>
      </div></section>

      <section className={s.memberSection} id="membership"><div className={`${s.container} ${s.memberGrid}`}><Photo file="membership.jpg" alt="A participant smiling during a community learning session"/><div><Heading title={c.memberTitle} intro={c.memberIntro} /><List items={c.memberItems}/><p className={s.note}>{c.memberNote}</p><LocaleAnchor className={s.goldButton + ' motion-cta'} href="/join-membership">{c.actions[0]}<ArrowRight size={16} aria-hidden="true"/></LocaleAnchor></div></div></section>

      <section className={s.section}><div className={s.container}><Heading title={c.volunteerTitle} intro={c.volunteerIntro} />
        <Reveal variant="body" className={s.volunteerGrid}>{c.volunteerItems.map((title, i) => <article key={title}><Photo file={volunteerImages[i]} alt=""/><h3>{title}</h3></article>)}</Reveal><p className={s.note}>{c.volunteerNote}</p><LocaleAnchor className={s.outlineDark + ' motion-cta'} href="/programmes/volunteers">{c.actions[2]}<ArrowRight size={16} aria-hidden="true"/></LocaleAnchor>
      </div></section>

      <section className={`${s.section} ${s.greenWash}`}><div className={s.container}><Heading title={c.calendarTitle} intro={c.calendarIntro} />
        <div className={s.tableWrap}><table><thead><tr>{c.calendarHeads.map(x => <th key={x} scope="col">{x}</th>)}</tr></thead><tbody>{c.calendar.map(([period, activity], i) => <tr key={`${period}-${i}`}><th scope="row"><CalendarDays aria-hidden="true"/>{period}</th><td>{activity}</td></tr>)}</tbody></table></div><p className={s.note}>{c.calendarNote}</p>
      </div></section>

      <section className={`${s.section} ${s.wash}`}><div className={s.container}><Heading title={c.governanceTitle} intro={c.governanceIntro} /><h3 className={s.lead}>{c.governanceLead}</h3><div className={s.governanceGrid}><List items={c.governance.slice(0,5)}/><List items={c.governance.slice(5)}/></div><p className={s.note}>{c.governanceEnd}</p>
      </div></section>

      <section className={s.section}><div className={s.container}><Heading title={c.impactTitle} intro={c.impactIntro} /><Reveal variant="group" className={s.impactGrid}>{c.impact.map((item, i) => { const Icon = [UsersRound,CalendarDays,UsersRound,Check,Network,Leaf,MessageCircle,HandHeart,Target][i]; return <article key={item}><Icon aria-hidden="true"/><h3>{item}</h3></article>; })}</Reveal><p className={s.note}>{c.impactEnd}</p>
      </div></section>

      <section className={s.closing}><Photo file="closing-cta.jpg" alt="Community members looking toward a shared horizon"/><div className={s.closingShade}/><div className={s.closingContent}><p className={s.heroEyebrow}>{c.eyebrow}</p><h2>{c.promiseTitle}</h2>{c.promise.map(x => <p key={x}>{x}</p>)}<strong>{c.motto}</strong><div className={s.actions}>{c.actions.map((label, i) => <LocaleAnchor className={(i === 0 ? s.goldButton : s.outlineButton) + ' motion-cta'} key={label} href={actionHref(i)}>{i === 0 ? c.finalCta : label}<ArrowRight size={16} aria-hidden="true"/></LocaleAnchor>)}</div></div></section>
    </main><SiteFooter/>
  </div>;
}
