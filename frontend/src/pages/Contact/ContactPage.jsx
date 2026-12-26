import { useEffect, useState } from 'react';
import { ArrowRight, BookOpen, Building2, HeartPulse, HelpCircle, Leaf, LockKeyhole, MessageCircle, ShieldCheck, UsersRound, Video, HandHeart, Check, ChevronDown } from 'lucide-react';
import { SiteHeader } from '../../components/layout/SiteHeader.jsx';
import { SiteFooter } from '../../components/layout/SiteFooter.jsx';
import { contactContent } from './contactContent.js';
import s from './ContactPage.module.css';

const icons=[MessageCircle,UsersRound,HandHeart,BookOpen,UsersRound,Building2,HeartPulse,UsersRound,Video,ShieldCheck,LockKeyhole,HeartPulse];
export function ContactPage(){
 const [language,setLanguage]=useState(location.pathname.startsWith('/ta/')?'ta':'en');
 const c=contactContent[language];
 useEffect(()=>{const title=document.title;const meta=document.querySelector('meta[name="description"]');const description=meta?.content;document.title=c.title;document.documentElement.lang=c.lang;meta?.setAttribute('content',c.description);return()=>{document.title=title;document.documentElement.lang='en';if(meta&&description)meta.setAttribute('content',description);};},[c]);
 return <div className={s.contact} lang={c.lang}>
  <a className="skip-link" href="#contact-main">Skip to main content</a>
  <SiteHeader language={language} onLanguageChange={setLanguage}/>
  <main id="contact-main">
   <section className={s.hero}><img src="/assets/images/Get%20involved/Membership/membership-hero-photo.png" alt="LIVE IN PEACE community members sharing ideas" fetchPriority="high"/><div className={s.shade}/><div className={s.wrap}><p className={s.eyebrow}>LIVE IN PEACE · {language==='en'?'CONTACT':'தொடர்பு'}</p><h1>{c.heroTitle}</h1><h2>{c.heroLead}</h2><p>{c.heroBody}</p><p>{c.heroEnd}</p><strong>Learn Peace • Live Peace • Share Peace</strong><div className={s.actions}><a className={s.gold} href="#contact-form">{c.send}<ArrowRight size={17}/></a><a className={s.outline} href="#contact-topics">{c.explore}</a></div></div></section>
   <section className={s.section} id="contact-topics"><div className={s.wrap}><header className={s.heading}><h2>{c.helpTitle}</h2><p>{c.helpIntro}</p></header><div className={s.topics}>{c.subjects.map(([title,body],i)=>{const Icon=icons[i];return <article key={title}><Icon aria-hidden="true"/><h3>{title}</h3><p>{body}</p></article>;})}</div><p className={s.notice}><ShieldCheck aria-hidden="true"/>{c.officialNote}</p></div></section>
   <section className={`${s.section} ${s.tinted}`} id="contact-form"><div className={s.wrap}><header className={s.heading}><h2>{c.formTitle}</h2><p>{c.formIntro}</p></header><div className={s.warning}><LockKeyhole aria-hidden="true"/><p>{c.formWarning}</p></div><form className={s.form} onSubmit={e=>e.preventDefault()}><div className={s.fields}>{c.fields.map((label,i)=><label key={label}>{label}{i===5?<select disabled defaultValue=""><option>{language==='en'?'Select an enquiry topic':'விசாரணைத் தலைப்பைத் தேர்ந்தெடுக்கவும்'}</option>{c.subjects.map(([topic])=><option key={topic}>{topic}</option>)}</select>:i===7?<textarea disabled rows="5"/>:<input disabled type={i===1?'email':i===2?'tel':'text'}/>}</label>)}</div><label className={s.consent}><input disabled type="checkbox"/><span>{c.privacyConsent}</span></label><label className={s.consent}><input disabled type="checkbox"/><span>{c.updates}</span></label><button className={s.gold} type="submit" disabled>{c.submit}<ArrowRight size={17}/></button></form></div></section>
   <section className={s.section}><div className={s.wrap}><header className={s.heading}><p className={s.eyebrowDark}>{c.safetyLead}</p><h2>{c.safetyTitle}</h2></header><ul className={s.safety}>{c.safety.map(item=><li key={item}><Check aria-hidden="true"/>{item}</li>)}</ul></div></section>
   <section className={`${s.section} ${s.tinted}`}><div className={s.wrap}><header className={s.heading}><h2>{c.faqTitle}</h2></header><div className={s.faq}>{c.faq.map(([q,a])=><details key={q}><summary>{q}<ChevronDown aria-hidden="true"/></summary><p>{a}</p></details>)}</div></div></section>
   <section className={s.closing}><div className={s.wrap}><HelpCircle aria-hidden="true"/><h2>{c.closingTitle}</h2><p>{c.closingText}</p><strong>{c.closingTag}</strong><div className={s.actions}><a className={s.gold} href="/join-membership">{language==='en'?'Join LIVE IN PEACE':'LIVE IN PEACE-இல் இணையுங்கள்'}<ArrowRight size={17}/></a><a className={s.outline} href="/get-involved/partnerships">{language==='en'?'Explore Partnerships':'கூட்டாண்மைகளை அறியுங்கள்'}</a></div></div></section>
  </main>
  <SiteFooter/>
 </div>;
}
