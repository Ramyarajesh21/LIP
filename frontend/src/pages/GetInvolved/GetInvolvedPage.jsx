import { Reveal } from '../../components/common/Reveal.jsx';
import { PrimaryHeading } from '../../components/common/SectionHeading.jsx';
import { LocaleAnchor } from '../../locale.jsx';
import { useEffect, useState } from 'react';
import { ArrowRight, BookOpen, Building2, ChevronDown, CircleDollarSign, GraduationCap, HeartHandshake, HeartPulse, Lightbulb, Leaf, MessageCircle, Network, ShieldCheck, Sprout, UsersRound, Check, Clock3, HandHeart, Palette, Landmark, Globe2, BriefcaseBusiness, ClipboardCheck, Handshake } from 'lucide-react';
import { SiteHeader } from '../../components/layout/SiteHeader.jsx';
import { SiteFooter } from '../../components/layout/SiteFooter.jsx';
import { getInvolvedContent } from './getInvolvedContent.js';
import s from './GetInvolvedPage.module.css';
import { useFormValidation } from '../../hooks/useFormValidation.jsx';
import { submitForm } from '../../api/submissionApi.js';

const pathwayIcons=[UsersRound,HandHeart,Lightbulb,BookOpen,UsersRound,Leaf,Building2,CircleDollarSign];
const principleIcons=[HeartHandshake,BookOpen,HandHeart,Handshake,Leaf];
const participantIcons=[GraduationCap,UsersRound,BookOpen,HeartPulse,Lightbulb,BriefcaseBusiness,Building2,Palette,HandHeart,UsersRound,Landmark,Network,Globe2];
const contributionIcons=[Clock3,BookOpen,BriefcaseBusiness,Palette,Building2,Network,CircleDollarSign,UsersRound];
const journeyIcons=[BookOpen,MessageCircle,Network,ClipboardCheck,Lightbulb,HandHeart,Sprout];

