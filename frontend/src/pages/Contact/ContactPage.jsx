import { useLocale, LocaleAnchor } from '../../locale.jsx';
﻿import { useEffect, useState } from 'react';
import { ArrowRight, Building2, HeartPulse, HelpCircle, LockKeyhole, MessageCircle, ShieldCheck, UsersRound, Video, HandHeart, Check, ChevronDown, BookOpen } from 'lucide-react';
import { SiteHeader } from '../../components/layout/SiteHeader.jsx';
import { Reveal } from '../../components/common/Reveal.jsx';
import { SiteFooter } from '../../components/layout/SiteFooter.jsx';
import { contactContent } from './contactContent.js';
import s from './ContactPage.module.css';

const icons = [MessageCircle, UsersRound, HandHeart, BookOpen, UsersRound, Building2, HeartPulse, UsersRound, Video, ShieldCheck, LockKeyhole, HeartPulse];
const paragraphs = lines => lines.map(line => <p key={line}>{line}</p>);
const slogans = lines => lines.map(line => <strong key={line}>{line}</strong>);

function Section({title, children, tint, id, intro = []}) {
  return <section id={id} className={tint ? s.section+' '+s.tinted : s.section}>
    <div className={s.wrap}>
      {id === 'contact-topics' ? (
        <Reveal as="header" variant="content" className={s.heading}><h2>{title}</h2>{paragraphs(intro)}</Reveal>
      ) : <header className={s.heading}><h2>{title}</h2>{paragraphs(intro)}</header>}
      {children}
    </div>
  </section>;
}

function Checklist({items}) {
  return <ul className={s.safety}>{items.map(item =>
    <li key={item}><Check aria-hidden="true"/>{item}</li>
  )}</ul>;
}

function EnquiryForm({c, ta}) {
  const [errors, setErrors] = useState({});
  const [restricted, setRestricted] = useState(false);
  const types = ['text','email','tel','text','select','select','text','textarea','file'];
  function validate(control) {
    const value = control.value.trim();
    let error = '';
    if (control.required && (!value || (control.type === 'checkbox' && !control.checked))) {
      error = ta ? 'இந்தப் புலம் கட்டாயம்.' : 'This field is required.';
    } else if (control.type === 'email' && (control.validity.typeMismatch || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value))) {
      error = ta ? 'சரியான மின்னஞ்சல் முகவரியை உள்ளிடவும்.' : 'Enter a valid email address.';
    } else if (control.type === 'tel' && value && (!/^\+?[\d ().-]+$/.test(value) || !/^\d{7,15}$/.test(value.replace(/\D/g,'')))) {
      error = ta ? '7 முதல் 15 இலக்கங்களுடன் சரியான எண்ணை உள்ளிடவும்.' : 'Enter a phone number with 7 to 15 digits.';
    }
    const id = control.id;
    setErrors(previous => ({...previous, [id]: error}));
  }
  function props(id, required) {
    return {id, required, 'aria-invalid': !!errors[id], 'aria-describedby': errors[id] ? id+'-error' : undefined,
      onBlur: e => validate(e.target),
      onChange: e => {
        if (id === 'contact-5') setRestricted(c.options.slice(9,11).includes(e.target.value));
        if (errors[id]) validate(e.target);
      }};
  }
  const error = id => errors[id] && <span className={s.error} role="alert" id={id+'-error'}>{errors[id]}</span>;
  return <Section id="contact-form" tint title={c.formTitle} intro={[c.intro]}>
    <div className={s.warning}><LockKeyhole aria-hidden="true"/><p id="offline">{ta
      ? 'இணையத்தில் செய்தி அனுப்பவும் ஆவணங்களை இணைக்கவும் தற்போது இயலாது. தனிப்பட்ட அல்லது ரகசியத் தகவல்களை உள்ளிட வேண்டாம்.'
      : 'Online submission and attachments are unavailable. Please do not enter personal or confidential information.'}</p></div>
    <form className={s.form} autoComplete="off" onSubmit={e => e.preventDefault()} aria-describedby="offline">
      <div className={s.fields}>{c.fields.map((label,i) => {
        const id = 'contact-'+i;
        const type = types[i];
        const attributes = props(id, ![2,6,8].includes(i) && !(restricted && i===7));
        return <label key={id} htmlFor={id}>
          <span>{label}{attributes.required && ' *'}</span>
          {type==='select' ? <select {...attributes} defaultValue="">
            <option value="">{ta ? 'தேர்ந்தெடுக்கவும்' : 'Select an option'}</option>
            {(i===4 ? c.languages : c.options).map(option => <option key={option}>{option}</option>)}
          </select> : type==='textarea' ? <textarea {...attributes} disabled={restricted} rows={5}/>
            : <input {...attributes} type={type} disabled={type==='file'}/>}
          {!(restricted && i===7) && error(id)}
        </label>;
      })}</div>
      {restricted && <p role="status" className={s.warning}>{ta
        ? 'புகார்கள் மற்றும் தனியுரிமைக் கோரிக்கைகளுக்கான பாதுகாப்பான வழி தற்போது கிடைக்கவில்லை. இங்கு விவரங்களைப் பகிர வேண்டாம்.'
        : 'Secure reporting and privacy requests are unavailable. Do not share details here.'}</p>}
      <p>{c.declaration}</p>
      <label className={s.consent}><input type="checkbox" {...props('privacy',true)}/><span>{c.privacy} *</span></label>
      {error('privacy')}
      <a href="#policies">{ta ? 'கொள்கைகளின் நிலை' : 'Policy availability'}</a>
      <label className={s.consent}><input type="checkbox"/><span>{c.updates}</span></label>
      <button className={s.gold} type="submit" disabled>{c.submit}<ArrowRight size={17}/></button>
    </form>
  </Section>;
}

