import { Reveal, RevealImage } from '../../components/common/Reveal.jsx';
import { PrimaryHeading } from '../../components/common/SectionHeading.jsx';
import { useLocale, LocaleAnchor } from '../../locale.jsx';
import { useNavigate } from 'react-router-dom';
import { useEffect } from 'react';
import { ArrowRight, Check, ChevronDown, CircleCheck, CreditCard, UsersRound } from 'lucide-react';
import { SiteHeader } from '../../components/layout/SiteHeader.jsx';
import { SiteFooter } from '../../components/layout/SiteFooter.jsx';
import { membershipContent } from './membershipContent.js';
import s from './MembershipPage.module.css';

const root='/assets/images/Get involved/Membership/';
const photos=['children.jpg','students.jpg','youth.jpg','families.jpg','educators.jpg','volunteers.jpg','seniors.jpg','institutions.jpg','researchers.jpg','healthcare-professionals.jpg','organisations.jpg','adults.jpg'];
function Checks({items}){return <ul className={s.checks}>{items.map((item,i)=><li key={i}><Check aria-hidden="true"/>{item}</li>)}</ul>;}

export function MembershipPage(){

 const { language, hrefFor } = useLocale();
 const c=membershipContent[language];
 useEffect(()=>{const oldTitle=document.title;const meta=document.querySelector('meta[name="description"]');const oldDescription=meta?.content;document.title=c.title;meta?.setAttribute('content',c.description);return()=>{document.title=oldTitle;if(meta&&oldDescription)meta.setAttribute('content',oldDescription);};},[c]);
 const navigate = useNavigate();
 const goVolunteer = () => navigate(hrefFor('/programmes/volunteers'));
 return <div className={s.membership} lang={c.lang}>
  <a className="skip-link" href="#membership-main">Skip to main content</a>
  <SiteHeader />
  <main id="membership-main">
    <section data-hero="story" className={s.hero} aria-labelledby="membership-title"><img className={s.heroPhoto} src={`${root}membership-hero-photo.png`} alt="Community members learning and working together outdoors" fetchPriority="high"/><div data-hero-shade="" className={s.heroShade}/><div className={s.heroContent + ' hero-entrance'}><p className={s.eyebrow}>{c.hero[0]}</p><h1 id="membership-title">{c.hero[1]}</h1><p className={s.heroLead}>{c.hero[3]}</p><div className={s.actions}><a className={s.goldButton + ' motion-cta'} href="#membership-application">{c.actions[0]}<ArrowRight size={16}/></a><a className={s.outlineButton + ' motion-cta'} href="#membership-benefits">{c.actions[1]}</a><button className={s.outlineButton + ' motion-cta'} type="button" onClick={goVolunteer}>{c.actions[2]}</button></div></div><div className={s.wave}/></section>

    <section className={s.section} id="why-join"><div className={s.wrap}><header className={s.heading}><PrimaryHeading>{c.why[0]}</PrimaryHeading><h3>{c.why[1]}</h3><p>{language==='en'?'By joining LIVE IN PEACE, you become part of a community that encourages:':'LIVE IN PEACE-இல் இணைவதன் மூலம் ஊக்கமளிக்கும் சமூகத்தின் ஒரு பகுதியாகலாம்:'}</p></header><div className={s.heroDetails}>{c.hero.slice(4,6).map(text=><p key={text}>{text}</p>)}</div><div className={s.whyLayout}><RevealImage src={`${root}why-join-community.jpg`} alt="Community members sharing ideas around a table" loading="lazy"/><Checks items={c.why.slice(2)}/></div></div></section>

   <section className={`${s.section} ${s.wash}`}><div className={s.wrap}><header className={s.heading}><h2>{c.philosophyTitle}</h2><p>{c.philosophyIntro}</p></header><Reveal variant="group" className={s.philosophy}>{c.philosophy.map(([title,body],i)=><article key={title}><span>{String(i+1).padStart(2,'0')}</span><h3>{title}</h3><p>{body}</p></article>)}</Reveal></div></section>

   <section className={s.section}><div className={s.wrap}><header className={s.heading}><h2>{c.whoTitle}</h2><p>{c.whoIntro}</p></header><Reveal variant="group" className={s.whoGrid}>{c.who.map((item,i)=><article key={item}><img src={`${root}${photos[i]}`} alt="" loading="lazy"/><h3>{item}</h3></article>)}</Reveal><p className={s.notice}><UsersRound aria-hidden="true"/>{c.minors}</p></div></section>

   <section className={`${s.section} ${s.wash}`}><div className={s.wrap}><header className={s.heading}><h2>{c.categoriesTitle}</h2><p>{c.categoriesIntro}</p></header><Reveal variant="body" className={s.categoryGrid}>{c.categories.map(([title,body,file])=><article key={title}><img src={`${root}${file}`} alt="" loading="lazy"/><div><h3>{title}</h3><p>{body}</p></div></article>)}</Reveal><p className={s.note}>{c.categoryNote}</p></div></section>

   <section className={s.section} id="membership-benefits"><div className={s.wrap}><header className={s.heading}><h2>{c.benefitsTitle}</h2><p>{c.benefitsIntro}</p></header><Reveal variant="group" className={s.benefitGrid}>{c.benefits.map((item,i)=><article key={item}><CircleCheck aria-hidden="true"/><p>{item}</p></article>)}</Reveal><p className={s.notice}><Check aria-hidden="true"/>{c.benefitsNote}</p></div></section>

   <section className={`${s.section} ${s.wash}`}><div className={s.wrap}><header className={s.heading}><h2>{c.processTitle}</h2><p>{language==='en'?'Simple. Transparent. Accessible.':'எளிமையானது. வெளிப்படையானது. அனைவருக்கும் அணுகக்கூடியது.'}</p></header><ol className={s.steps}>{c.steps.map(([title,body],i)=><li key={title}><span>{i+1}</span><h3>{title}</h3><p>{body}</p></li>)}</ol><p className={s.note}>{c.processNote}</p></div></section>

   <section className={s.free}><div className={s.wrap}><div className={s.freeMark}>FREE</div><div><h2>{c.feesTitle}</h2><Checks items={c.fees}/><p>{c.feesNote}</p></div></div></section>

   <section className={s.section}><div className={s.wrap}><header className={s.heading}><h2>{c.responsibilityTitle}</h2></header><Reveal variant="body" className={s.responsibilities}>{c.responsibilities.map((item,i)=><p key={item}><Check aria-hidden="true"/>{item}</p>)}</Reveal><p className={s.note}>{language==='en'?'Membership may be reviewed or suspended under a fair, transparent and documented disciplinary procedure.':'நியாயமான, வெளிப்படையான மற்றும் ஆவணப்படுத்தப்பட்ட ஒழுங்கு நடைமுறையின்படி உறுப்பினர் நிலை பரிசீலிக்கப்படலாம் அல்லது இடைநிறுத்தப்படலாம்.'}</p></div></section>

   <section className={`${s.section} ${s.wash}`}><div className={s.wrap}><header className={s.heading}><h2>{c.opportunitiesTitle}</h2></header><Reveal variant="body" className={s.opportunities}>{c.opportunities.map((item,i)=><article key={item}><span>{String(i+1).padStart(2,'0')}</span><h3>{item}</h3></article>)}</Reveal><p className={s.note}>{c.opportunitiesNote}</p></div></section>

   <section className={s.section}><div className={`${s.wrap} ${s.identity}`}><div><header className={s.heading}><h2>{c.identityTitle}</h2><p>{c.identityIntro}</p></header><p>{c.identityText}</p><p className={s.notice}><CreditCard aria-hidden="true"/>{c.identityNote}</p></div><figure><img src={`${root}membership-card-sample.png`} alt="Illustrative LIVE IN PEACE membership card design, not issued or verified" loading="lazy"/><figcaption>{language==='en'?'Illustrative sample card — not issued or verified':'மாதிரி அட்டை — வழங்கப்பட்டதோ சரிபார்க்கப்பட்டதோ அல்ல'}</figcaption></figure></div></section>

   <section className={`${s.section} ${s.wash}`}><div className={s.wrap}><header className={s.heading}><h2>{c.statusTitle}</h2><p>{c.statusIntro}</p></header><div className={s.statuses}>{c.statuses.map((status,i)=><article key={status}><span aria-hidden="true">{['✉','⌛','✓','Ⅱ','×','↪'][i]}</span><h3>{status}</h3></article>)}</div><p className={s.note}>{c.statusNote}</p></div></section>

   <section className={s.section}><div className={s.wrap}><header className={s.heading}><h2>{c.childTitle}</h2><p>{c.childIntro}</p></header><Checks items={c.child}/></div></section>

   <section className={`${s.section} ${s.wash}`}><div className={s.wrap}><header className={s.heading}><h2>{c.privacyTitle}</h2><p>{c.privacyIntro}</p></header><Checks items={c.privacy}/><p className={s.notice}>{c.privacyNote}</p></div></section>

   <section className={s.section}><div className={s.wrap}><header className={s.heading}><h2>{c.governanceTitle}</h2><p>{c.governanceIntro}</p></header><Checks items={c.governance}/></div></section>

   <section className={`${s.section} ${s.wash}`}><div className={s.wrap}><header className={s.heading}><h2>{c.faqTitle}</h2></header><div className={s.faq}>{c.faq.map(([question,answer],i)=><details key={question}><summary><span>{question}</span><ChevronDown aria-hidden="true"/></summary><p>{answer}</p></details>)}</div></div></section>

   <section className={s.formSection} id="membership-application"><div className={s.wrap}><header className={s.heading}><h2>{c.formTitle}</h2><p>{c.formIntro}</p></header><p className={s.formNote}>{c.formNote}</p><form className={s.form} onSubmit={e=>e.preventDefault()} aria-label={c.formTitle}><div className={s.formGrid}>{c.formFields.map((label,i)=><label key={label}>{label}{i===1?<select disabled defaultValue=""><option value="">{language==='en'?'Choose a range':'வயதுப் பிரிவைத் தேர்ந்தெடுக்கவும்'}</option>{(language==='en'?['Under 13','13–17','18–24','25–59','60+']:['13 வயதிற்குக் கீழ்','13–17','18–24','25–59','60+']).map(x=><option key={x}>{x}</option>)}</select>:i===5||i===8?<select disabled defaultValue=""><option value="">{language==='en'?'Select an option':'தேர்வு செய்யவும்'}</option>{(i===5?(language==='en'?['English','Tamil']:['ஆங்கிலம்','தமிழ்']):(language==='en'?c.categories.map(x=>x[0]):c.categories.map(x=>x[0]))).map(x=><option key={x}>{x}</option>)}</select>:<input type={i===6?'email':i===7?'tel':'text'} disabled autoComplete="off"/>}</label>)}</div><label className={s.consent}><input type="checkbox" disabled/><span>{c.privacyConsent}</span></label><label className={s.consent}><input type="checkbox" disabled/><span>{c.declaration}</span></label><button className={s.goldButton} type="submit" disabled>{c.submit}<ArrowRight size={16}/></button><p className={s.disabledNote}>{c.unavailable}</p></form></div></section>

   <section className={s.closing}><img src={`${root}membership-cta.jpg`} alt="Community members looking toward a hopeful sunrise" loading="lazy"/><div className={s.closingShade}/><div className={s.wrap}><h2>{c.closingTitle}</h2><p>{c.closingText}</p><strong>{c.closingTag}</strong><div className={s.actions}><a className={s.goldButton + ' motion-cta'} href="#membership-application">{c.actions[0]}<ArrowRight size={16}/></a><LocaleAnchor className={s.outlineButton + ' motion-cta'} href="/programmes">{language==='en'?'Explore Our Programmes':'நிகழ்ச்சிகளை அறியுங்கள்'}</LocaleAnchor><button className={s.outlineButton + ' motion-cta'} type="button" onClick={goVolunteer}>{c.actions[2]}</button></div></div></section>
  </main>
  <SiteFooter/>
 </div>;
}
