import { Reveal, RevealImage } from '../../components/common/Reveal.jsx';
import { PrimaryHeading } from '../../components/common/SectionHeading.jsx';
import { useLocale, LocaleAnchor } from '../../locale.jsx';
import { useEffect, useLayoutEffect } from 'react';
import { ArrowRight, BookOpen, CalendarDays, Check, Compass, Globe2, HandHeart, Heart, HeartPulse, Leaf, Lightbulb, LockKeyhole, MessageCircle, Monitor, Network, ShieldCheck, Sprout, Star, Target, UsersRound, UserRoundCheck, Megaphone, ClipboardList, GraduationCap, Building2 } from 'lucide-react';
import { useLocation } from 'react-router-dom';
import { SiteHeader } from '../../components/layout/SiteHeader.jsx';
import { SiteFooter } from '../../components/layout/SiteFooter.jsx';
import { volunteerContent } from './volunteerContent.js';
import s from './VolunteerNetworkPage.module.css';

const base = '/assets/images/Program/Volunteer-network/';
const contributionIcons = [BookOpen,GraduationCap,HeartPulse,UsersRound,Leaf,Monitor,Megaphone,ClipboardList,HandHeart,Network];
const modelIcons = [CalendarDays,Network,Star,UsersRound,Monitor,Target];
const environmentIcons = [GraduationCap,Building2,UsersRound,Network,Compass,BookOpen,Heart,Building2,Leaf,Monitor,Globe2];
const conductIcons = [Heart,Globe2,ShieldCheck,Check,LockKeyhole,ShieldCheck,ClipboardList,Network,Megaphone,Target,UserRoundCheck,ShieldCheck,BookOpen];
const safeguardIcons = [UserRoundCheck,ShieldCheck,HandHeart,UsersRound,LockKeyhole,MessageCircle,Check,Megaphone,Heart];
const appreciationIcons = [Check,BookOpen,Star,MessageCircle,UsersRound,ClipboardList];
const impactIcons = [UsersRound,CalendarDays,Network,Leaf,BookOpen,Sprout,Lightbulb,MessageCircle,HandHeart];
const wellbeingIcons = [ShieldCheck,CalendarDays,Heart,MessageCircle,UsersRound,LockKeyhole,HandHeart,Compass];

function Photo({ as: Image = 'img', file, alt = '', className = '', eager = false }) {
  return <Image className={className} src={base + file} alt={alt} loading={eager ? 'eager' : 'lazy'} fetchPriority={eager ? 'high' : 'auto'} decoding="async"/>;
}
function Heading({ titleTag: Title = 'h2',  title, intro, eyebrow }) {
  return <header className={s.heading}>{eyebrow && <p className={s.eyebrow}>{eyebrow}</p>}<Title>{title}</Title>{intro && <p>{intro}</p>}</header>;
}
function Checks({ items, icons = [] }) {
  return <ul className={s.checks}>{items.map((item,i)=>{const Icon=icons[i]||Check;return <li key={`${i}-${item}`}><Icon aria-hidden="true"/>{item}</li>;})}</ul>;
}
function Steps({ items }) {
  return <ol className={s.steps}>{items.map((item,i)=><li key={Array.isArray(item)?item[0]:item}><b>{String(i+1).padStart(2,'0')}</b>{Array.isArray(item)?<span><strong>{item[0]}</strong><small>{item[1]}</small></span>:<span>{item}</span>}</li>)}</ol>;
}