const getLines=(section)=>section?.lines||[];
function Heading({ titleTag: Title = 'h2', title,intro,compact=false}){return <header className={`${s.heading}${compact?' '+s.compactHeading:''}`}><Title>{title}</Title>{intro&&<p>{intro}</p>}</header>;}
function Checks({items,numbered=false}){return <ul className={`${s.checks}${numbered?' '+s.numbered:''}`}>{items.map((item,i)=><li key={`${i}-${item}`}>{numbered?<span>{i+1}</span>:<Check aria-hidden="true"/>}{item}</li>)}</ul>;}
function parsePathways(lines){const result=[];let item=null;for(const line of lines){const match=line.match(/^([A-H])\.\s+(.+)$/);if(match){item={letter:match[1],title:match[2],lines:[]};result.push(item);}else if(item)item.lines.push(line);}return result;}
function paragraphs(lines,className){return lines.filter(Boolean).map((line,i)=><p className={className} key={`${i}-${line}`}>{line}</p>);}
function formLabels(){return ['Full Name','Country','State / Region','City / District','Email Address','Mobile Number','Preferred Language','Age Group','Area of Interest','Preferred Participation Method','Skills and Experience','Availability','Short Message','Privacy Notice Consent','Declaration that information is accurate'];}
const enquiryFieldNames=['name','country','region','city','email','mobile','preferredLanguage','ageGroup','areaOfInterest','participationMethod','skillsAndExperience','availability','message'];
export function GetInvolvedPage(){
 const validation=useFormValidation();
 const [faqOpen,setFaqOpen]=useState(null);const [formMessage,setFormMessage]=useState('');const [formSubmitting,setFormSubmitting]=useState(false);const [selectedPath,setSelectedPath]=useState('');const [ageGroup,setAgeGroup]=useState('');const c=getInvolvedContent.en;const sections=c.sections;
 const ways=['/join-membership','/programmes/volunteers','#involved-enquiry','/learning-centre/learning-resources','/programmes/clubs','/programmes/communities','/get-involved/partnerships','#involved-enquiry'];
 useEffect(()=>{const oldTitle=document.title;const description=document.querySelector('meta[name="description"]');const oldDescription=description?.content;const seo=getInvolvedContent.seo.en;document.title=seo.title;description?.setAttribute('content',seo.description);return()=>{document.title=oldTitle;if(description&&oldDescription)description.setAttribute('content',oldDescription);};},["en",false]);
 const buttonPrefix = /^Button:\s*/;
 const paths=parsePathways(getLines(sections[2]).slice(1));
 const participants=getLines(sections[3]).slice(1,14);
 const contributionRows=getLines(sections[4]).slice(3,19);const contributions=Array.from({length:8},(_,i)=>[contributionRows[i*2],contributionRows[i*2+1]]);
 const journey=getLines(sections[5]).filter(x=>/^Step \d/.test(x)).map(line=>{const i=getLines(sections[5]).indexOf(line);return [line.replace(/^Step \d+\s*[–-]\s*/,''),getLines(sections[5])[i+1]];});
 const familyLines=getLines(sections[6]);const familyStart=familyLines.indexOf('Our commitments include:');const familyCommitments=familyLines.slice(familyStart+1,familyLines.length-1);
 const promiseLines=getLines(sections[7]);const promiseStart=promiseLines.indexOf('We aim to ensure:');const promises=promiseLines.slice(promiseStart+1,promiseStart+11);
 const conductLines=getLines(sections[8]);const distinctionsLines=getLines(sections[9]);
 const faqLines=getLines(sections[10]);const faq=faqLines.filter(line=>/^\d+\.\s/.test(line)).map(question=>{const i=faqLines.indexOf(question);return [question.replace(/^\d+\.\s*/,''),faqLines[i+1]];});
 const hero=getLines(sections[0]);const why=getLines(sections[1]);const CTA=getLines(sections[11]);
 const sectionNum='Participation Journey';
 const handleSubmit=async e=>{e.preventDefault();if(formSubmitting)return;const form=e.currentTarget;const values=new FormData(form);const names=['name','country','region','city','email','mobile','preferredLanguage','ageGroup','areaOfInterest','participationMethod','skillsAndExperience','availability','message'];const payload=Object.fromEntries(names.map(name=>[name,values.get(name)]).filter(([,value])=>value!==null));payload.privacyConsent=form.elements.namedItem('privacyConsent').checked;payload.declaration=form.elements.namedItem('declaration').checked;const guardian=form.elements.namedItem('guardianConsent');if(guardian)payload.guardianConsent=guardian.checked;const branchDetail=form.querySelector('fieldset.branch textarea:not([name])')?.value.trim();if(branchDetail)payload.message=[payload.message,`${selectedPath}: ${branchDetail}`].filter(Boolean).join('\n\n');setFormSubmitting(true);setFormMessage('Submitting your enquiry…');try{await submitForm('get-involved-enquiries',payload);form.reset();setSelectedPath('');setAgeGroup('');setFormMessage('Your enquiry was submitted.');}catch(error){setFormMessage(error.message||'The submission could not be completed. Please try again later.');}finally{setFormSubmitting(false);}};
 return <div className={s.page} lang="en"><a className="skip-link" href="#get-involved-main">{'Skip to main content'}</a><SiteHeader /><main id="get-involved-main">
  <section data-hero="photo" className={s.hero} aria-labelledby="get-involved-title"><img src="/assets/images/Get%20involved/get-involved-hero.webp" alt={'LIVE IN PEACE participants joining hands in a community circle'} fetchPriority="high"/><div data-hero-shade="" className={s.heroShade}/><div className={s.heroContent + ' hero-entrance'}><p className={s.eyebrow}>{hero[0]}</p><h1 id="get-involved-title">{hero[1]}</h1><p className={s.heroCopy}>{hero[2]}</p><div className={s.actions}><a className={s.goldButton + ' motion-cta'} href="#participation-pathways">{(hero[8]||'').replace(/^Primary Button:\s*/, '')}<ArrowRight size={16}/></a><LocaleAnchor className={s.outlineButton + ' motion-cta'} href="/contact">{(hero[9]||'').replace(/^Secondary Button:\s*/, '')}</LocaleAnchor></div></div><div className={s.wave}/></section>

  <section className={`${s.section} ${s.why}`}><div className={s.wrap}><div className={s.whyCopy}><Heading titleTag={PrimaryHeading} title={sections[1].title}/>{paragraphs(hero.slice(3,6))}{paragraphs(why.slice(0,5))}</div><Reveal variant="group" className={s.principles}>{why.slice(5,10).map((text,i)=>{const Icon=principleIcons[i];return <article key={text}><Icon aria-hidden="true"/><h3>{text.replace(/\.$/,'')}</h3></article>;})}</Reveal></div></section>

  <section className={`${s.section} ${s.pathways}`} id="participation-pathways"><div className={s.wrap}><Heading title={sections[2].title} intro={getLines(sections[2])[0]}/><Reveal variant="body" className={s.pathGrid}>{paths.map((path,i)=>{const Icon=pathwayIcons[i];const detail=path.lines.filter(x=>!buttonPrefix.test(x));const button=path.lines.find(x=>buttonPrefix.test(x))?.replace(buttonPrefix,'');const summary=detail.slice(0,2);const extra=detail.slice(2);return <article className={s.pathCard} key={path.letter}><Icon aria-hidden="true"/><h3>{path.title}</h3>{paragraphs(summary,s.cardCopy)}{extra.length>0&&<details className={s.more}><summary>{'More details'}<ChevronDown aria-hidden="true"/></summary>{paragraphs(extra)}</details>}<LocaleAnchor className="motion-link" href={ways[i]}>{button}<ArrowRight size={15} aria-hidden="true"/></LocaleAnchor></article>;})}</Reveal></div></section>

  <section className={`${s.section} ${s.softBand}`}><div className={s.wrap}><div className={s.participants}><Heading title={sections[3].title}/><p>{getLines(sections[3])[0]}</p><Reveal variant="group" className={s.participantGrid}>{participants.map((item,i)=>{const Icon=participantIcons[i];return <article key={item}><Icon aria-hidden="true"/><span>{item.replace(/\.$/,'')}</span></article>;})}</Reveal>{paragraphs(getLines(sections[3]).slice(14))}</div></div></section>

  <section className={`${s.section} ${s.contribute}`}><div className={s.wrap}><Heading title={sections[4].title} intro={getLines(sections[4])[0]}/><Reveal variant="group" className={s.contributionGrid}>{contributions.map(([label,example],i)=>{const Icon=contributionIcons[i];return <article key={label}><Icon aria-hidden="true"/><h3>{label}</h3><p>{example}</p></article>;})}</Reveal><p className={s.note}>{getLines(sections[4]).at(-1)}</p></div></section>

  <section className={`${s.section} ${s.journey}`}><div className={s.wrap}><Heading title={sections[5].title} intro={getLines(sections[5])[0]}/><Reveal as="ol" variant="group">{journey.map(([title,body],i)=>{const Icon=journeyIcons[i];return <li key={title}><span>{i+1}</span><Icon aria-hidden="true"/><h3>{title}</h3><p>{body}</p></li>;})}</Reveal>{paragraphs(getLines(sections[5]).slice(-2),s.note)}</div></section>

  <section className={`${s.section} ${s.family}`}><div className={s.wrap}><div className={s.familyIntro}><ShieldCheck aria-hidden="true"/><div><Heading title={sections[6].title}/>{paragraphs(familyLines.slice(0,familyStart))}</div></div><Checks items={familyCommitments}/><p className={s.note}>{familyLines.at(-1)}</p></div></section>

  <section className={`${s.section} ${s.compactBand}`}><div className={s.wrap}><Heading title={sections[7].title} intro={promiseLines.slice(0,promiseStart).join(' ')}/><Reveal variant="body" className={s.promiseGrid}>{promises.map((text,i)=><p key={text}><Check aria-hidden="true"/>{text}</p>)}</Reveal><p className={s.noGuarantee}>{promiseLines.at(-1)}</p></div></section>

  <section className={`${s.section} ${s.conduct}`}><div className={s.wrap}><Heading title={sections[8].title} intro={conductLines[0]}/><Checks numbered items={conductLines.slice(1,11)}/><p className={s.note}>{conductLines.at(-1)}</p></div></section>

  <section className={`${s.section} ${s.distinctions}`}><div className={s.wrap}><Heading title={sections[9].title} intro={distinctionsLines[0]}/><Reveal variant="body" className={s.distinctionGrid}>{distinctionsLines.slice(1,8).map((line,i)=>{const cut=line.indexOf(':');return <article key={line}><span>{String(i+1).padStart(2,'0')}</span><div><h3>{line.slice(0,cut)}</h3><p>{line.slice(cut+1).trim()}</p></div></article>;})}</Reveal><p className={s.note}>{distinctionsLines.at(-1)}</p></div></section>

  <section className={`${s.section} ${s.faqSection}`}><div className={s.wrap}><Heading title={sections[10].title}/><div className={s.faqGrid}>{faq.map(([question,answer],i)=><details key={question} open={faqOpen===i} onToggle={e=>{if(e.currentTarget.open)setFaqOpen(i);else if(faqOpen===i)setFaqOpen(null);}}><summary aria-expanded={faqOpen===i} aria-controls={`involved-faq-${i}`}><span>{question}</span><ChevronDown aria-hidden="true"/></summary><p id={`involved-faq-${i}`}>{answer}</p></details>)}</div></div></section>

  <section className={`${s.section} ${s.formSection}`} id="involved-enquiry"><div className={s.wrap}><Heading title={'General Get Involved Enquiry'} intro={'Share which participation pathway interests you.'}/><p className={s.formNotice}>{'Your enquiry will be sent to LIVE IN PEACE. Avoid including sensitive details in free-text fields.'}</p><form className={s.form} {...validation.formProps(handleSubmit)}>
    <div className={s.formGrid}>{formLabels().slice(0,13).map((label,i)=>{
      const id = 'involved-field-' + i;
      const kind = i===0 ? 'name' : i===4 ? 'email' : i===5 ? 'phone' : undefined;
      const attributes = validation.field(id, kind);
      return <label key={label} className={i===12?s.full:''}>{label}
        {i>=6 && i<=9 ? <select {...attributes} name={enquiryFieldNames[i]} required
          value={i===8?selectedPath:i===7?ageGroup:undefined}
          onChange={i===8?e=>setSelectedPath(e.target.value):i===7?e=>setAgeGroup(e.target.value):undefined}>
          <option value="">Select an option</option>
          {(i===8?paths.map(x=>x.title):i===9?['In person','Online','Hybrid']:i===7?['Under 18','18?24','25?59','60+']:['English','Other'])
            .map(option=><option key={option}>{option}</option>)}
        </select> : i>=10 ? <textarea {...attributes} name={enquiryFieldNames[i]} rows={i===12?3:2}/>
          : <input type={i===5?'tel':'text'} {...attributes} name={enquiryFieldNames[i]} required autoComplete="off"/>}
        {validation.error(id)}
      </label>;
    })}</div>
   {selectedPath&&[1,2,4,6,7].includes(paths.findIndex(x=>x.title===selectedPath))&&<fieldset className={s.branch}><legend>{'Additional details for this enquiry'}</legend>{((['Volunteer interests, relevant experience and preferred online/offline participation','Professional field, qualifications, expertise and proposed contribution','Club initiation location, institution and initial interests','Organisation type, website, contact role, official email and expected contribution','Donation enquiry: approved activity you may wish to support']))[paths.findIndex(x=>x.title===selectedPath)===1?0:paths.findIndex(x=>x.title===selectedPath)===2?1:paths.findIndex(x=>x.title===selectedPath)===4?2:paths.findIndex(x=>x.title===selectedPath)===6?3:4]&&<label>{selectedPath}<textarea rows="3"/></label>}</fieldset>}
   {ageGroup===('Under 18')&&<fieldset className={s.branch}><legend>{'Parent or guardian consent'}</legend><p>{'For minors, participation must use guardian-led consent and age-appropriate safeguarding arrangements.'}</p><label className={s.consent}><input type="checkbox" name="guardianConsent" {...validation.field('involved-guardian-consent')} required/><span>{'As the parent or guardian, I consent to this enquiry.'}</span></label>{validation.error('involved-guardian-consent')}</fieldset>}
   <label className={s.consent}><input type="checkbox" name="privacyConsent" {...validation.field('involved-privacy')} required/><span>{formLabels()[13]}</span></label>{validation.error('involved-privacy')}<label className={s.consent}><input type="checkbox" name="declaration" {...validation.field('involved-declaration')} required/><span>{formLabels()[14]}</span></label>{validation.error('involved-declaration')}<button className={s.formSubmit} type="submit" disabled={formSubmitting} aria-busy={formSubmitting}>{'Submit Enquiry'}<ArrowRight size={16}/></button><p className={s.formStatus} role="status" aria-live="polite">{formMessage}</p></form></div></section>

  <section className={s.cta}><img src="/assets/images/Get%20involved/get-involved-cta.webp" alt={'Community members looking toward a shared future at sunset'} loading="lazy" decoding="async"/><div className={s.ctaShade}/><div className={s.wrap}><h2>{CTA[0]}</h2>{paragraphs(CTA.slice(1,4))}<p className={s.brand}>LIVE IN PEACE<br/>{CTA[5]}</p><div className={s.actions}>{CTA.slice(7).map((line,i)=>{const label=line;return <LocaleAnchor className={(i===0?s.goldButton:s.outlineButton) + ' motion-cta'} href={['/join-membership','/programmes/volunteers','/contact#contact-form','/get-involved/partnerships'][i]} key={label}>{label}<ArrowRight size={15}/></LocaleAnchor>;})}</div></div><div className={s.wave}/></section>
 </main><SiteFooter/></div>;
}
