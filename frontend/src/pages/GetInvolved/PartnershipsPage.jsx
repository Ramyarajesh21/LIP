import { Reveal, RevealImage } from '../../components/common/Reveal.jsx';
import { PrimaryHeading } from '../../components/common/SectionHeading.jsx';
import { useEffect, useLayoutEffect, useState } from 'react';
import { ArrowRight, Building2, Check, Compass, FileText, Globe2, HandHeart, Heart, HeartPulse, Landmark, Leaf, LockKeyhole, MessageCircle, Network, Scale, ShieldCheck, Sprout, Target, UsersRound, BookOpen, GraduationCap, Eye, BadgeCheck, ClipboardList, Lightbulb } from 'lucide-react';
import { useLocation } from 'react-router-dom';
import { SiteHeader } from '../../components/layout/SiteHeader.jsx';
import { SiteFooter } from '../../components/layout/SiteFooter.jsx';
import { partnershipContent } from './partnershipContent.js';
import s from './PartnershipsPage.module.css';
import { useFormValidation } from '../../hooks/useFormValidation.jsx';
import { attachmentError, submitForm } from '../../api/submissionApi.js';

const base='/assets/images/Get involved/Partnership/';
const objectiveIcons=[GraduationCap,HeartPulse,UsersRound,Target,HandHeart,Leaf,BookOpen,Globe2];
const principleIcons=[Network,Heart,UsersRound,Compass,Eye,BadgeCheck,ShieldCheck,LockKeyhole,BookOpen,HandHeart];
const requirementIcons=[Building2,Target,Heart,UsersRound,ShieldCheck,Eye,Check,Scale];
const journeyIcons=[MessageCircle,Eye,UsersRound,FileText,BadgeCheck,FileText,Compass,ClipboardList];
const governanceIcons=[[ShieldCheck,UsersRound,BookOpen,MegaphoneSafe],[LockKeyhole,Eye,Check,ShieldCheck,LockKeyhole],[FileText,ClipboardList,Eye,Target],[Landmark,LockKeyhole,BadgeCheck]];
const impactIcons=[Network,Building2,BookOpen,UsersRound,HandHeart,UsersRound,HeartPulse,Leaf,MessageCircle,Lightbulb];

function MegaphoneSafe(props){return <ShieldCheck {...props}/>;}
function Photo({ as: Image = 'img', file,alt='',className='',eager=false,position}){return <Image className={className} src={base+file} alt={alt} loading={eager?'eager':'lazy'} fetchPriority={eager?'high':'auto'} decoding="async" style={position?{objectPosition:position}:undefined}/>;}
function Heading({ titleTag: Title = 'h2', title,intro,eyebrow}){return <header className={s.heading}>{eyebrow&&<p className={s.eyebrow}>{eyebrow}</p>}<Title>{title}</Title>{intro&&<p>{intro}</p>}</header>;}
function Checks({items,icons=[]}){return <ul className={s.checks}>{items.map((item,i)=>{const Icon=icons[i]||Check;return <li key={`${i}-${item}`}><Icon aria-hidden="true"/>{item}</li>;})}</ul>;}