function Questions({c, ta, join}) {
  const [query,setQuery] = useState('');
  const [category,setCategory] = useState('');
  const groups = [{category: ta ? 'தொடர்பு பற்றிய கேள்விகள்' : 'Contact enquiries', items:c.contactFaq}, ...c.groups];
  const keyword = query.trim().normalize().toLowerCase();
  const results = groups.filter(g => !category || g.category===category).map(g => ({
    ...g, items:g.items.filter(item => item.join(' ').normalize().toLowerCase().includes(keyword))
  })).filter(g => g.items.length);
  const count = results.reduce((sum,g) => sum+g.items.length,0);
  return <Section id="faq" tint title={c.faqTitle} intro={c.faqIntro}>
    <div className={s.fields}>
      <label>{ta ? 'கேள்விகளிலும் பதில்களிலும் தேடுங்கள்' : 'Search questions and answers'}
        <input type="search" value={query} onChange={e=>setQuery(e.target.value)}/>
      </label>
      <label>{ta ? 'பிரிவு' : 'Category'}
        <select value={category} onChange={e=>setCategory(e.target.value)}>
          <option value="">{ta ? 'அனைத்துப் பிரிவுகளும்' : 'All Categories'}</option>
          {groups.map(g=><option key={g.category}>{g.category}</option>)}
        </select>
      </label>
    </div>
    <div className={s.actions}>
      <button className={s.gold} onClick={()=>setQuery('')}>{ta ? 'தேடலை அழிக்கவும்' : 'Clear search'}</button>
      <button className={s.outline} onClick={()=>{setCategory('');setQuery('');}}>{ta ? 'அனைத்தையும் மீட்டமைக்கவும்' : 'Reset filters'}</button>
      <p role="status">{count ? count+(ta ? ' கேள்விகள்' : count===1 ? ' question' : ' questions') :
        (ta ? 'முடிவுகள் இல்லை. வேறு சொல்லைத் தேடவும்.' : 'No results. Try another keyword or category.')}</p>
    </div>
    {results.map(g=><div key={g.category}>
      <h3>{g.category}</h3>
      <div className={s.faq}>{g.items.map(([q,...answer])=>
        <details key={q}><summary>{q}<ChevronDown aria-hidden="true"/></summary>{paragraphs(answer)}</details>
      )}</div>
    </div>)}
    <h3>{c.more[0]}</h3>{paragraphs(c.more.slice(1))}
    <div className={s.actions}>{['#contact-form',join,'/programmes'].map((href,i)=>
      <LocaleAnchor key={href} href={href} className={(i ? s.outline : s.gold) + ' motion-cta'}>{c.links[i]}</LocaleAnchor>
    )}</div>
    {paragraphs(c.tags)}
  </Section>;
}