export function VolunteerNetworkPage() {
  const { language } = useLocale();
  const c=volunteerContent[language];
  const {key,hash}=useLocation();
  useLayoutEffect(()=>{if(!hash)window.scrollTo({top:0,left:0,behavior:'instant'});},[key,hash]);
  useEffect(()=>{
    const oldTitle=document.title;
    const tags=['meta[name="description"]','meta[property="og:title"]','meta[property="og:description"]'].map(sel=>document.querySelector(sel));
    const oldValues=tags.map(tag=>tag?.content);
    document.title=c.title;
    tags[0]?.setAttribute('content',c.description);tags[1]?.setAttribute('content',c.title);tags[2]?.setAttribute('content',c.description);
    return()=>{document.title=oldTitle;tags.forEach((tag,i)=>{if(tag&&oldValues[i])tag.setAttribute('content',oldValues[i]);});};
  },[c]);

  return <div className={s.shell} lang={c.lang}>
    <a className="skip-link" href="#volunteer-main">{language==='ta'?'முக்கிய உள்ளடக்கத்திற்குச் செல்லவும்':'Skip to main content'}</a>
    <SiteHeader />
    <main id="volunteer-main" className={s.page}>
      <section data-hero="story" className={s.hero} aria-labelledby="volunteer-title"><Photo file="Hero-image.png" alt="Community volunteers sharing knowledge and supporting one another" className={s.heroImage} eager/><div data-hero-shade="" className={s.heroShade}/><div className={s.heroContent + ' hero-entrance'}><p className={s.heroEyebrow}>LIVE IN PEACE · {language==='ta'?'தன்னார்வலர் வலையமைப்பு':'Volunteer Network'}</p><h1 id="volunteer-title">{c.heroTitle}</h1><span className={s.goldRule}/><p>{c.heroBody}</p><div className={s.actions}><LocaleAnchor className={s.goldButton + ' motion-cta'} href="#volunteer-steps">{c.actions[0]}<ArrowRight size={16} aria-hidden="true"/></LocaleAnchor><a className={s.outlineButton + ' motion-cta'} href="#opportunities">{c.actions[1]}<ArrowRight size={16} aria-hidden="true"/></a><a className={s.outlineButton + ' motion-cta'} href="#team">{c.actions[2]}<ArrowRight size={16} aria-hidden="true"/></a></div></div><div className={s.heroEdge}/></section>

      <section className={s.section}><div className={s.container}><div className={s.aboutGrid}><div><Heading titleTag={PrimaryHeading} title={c.aboutTitle}/><p className={s.prose}>{c.heroMore}</p><p className={s.prose}>{c.heroInvite}</p><p className={s.prose}>{c.heroMessage}</p>{c.about.map(p=><p className={s.prose} key={p}>{p}</p>)}<h3 className={s.minor}>{language==='ta'?'தன்னார்வலர்கள் ஆதரவளிக்கக்கூடியவை:':'Volunteers may support activities such as:'}</h3><Checks items={c.contributionAreas} icons={contributionIcons}/></div><Photo as={RevealImage} file="about-volunteer.jpg" alt="Volunteers learning and planning a community activity" className={s.aboutPhoto}/></div><p className={s.notice}><ShieldCheck aria-hidden="true"/>{c.volunteerLimit}</p></div></section>

      <section className={`${s.section} ${s.ivory}`}><div className={s.container}><Heading title={c.whyTitle} intro={c.whyIntro}/><Reveal variant="body" className={s.twoCols}><Checks items={c.whyItems.slice(0,5)}/><Checks items={c.whyItems.slice(5)}/></Reveal><p className={s.note}>{c.whyEnd}</p></div></section>

      <section className={s.section}><div className={s.container}><Heading title={c.eligibilityTitle} intro={c.eligibilityIntro}/><Reveal variant="group" className={s.eligibilityGrid}>{c.eligibility.map(([title,file])=><article key={title}><Photo file={file} alt="Illustrative portrait representing a potential volunteer"/><h3>{title}</h3></article>)}</Reveal><p className={s.note}>{c.eligibilityNote}</p></div></section>

      <section className={`${s.section} ${s.ivory}`} id="opportunities"><div className={s.container}><Heading title={c.waysTitle} intro={c.waysIntro}/><Reveal variant="group" className={s.opportunityGrid}>{c.ways.map(([title,file,details],i)=>{const Icon=[BookOpen,HandHeart,HeartPulse,UsersRound,Leaf,Monitor,Megaphone,ClipboardList][i];return <article key={title}><div className={s.opportunityPhoto}><Photo file={file} alt=""/></div><div className={s.opportunityBody}><span><Icon aria-hidden="true"/></span><h3>{title}</h3><Checks items={details}/></div></article>;})}</Reveal><p className={s.notice}><ShieldCheck aria-hidden="true"/>{c.waysNote}</p></div></section>

      <section className={s.section}><div className={s.container}><Heading title={c.modelsTitle} intro={c.modelsIntro}/><Reveal variant="group" className={s.modelGrid}>{c.models.map(([title,body],i)=>{const Icon=modelIcons[i];return <article key={title}><Icon aria-hidden="true"/><h3>{title}</h3><p>{body}</p></article>;})}</Reveal><p className={s.note}>{c.modelsNote}</p></div></section>

      <section className={`${s.section} ${s.ivory}`}><div className={s.container}><Heading title={c.serveTitle} intro={c.serveIntro}/><Reveal variant="body" className={s.environmentGrid}>{c.environments.map((item,i)=>{const Icon=environmentIcons[i];return <article key={item}><Icon aria-hidden="true"/><h3>{item}</h3></article>;})}</Reveal><p className={s.note}>{c.serveNote}</p></div></section>

      <section className={s.section} id="volunteer-steps"><div className={s.container}><Heading title={c.joinTitle} intro={c.joinIntro}/><h3 className={s.minor}>{c.joinLabel}</h3><ol className={s.joinTimeline}>{c.joinSteps.map(([title,body],i)=><li key={title}><span>{i+1}</span><div><h3>{title}</h3><p>{body}</p></div></li>)}</ol><p className={s.notice}><ShieldCheck aria-hidden="true"/>{c.joinNote}</p><LocaleAnchor className={s.goldButton + ' motion-cta'} href="/get-involved#involved-enquiry">{c.actions[0]}<ArrowRight size={16} aria-hidden="true"/></LocaleAnchor></div></section>

      <section className={`${s.section} ${s.ivory}`}><div className={s.container}><Heading title={c.orientationTitle} intro={c.orientationIntro}/><div className={s.orientation}><div className={s.orientationMark}><BookOpen aria-hidden="true"/><strong>{language==='ta'?'அறிமுகப் பயிற்சி':'Orientation'}</strong></div><Checks items={c.orientation}/></div><p className={s.notice}><ShieldCheck aria-hidden="true"/>{c.orientationEnd}</p></div></section>

      <section className={s.section}><div className={s.container}><Heading title={c.structureTitle} intro={c.structureIntro}/><ol className={s.hierarchy}>{c.structure.map(([title,body],i)=><li key={title} style={{'--level':i}}><span><UsersRound aria-hidden="true"/></span><div><h3>{title}</h3><p>{body}</p></div></li>)}</ol><p className={s.notice}><ShieldCheck aria-hidden="true"/>{c.structureNote}</p></div></section>

      <section className={`${s.section} ${s.ivory}`}><div className={s.container}><Heading title={c.conductTitle} intro={c.conductIntro}/><div className={s.twoCols}><Checks items={c.conduct.slice(0,7)} icons={conductIcons}/><Checks items={c.conduct.slice(7)} icons={conductIcons.slice(7)}/></div><p className={s.notice}><ShieldCheck aria-hidden="true"/>{c.conductEnd}</p></div></section>

      <section className={`${s.section} ${s.safeguard}`}><div className={s.container}><Heading title={c.safeguardTitle} intro={c.safeguardIntro}/><div className={s.safeguardGrid}>{c.safeguarding.map((item,i)=>{const Icon=safeguardIcons[i];return <article key={item}><Icon aria-hidden="true"/><p>{item}</p></article>;})}</div><p className={s.notice}><ShieldCheck aria-hidden="true"/>{c.safeguardEnd}</p></div></section>

      <section className={s.section}><div className={s.container}><Heading title={c.recognitionTitle} intro={c.recognitionIntro}/><Reveal variant="body" className={s.recognitionGrid}>{c.recognition.map((item,i)=>{const Icon=appreciationIcons[i];return <article key={item}><Icon aria-hidden="true"/><h3>{item}</h3></article>;})}</Reveal><p className={s.notice}><ShieldCheck aria-hidden="true"/>{c.recognitionEnd}</p></div></section>

      <section className={`${s.section} ${s.ivory}`}><div className={s.container}><Heading title={c.impactTitle} intro={c.impactIntro}/><Reveal variant="group" className={s.impactGrid}>{c.impact.map((item,i)=>{const Icon=impactIcons[i];return <article key={item}><Icon aria-hidden="true"/><h3>{item}</h3></article>;})}</Reveal><p className={s.note}>{c.impactEnd}</p></div></section>

      <section className={s.section}><div className={s.container}><Heading title={c.wellbeingTitle} intro={c.wellbeingIntro}/><Reveal variant="body" className={s.wellbeingGrid}>{c.wellbeing.map((item,i)=>{const Icon=wellbeingIcons[i];return <article key={item}><Icon aria-hidden="true"/><h3>{item}</h3></article>;})}</Reveal><p className={s.note}>{c.wellbeingEnd}</p></div></section>

      <section className={`${s.section} ${s.ivory}`} id="team"><div className={s.container}><Heading title={c.teamTitle} intro={c.teamIntro}/><Steps items={c.teamSteps}/><p className={s.notice}><ShieldCheck aria-hidden="true"/>{c.teamNote}</p><LocaleAnchor className={s.goldButton + ' motion-cta'} href="/get-involved#involved-enquiry">{c.actions[2]}<ArrowRight size={16} aria-hidden="true"/></LocaleAnchor></div></section>

      <section className={s.closing}><Photo file="closing-cta.jpg" alt="A multigenerational group standing together and looking toward the horizon"/><div className={s.closingShade}/><div className={s.closingContent}><p className={s.heroEyebrow}>LIVE IN PEACE · {language==='ta'?'தன்னார்வலர் வலையமைப்பு':'Volunteer Network'}</p><h2>{c.closingTitle}</h2>{c.closingLines.map(line=><p key={line}>{line}</p>)}<strong>{c.closingTagline}</strong><p className={s.closingMotto}>{c.motto}</p><div className={s.actions}><LocaleAnchor className={s.goldButton + ' motion-cta'} href="#volunteer-steps">{c.actions[0]}<ArrowRight size={16} aria-hidden="true"/></LocaleAnchor><a className={s.outlineButton + ' motion-cta'} href="#team">{c.actions[2]}<ArrowRight size={16} aria-hidden="true"/></a><a className={s.outlineButton + ' motion-cta'} href="#opportunities">{c.actions[1]}<ArrowRight size={16} aria-hidden="true"/></a></div></div></section>
    </main><SiteFooter/>
  </div>;
}