export function PartnershipsPage(){
 const validation=useFormValidation();
 const [formStatus,setFormStatus]=useState('');
 const [submitting,setSubmitting]=useState(false);
 const c=partnershipContent.en;
 const {key,hash}=useLocation();
 useLayoutEffect(()=>{if(!hash)window.scrollTo({top:0,left:0,behavior:'instant'});},[key,hash]);
 useEffect(()=>{
  const prevTitle=document.title;
  const tags=['meta[name="description"]','meta[property="og:title"]','meta[property="og:description"]'].map(selector=>document.querySelector(selector));
  const prevValues=tags.map(tag=>tag?.content);
  document.title=c.title;
  tags[0]?.setAttribute('content',c.description);tags[1]?.setAttribute('content',c.title);tags[2]?.setAttribute('content',c.description);
  setFormStatus('');
  return()=>{document.title=prevTitle;tags.forEach((tag,i)=>{if(tag&&prevValues[i])tag.setAttribute('content',prevValues[i]);});};
 },[c]);
 const labels=c.formLabels;
 const handleSubmit=async event=>{event.preventDefault();if(submitting)return;const form=event.currentTarget;const values=new FormData(form);const selectedFile=values.get('documents');const file=selectedFile?.size>0?selectedFile:null;const fileError=attachmentError(file);if(fileError){setFormStatus(fileError);return;}const payload=Object.fromEntries([...values.entries()].filter(([key,value])=>key!=='documents'&&key!=='privacyConsent'&&typeof value==='string'));payload.privacyConsent=values.get('privacyConsent')!==null;setSubmitting(true);setFormStatus('Submitting your partnership enquiry…');try{const result=await submitForm('partnership-enquiries',payload,file,'documents');form.reset();setFormStatus(result.attachmentStatus==='quarantined'?'Your enquiry was submitted. The attachment is quarantined pending security scanning.':'Your enquiry was submitted.');}catch(error){setFormStatus(error.message||'The submission could not be completed. Please try again later.');}finally{setSubmitting(false);}};
 return <div className={s.shell} lang={c.lang}>
  <a className="skip-link" href="#partnership-main">{'Skip to main content'}</a>
  <SiteHeader />
  <main className={s.page} id="partnership-main">
   <section data-hero="story" className={s.hero} aria-labelledby="partnership-title"><Photo file="corporate.webp" alt="Professionals from different backgrounds discussing a shared collaboration" className={s.heroImage} eager position="center 48%"/><div data-hero-shade="" className={s.heroOverlay}/><div className={s.heroInner + ' hero-entrance'}><p className={s.heroEyebrow}>LIVE IN PEACE · {'Partnerships'}</p><h1 id="partnership-title">{c.heroTitle}</h1><span className={s.goldRule}/><p data-hero-lead="" className={s.heroLead}>{c.heroLead}</p><div className={s.actions}><a className={s.goldButton + ' motion-cta'} href="#partnership-enquiry">{c.actions[0]}<ArrowRight size={16} aria-hidden="true"/></a><a className={s.outlineButton + ' motion-cta'} href="#opportunities">{c.actions[1]}<ArrowRight size={16} aria-hidden="true"/></a><a className={s.outlineButton + ' motion-cta'} href="#partnership-enquiry">{c.actions[2]}<ArrowRight size={16} aria-hidden="true"/></a></div></div><div className={s.heroEdge}/></section>

   <section className={`${s.section} ${s.ivory}`}><div className={s.container}><Heading titleTag={PrimaryHeading} title={c.whyTitle} intro={c.whyIntro}/><p>{c.heroBody}</p><p>{c.heroMore}</p><p>{c.heroEnd}</p><Reveal variant="body" className={s.objectives}>{c.objectives.map((item,i)=>{const Icon=objectiveIcons[i];return <article key={item}><Icon aria-hidden="true"/><p>{item}</p></article>;})}</Reveal></div></section>

   <section className={s.section}><div className={s.container}><Heading title={c.eligibleTitle} intro={c.eligibleIntro}/><Reveal variant="group" className={s.organisationGrid}>{c.organisations.map(([title,body,file])=><article key={title}><Photo file={file} alt="Illustrative photograph of an organisation relevant to partnership"/><div><h3>{title}</h3><p>{body}</p></div></article>)}</Reveal><p className={s.notice}><ShieldCheck aria-hidden="true"/>{c.eligibilityNotice}</p></div></section>

   <section className={`${s.section} ${s.greenWash}`}><div className={s.container}><Heading title={c.principlesTitle} intro={c.principlesIntro}/><Reveal variant="group" className={s.principleGrid}>{c.principles.map(([title,body],i)=>{const Icon=principleIcons[i];return <article key={title}><span><Icon aria-hidden="true"/></span><h3>{title}</h3><p>{body}</p></article>;})}</Reveal></div></section>

   <section className={`${s.section} ${s.ivory}`} id="opportunities"><div className={s.container}><Heading title={c.typesTitle} intro={c.typesIntro}/><Reveal variant="body" className={s.typeGrid}>{c.types.map(([title,description,items,file])=><article key={title}><div className={s.typePhoto}><Photo file={file} alt=""/></div><div className={s.typeBody}><h3>{title}</h3><p>{description}</p><Checks items={items}/>{c.typeNotes.includes('These activities are educational and do not replace professional medical services.')&&title===c.types[1][0]&&<p className={s.smallNote}>{c.typeNotes[0]}</p>}</div></article>)}</Reveal></div></section>

   <section className={s.section}><div className={s.container}><Heading title={c.requirementsTitle} intro={c.requirementsIntro}/><div className={s.requirements}>{c.requirements.map((item,i)=>{const Icon=requirementIcons[i];return <article key={item}><Icon aria-hidden="true"/><p>{item}</p></article>;})}</div><p className={s.note}>{c.requirementsEnd}</p></div></section>

   <section className={`${s.section} ${s.greenWash}`}><div className={s.container}><Heading title={c.journeyTitle} intro={c.journeyIntro}/><ol className={s.journey}>{c.journey.map(([title,body],i)=>{const Icon=journeyIcons[i];return <li key={title}><span className={s.journeyNumber}>{i+1}</span><Icon aria-hidden="true"/><h3>{title}</h3><p>{body}</p></li>;})}</ol><p className={s.notice}><ShieldCheck aria-hidden="true"/>{c.eligibilityNotice}</p></div></section>

   <section className={s.section}><div className={s.container}><Heading title={c.rolesTitle}/><Reveal variant="body" className={s.roleColumns}><article className={s.lipPanel}><h3><Sprout aria-hidden="true"/>LIVE IN PEACE</h3><Checks items={c.lipRoles}/></article><article className={s.partnerPanel}><h3><UsersRound aria-hidden="true"/>{c.partnerLabel}</h3><Checks items={c.partnerRoles}/></article></Reveal><p className={s.note}>{c.rolesEnd}</p></div></section>

   <section className={`${s.section} ${s.ivory}`}><div className={`${s.container} ${s.mouGrid}`}><div><Heading title={c.mouTitle} intro={c.mouIntro}/><Photo as={RevealImage} file="mou-agreement.webp" alt="People reviewing and signing a generic written agreement" className={s.mouPhoto}/></div><Reveal variant="body" className={s.mouCopy}><h3>{c.mouLead}</h3><Checks items={c.mouItems}/><p className={s.notice}><Scale aria-hidden="true"/>{c.mouEnd}</p></Reveal></div></section>

   <section className={`${s.section} ${s.greenWash}`}><div className={s.container}><Heading title={c.governanceTitle} intro={c.governanceIntro}/><div className={s.governanceGrid}>{c.governance.map(([title,items],i)=><article key={title}><span><ShieldCheck aria-hidden="true"/></span><h3>{title}</h3><Checks items={items} icons={governanceIcons[i]}/></article>)}</div></div></section>

   <section className={s.section}><div className={s.container}><Heading title={c.impactTitle} intro={c.impactIntro}/><Reveal variant="group" className={s.impactGrid}>{c.indicators.map((item,i)=>{const Icon=impactIcons[i];return <article key={item}><Icon aria-hidden="true"/><h3>{item}</h3></article>;})}</Reveal><p className={s.note}>{c.impactEnd}</p></div></section>

   <section className={`${s.section} ${s.formSection}`} id="partnership-enquiry"><div className={s.container}><Heading title={c.formTitle} intro={c.formIntro}/><p className={s.formStatus}><ShieldCheck aria-hidden="true"/>{'Online submissions are available. Attachments remain quarantined pending security scanning.'}</p>{c.formTranslationsDraft&&<p className={s.translationNote}>{c.formTranslationsDraft}</p>}
    <form className={s.form} {...validation.formProps(handleSubmit)}>
     <label>{labels.org}<input name="organisation" autoComplete="organization"/></label>
     <label>{labels.type}<select name="organisationType" defaultValue=""><option value="">—</option>{c.formTypes.map(item=><option key={item}>{item}</option>)}</select></label>
     <label>{labels.country}<input name="country" autoComplete="country-name"/></label>
     <label>{labels.region}<input name="region" autoComplete="address-level1"/></label>
     <label>{labels.city}<input name="city" autoComplete="address-level2"/></label>
     <label>{labels.website}<input name="website" type="url" autoComplete="url" {...validation.field('partnership-website')}/>{validation.error('partnership-website')}</label>
     <label>{labels.person}<input name="contactPerson" autoComplete="name" required {...validation.field('partnership-person', 'name')}/>{validation.error('partnership-person')}</label>
     <label>{labels.designation}<input name="designation" autoComplete="organization-title"/></label>
     <label>{labels.email}<input name="email" type="email" autoComplete="email" required {...validation.field('partnership-email', 'email')}/>{validation.error('partnership-email')}</label>
     <label>{labels.phone}<input name="phone" type="tel" autoComplete="tel" required {...validation.field('partnership-phone', 'phone')}/>{validation.error('partnership-phone')}</label>
     <label>{labels.area}<select name="partnershipArea" defaultValue=""><option value="">—</option>{c.formAreas.map(item=><option key={item}>{item}</option>)}</select></label>
     <label className={s.fullField}>{labels.brief}<textarea name="brief" rows="4"/></label>
     <label className={s.fullField}>{labels.support}<textarea name="expectedSupport" rows="3"/></label>
     <label className={`${s.fullField} ${s.fileField}`}>{labels.documents}<input type="file" name="documents" accept=".pdf,.jpg,.jpeg,.png,.docx,application/pdf,image/jpeg,application/vnd.openxmlformats-officedocument.wordprocessingml.document" aria-describedby="upload-unavailable"/><small id="upload-unavailable">{'One optional file, up to 10 MiB. Uploaded files remain quarantined pending scanning.'}</small></label>
     <label className={`${s.fullField} ${s.consent}`}><input type="checkbox" name="privacyConsent" {...validation.field('partnership-privacy')} required/><span>{labels.consent} *</span></label>{validation.error('partnership-privacy')}
     <div className={s.formFooter}><button className={s.goldButton} type="submit" disabled={submitting} aria-busy={submitting}>{labels.submit}<ArrowRight size={16} aria-hidden="true"/></button>{formStatus&&<p role="status" aria-live="polite" className={s.submitStatus}>{formStatus}</p>}</div>
    </form>
    <p className={s.notice}><ShieldCheck aria-hidden="true"/>{'Submitted partnership enquiries are sent for review. Uploaded files remain quarantined pending security scanning.'}</p>
   </div></section>

   <section className={s.closing}><Photo file="closing-cta.webp" alt="Community members standing together at sunrise"/><div className={s.closingShade}/><div className={s.closingContent}><p className={s.heroEyebrow}>A SHARED COMMITMENT</p><h2>{c.closingTitle}</h2><h3>{c.closingBody}</h3><p>{c.closingText}</p><p>{c.closingMore}</p><strong>{c.closingLine}</strong><div className={s.actions}><a className={s.goldButton + ' motion-cta'} href="#partnership-enquiry">{c.closingActions[0]}<ArrowRight size={16} aria-hidden="true"/></a><a className={s.outlineButton + ' motion-cta'} href="#partnership-enquiry">{c.closingActions[1]}<ArrowRight size={16} aria-hidden="true"/></a><a className={s.outlineButton + ' motion-cta'} href="#partnership-enquiry">{c.closingActions[2]}<ArrowRight size={16} aria-hidden="true"/></a></div></div></section>
  </main><SiteFooter/>
 </div>;
}