export function ContactPage() {


  const ta = useLocale().language === 'ta';
  const language = ta ? 'ta' : 'en';
  const c = contactContent[language];
  const join = '/join-membership';
  const involved = '/get-involved';
  const policies = ta
    ? ['தனியுரிமைக் கொள்கை','விதிமுறைகள் மற்றும் நிபந்தனைகள்','குக்கீ கொள்கை','பாதுகாப்புக் கொள்கை','அணுகல்தன்மை அறிக்கை','தன்னார்வலர் கொள்கை','கல்வியாளர் நடத்தை விதிகள்','புகார்கள் மற்றும் கருத்துகள்']
    : ['Privacy Policy','Terms and Conditions','Cookie Policy','Safeguarding Policy','Accessibility Statement','Volunteer Policy','Educator Code of Conduct','Complaints and Feedback'];

  useEffect(()=>{
    const title = document.title;
    const meta = document.querySelector('meta[name="description"]');
    const description = meta?.content;
    document.title = c.title;
    if (meta) meta.content = c.description;
    return ()=>{
      document.title = title;
      if (meta) meta.content = description;
    };
  },[c,language]);

  return <div className={s.contact} lang={language}>
    <a className="skip-link" href="#contact-main">{ta ? 'முக்கிய உள்ளடக்கத்திற்குச் செல்லவும்' : 'Skip to main content'}</a>
    <SiteHeader />
    <main id="contact-main">
      <section data-hero="story" className={s.hero}>
        <img src="/assets/images/contact/hero%20page.png" alt="" width="1774" height="887" fetchPriority="high"/>
        <div data-hero-shade="" className={s.shade}/>
        <div className={s.wrap + ' hero-entrance'}>
          <p className={s.eyebrow}>LIVE IN PEACE · {ta ? 'தொடர்பு' : 'CONTACT'}</p>
          <h1>{c.hero[0]}</h1><h2>{c.hero[1]}</h2>
          <div className={s.actions}>
            <a className={s.gold + ' motion-cta'} href="#contact-form">{c.send}<ArrowRight size={17}/></a>
            <LocaleAnchor className={s.outline + ' motion-cta'} href={involved}>{c.explore}</LocaleAnchor>
          </div>
        </div>
      </section>
      <Section id="contact-topics" title={c.helpTitle} intro={[...c.hero.slice(2,4), c.helpIntro]}>
        <Reveal variant="group" className={s.topics}>{c.subjects.map(([title,body],i)=>{
          const Icon = icons[i];
          return <article key={title}><Icon aria-hidden="true"/><h3>{title}</h3><p>{body}</p></article>;
        })}</Reveal>
        <nav className={s.actions}>
          <a className={s.gold + ' motion-cta'} href="#faq">{c.faqTitle}</a>
          <a className={s.outline + ' motion-cta'} href="#policies">{ta ? 'சட்டம் மற்றும் கொள்கை உதவி' : 'Legal & Policy Support'}</a>
        </nav>
      </Section>
      <EnquiryForm key={language} c={c} ta={ta}/>
      <Section title={c.official} intro={[c.organisation]}>
        <p className={s.notice}><ShieldCheck aria-hidden="true"/>{ta
          ? 'அதிகாரப்பூர்வத் தொடர்பு விவரங்கள் உறுதிப்படுத்தப்பட்டு செயல்பாட்டிற்கு வந்த பிறகே வெளியிடப்படும். பாதுகாப்பான புகார் மற்றும் தனியுரிமைக் கோரிக்கை வழிகள் தற்போது கிடைக்கவில்லை.'
          : 'Official contact details will be published once verified and activated. Secure complaint and privacy request channels are currently unavailable.'}</p>
      </Section>
      <Section tint title={c.connect} intro={c.welcome}>
        <Checklist items={c.values}/><p>{c.participate}</p>
        <div className={s.actions}>
          <LocaleAnchor className={s.gold + ' motion-cta'} href={join}>{c.join}</LocaleAnchor>
          <LocaleAnchor className={s.outline + ' motion-cta'} href={involved}>{c.involve}</LocaleAnchor>
        </div>
      </Section>
      <Section title={c.institutions} intro={c.partnersIntro}>
        <Checklist items={c.partners}/><p className={s.notice}>{c.disclaimer}</p>
      </Section>
      <Section title={c.important} intro={c.safetyIntro}><Checklist items={c.safety}/></Section>
      <Questions key={'faq-'+language} c={c} ta={ta} join={join}/>
      <Section id="policies" title={ta ? 'சட்டம் மற்றும் கொள்கை உதவி' : 'Legal & Policy Support'}>
        <p className={s.warning}>{ta ? 'கீழே உள்ள ஆவணங்கள் இன்னும் வெளியிடப்படவில்லை. ஒப்புதல் கிடைத்த பிறகே இணைப்புகள் வழங்கப்படும்.'
          : 'These documents are unavailable. Links will be published only after approval.'}</p>
        <ul className={s.policies}>{policies.map(item=><li key={item}>{item}</li>)}</ul>
      </Section>
      <section className={s.closing}><div className={s.wrap}>
        <HelpCircle aria-hidden="true"/><h2>{c.closing[0]}</h2>
        {paragraphs(c.closing.slice(1,4))}{slogans(c.closing.slice(4))}
      </div></section>
    </main>
    <SiteFooter/>
  </div>;
}
