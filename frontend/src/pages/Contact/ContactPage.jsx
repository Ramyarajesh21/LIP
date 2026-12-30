import { LocaleAnchor } from '../../locale.jsx';
import { useFormValidation } from '../../hooks/useFormValidation.jsx';
import { attachmentError, submitForm } from '../../api/submissionApi.js';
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

function EnquiryForm({c}) {
  const validation = useFormValidation();
  const [restricted, setRestricted] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [submissionMessage, setSubmissionMessage] = useState('');
  const types = ['text','email','tel','text','select','select','text','textarea','file'];
  const kinds = ['name', 'email', 'contact-phone'];
  const fieldNames = ['name','email','mobile','country','preferredLanguage','subject','organisation','message','attachment'];
  const handleSubmit = async event => {
    event.preventDefault();
    if (submitting) return;
    const form = event.currentTarget;
    const values = new FormData(form);
    const selectedFile = values.get('attachment');
    const file = selectedFile?.size > 0 ? selectedFile : null;
    const fileError = attachmentError(file);
    if (fileError) { setSubmissionMessage(fileError); return; }
    const payload = Object.fromEntries([...values.entries()].filter(([key, value]) => key !== 'attachment' && typeof value === 'string'));
    payload.privacyConsent = values.get('privacyConsent') !== null;
    payload.updatesOptIn = values.get('updatesOptIn') !== null;
    setSubmitting(true);
    setSubmissionMessage('Submitting your message…');
    try {
      const result = await submitForm('contact-enquiries', payload, file, 'attachment');
      form.reset();
      setRestricted(false);
      setSubmissionMessage(result.attachmentStatus === 'quarantined'
        ? 'Your message was submitted. The attachment is quarantined pending security scanning.'
        : 'Your message was submitted.');
    } catch (error) {
      setSubmissionMessage(error.message || 'The submission could not be completed. Please try again later.');
    } finally {
      setSubmitting(false);
    }
  };
  return <Section id="contact-form" tint title={c.formTitle} intro={[c.intro]}>
    <div className={s.warning}><LockKeyhole aria-hidden="true"/><p id="offline">{'Online submissions are available. Attachments remain quarantined pending security scanning.'}</p></div>
    <form className={s.form} autoComplete="off" {...validation.formProps(handleSubmit)} aria-describedby="offline">
      <div className={s.fields}>{c.fields.map((label,i) => {
        const id = 'contact-'+i;
        const type = types[i];
        const attributes = {
          ...validation.field(id, kinds[i]),
          required: ![6,8].includes(i) && !(restricted && i===7),
        };
        return <label key={id} htmlFor={id}>
          <span>{i === 2 ? 'Mobile Number *' : label}{attributes.required && i !== 2 && ' *'}</span>
          {type==='select' ? <select name={fieldNames[i]} {...attributes} defaultValue="" onChange={i===5
            ? event => setRestricted(c.options.slice(9,11).includes(event.target.value))
            : undefined}>
            <option value="">{'Select an option'}</option>
            {(i===4 ? c.languages : c.options).map(option => <option key={option}>{option}</option>)}
          </select> : type==='textarea' ? <textarea name={fieldNames[i]} {...attributes} disabled={restricted} rows={5}/>
            : type==='file' ? <input type="file" name={fieldNames[i]} {...attributes} accept=".pdf,.jpg,.jpeg,.png,.docx,application/pdf,image/jpeg,application/vnd.openxmlformats-officedocument.wordprocessingml.document" aria-describedby="offline"/>
              : <input type={type} name={fieldNames[i]} {...attributes}/>}
          {!(restricted && i===7) && validation.error(id, s.error)}
        </label>;
      })}</div>
      {restricted && <p role="status" className={s.warning}>{'Secure reporting and privacy requests are unavailable. Do not share details here.'}</p>}
      <p>{c.declaration}</p>
      <label className={s.consent}><input type="checkbox" name="privacyConsent" {...validation.field('privacy')} required/><span>{c.privacy} *</span></label>
      {validation.error('privacy', s.error)}
      <a href="#policies">{'Policy availability'}</a>
      <label className={s.consent}><input type="checkbox" name="updatesOptIn"/><span>{c.updates}</span></label>
      <button className={s.gold} type="submit" disabled={submitting} aria-busy={submitting}>{c.submit}<ArrowRight size={17}/></button>
      <p role="status" aria-live="polite" className={s.warning}>{submissionMessage}</p>
    </form>
  </Section>;
}

function Questions({c, join}) {
  const [query,setQuery] = useState('');
  const [category,setCategory] = useState('');
  const groups = [{category: 'Contact enquiries', items:c.contactFaq}, ...c.groups];
  const keyword = query.trim().normalize().toLowerCase();
  const results = groups.filter(g => !category || g.category===category).map(g => ({
    ...g, items:g.items.filter(item => item.join(' ').normalize().toLowerCase().includes(keyword))
  })).filter(g => g.items.length);
  const count = results.reduce((sum,g) => sum+g.items.length,0);
  return <Section id="faq" tint title={c.faqTitle} intro={c.faqIntro}>
    <div className={s.fields}>
      <label>{'Search questions and answers'}
        <input type="search" value={query} onChange={e=>setQuery(e.target.value)}/>
      </label>
      <label>{'Category'}
        <select value={category} onChange={e=>setCategory(e.target.value)}>
          <option value="">{'All Categories'}</option>
          {groups.map(g=><option key={g.category}>{g.category}</option>)}
        </select>
      </label>
    </div>
    <div className={s.actions}>
      <button className={s.gold} onClick={()=>setQuery('')}>{'Clear search'}</button>
      <button className={s.outline} onClick={()=>{setCategory('');setQuery('');}}>{'Reset filters'}</button>
      <p role="status">{count ? count+(count===1 ? ' question' : ' questions') :
        ('No results. Try another keyword or category.')}</p>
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


  const c = contactContent.en;
  const join = '/join-membership';
  const involved = '/get-involved';
  const policies = ['Privacy Policy','Terms and Conditions','Cookie Policy','Safeguarding Policy','Accessibility Statement','Volunteer Policy','Educator Code of Conduct','Complaints and Feedback'];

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
  },[c,"en"]);

  return <div className={s.contact} lang="en">
    <a className="skip-link" href="#contact-main">{'Skip to main content'}</a>
    <SiteHeader />
    <main id="contact-main">
      <section data-hero="story" className={s.hero}>
        <img src="/assets/images/contact/hero%20page.webp" alt="" width="1774" height="887" fetchPriority="high"/>
        <div data-hero-shade="" className={s.shade}/>
        <div className={s.wrap + ' hero-entrance'}>
          <p className={s.eyebrow}>LIVE IN PEACE · {'CONTACT'}</p>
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
          <a className={s.outline + ' motion-cta'} href="#policies">{'Legal & Policy Support'}</a>
        </nav>
      </Section>
      <EnquiryForm c={c} />
      <Section title={c.official} intro={[c.organisation]}>
        <p className={s.notice}><ShieldCheck aria-hidden="true"/>{'Official contact details will be published once verified and activated. Secure complaint and privacy request channels are currently unavailable.'}</p>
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
      <Questions key="faq" c={c}  join={join}/>
      <Section id="policies" title={'Legal & Policy Support'}>
        <p className={s.warning}>{'These documents are unavailable. Links will be published only after approval.'}</p>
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
