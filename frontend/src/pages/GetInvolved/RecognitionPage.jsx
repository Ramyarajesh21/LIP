import { Reveal } from '../../components/common/Reveal.jsx';
import { PrimaryHeading } from '../../components/common/SectionHeading.jsx';
import { LocaleAnchor } from '../../locale.jsx';
import { useEffect, useState } from 'react';
import { ArrowRight } from "lucide-react";
import { Award, BadgeCheck, BookOpen, Check, ChevronDown, CircleHelp, ClipboardCheck, FileCheck2, FileWarning, GraduationCap, HandHeart, HeartHandshake, Landmark, Leaf, LockKeyhole, Megaphone, Network, Scale, Search, ShieldCheck, Star, UsersRound } from 'lucide-react';
import { SiteHeader } from '../../components/layout/SiteHeader.jsx';
import { SiteFooter } from '../../components/layout/SiteFooter.jsx';
import { recognitionContent } from './recognitionContent.js';
import s from './RecognitionPage.module.css';

const objectiveIcons=[HandHeart,GraduationCap,BookOpen,HeartHandshake,UsersRound,ShieldCheck,Star,BookOpen];
const frameworkIcons=[Award,GraduationCap,BookOpen,HandHeart,UsersRound,Landmark,Star];
const awardIcons=[HeartHandshake,Scale,HandHeart,GraduationCap,UsersRound,Network,Leaf,Star];
const processIcons=[FileCheck2,Search,BookOpen,UsersRound,Scale,ShieldCheck,Megaphone,ClipboardCheck];
const criteriaIcons=[HeartHandshake,ShieldCheck,Scale,UsersRound,Check,Star,HandHeart,FileCheck2,LockKeyhole];
const ethicsIcons=[FileCheck2,Scale,UsersRound,ShieldCheck,LockKeyhole,BadgeCheck,Check,HeartHandshake,FileWarning,ClipboardCheck];
const verificationIcons=[BadgeCheck,UsersRound,BookOpen,FileCheck2,ShieldCheck,ClipboardCheck,Search,Check];
const supportIcons=[FileCheck2,Scale,MessageIcon,Search,FileWarning,ShieldCheck];
const eventIcons=[Award,GraduationCap,BookOpen,HandHeart,UsersRound,Landmark,HeartHandshake];
function MessageIcon(p){return <CircleHelp {...p}/>;}
function SectionTitle({ titleTag: Title = 'h2', children,subtitle,center=false}){return <header className={`${s.title}${center?' '+s.center:''}`}><Title>{children}</Title>{subtitle&&<p>{subtitle}</p>}</header>;}
function Checks({items,icons=[],numbered=false,className=''}){return <ul className={`${s.checks} ${className}`}>{items.map((item,i)=>{const Icon=icons[i]||Check;return <li key={`${i}-${item}`}>{numbered?<span className={s.number}>{i+1}</span>:<Icon aria-hidden="true"/>}<span>{item}</span></li>;})}</ul>;}
function splitLetters(lines){const result=[];let item=null;for(const line of lines){const m=line.match(/^([A-G])\.\s+(.+)$/);if(m){item={letter:m[1],title:m[2],lines:[]};result.push(item);}else if(item)item.lines.push(line);}return result;}
function paragraphs(lines,cls=''){return lines.filter(Boolean).map((line,i)=><p className={cls} key={`${i}-${line}`}>{line}</p>);}
export function RecognitionPage(){
 const [certificateIndex,setCertificateIndex]=useState(0);const c=recognitionContent.en;const sections=c.sections;
 useEffect(()=>{const oldTitle=document.title;const desc=document.querySelector('meta[name="description"]');const oldDesc=desc?.content;document.title=c.seo.title;desc?.setAttribute('content',c.seo.description);return()=>{document.title=oldTitle;if(desc&&oldDesc)desc.setAttribute('content',oldDesc);};},[c,"en"]);
 const awards=sections[3].lines.slice(3,19);const awardRows=Array.from({length:8},(_,i)=>[awards[i*2],awards[i*2+1]]);
 const frameworks=splitLetters(sections[2].lines);const certificates=splitLetters(sections[4].lines);const selected=certificates[certificateIndex];
 const process=sections[5].lines.filter(x=>/^Step \d/.test(x)).map(line=>{const i=sections[5].lines.indexOf(line);return[line.replace(/^Step \d+\s*[–-]\s*/,''),sections[5].lines[i+1]];});
 const criteria=sections[6].lines.slice(2,11);const ethics=sections[7].lines.slice(2,12);const verification=sections[8].lines.slice(3,11);const appeals=sections[9].lines.slice(2,8);const events=sections[10].lines.slice(2,9);const clarifications=sections[11].lines.slice(2,8);
 const hero=sections[0].lines;const why=sections[1].lines;const final=sections[12].lines;const awardDisclaimer=sections[3].lines.slice(-2);const certificateLevels=certificates.find(x=>x.letter==='E')?.lines.filter(x=>/[123]/.test(x))||[];
 return <div className={s.page} lang="en"><a className="skip-link" href="#recognition-main">Skip to main content</a><SiteHeader /><main id="recognition-main">
  <section data-hero="photo" className={s.hero} aria-labelledby="recognition-title"><img src="/assets/images/Get%20involved/recognition-awards-certification/recognition-hero.webp" alt={'A trophy, certificate and books representing recognition and learning'} fetchPriority="high"/><div data-hero-shade="" className={s.heroShade}/><div className={s.wrap + ' hero-entrance'}><p className={s.eyebrow}>{'LIVE IN PEACE'}</p><h1 id="recognition-title">{hero[0]}</h1><h2>{hero[1]}</h2><span className={s.goldRule}/></div><div className={s.heroWave}/></section>

  <section className={`${s.section} ${s.why}`}><div className={s.wrap}><div className={s.whyCopy}><SectionTitle titleTag={PrimaryHeading}>{sections[1].title}</SectionTitle>{paragraphs(hero.slice(2,5),s.heroCopy)}{paragraphs(why.slice(0,2))}<p className={s.lead}>{why[2]}</p><p className={s.principle}>{why.at(-1)}</p></div><Reveal variant="group" className={s.objectives}>{why.slice(3,11).map((text,i)=>{const Icon=objectiveIcons[i];return <article key={text}><Icon aria-hidden="true"/><p>{text}</p></article>;})}</Reveal></div></section>

  <section className={`${s.section} ${s.framework}`} id="recognition-framework"><div className={s.wrap}><SectionTitle center subtitle={sections[2].lines[0]}>{sections[2].title}</SectionTitle><Reveal variant="group" className={s.frameworkGrid}>{frameworks.map((item,i)=>{const Icon=frameworkIcons[i];const marker=item.lines.findIndex(x=>/^Examples:/.test(x));const before=marker>=0?item.lines.slice(0,marker):item.lines;const examples=marker>=0?item.lines.slice(marker+1):[];return <article className={i===6?s.special:''} key={item.letter}><Icon aria-hidden="true"/><h3>{item.title}</h3>{paragraphs(before)}{examples.length>0&&<details><summary>{'Examples'}<ChevronDown aria-hidden="true"/></summary><Checks items={examples}/></details>}</article>;})}</Reveal></div></section>

  <section className={s.awards} id="recognition-awards"><div className={s.wrap}><SectionTitle center>{sections[3].title}</SectionTitle><p className={s.awardIntro}>{sections[3].lines[0]}</p><Reveal variant="group" className={s.awardGrid}>{awardRows.map(([title,focus],i)=>{const Icon=awardIcons[i];return <article key={title}><div className={s.medallion}><span/><Icon aria-hidden="true"/><span/></div><h3>{title}</h3><p>{focus}</p></article>;})}</Reveal><p className={s.awardNotice}>{awardDisclaimer[0]}</p><p className={s.awardNote}>{awardDisclaimer[1]}</p></div></section>

  <section className={`${s.section} ${s.certificates}`}><div className={s.wrap}><SectionTitle subtitle={sections[4].lines[0]}>{sections[4].title}</SectionTitle><div className={s.certificateGrid}><div className={s.certificateNav} role="tablist" aria-label={'Certificate categories'}>{certificates.map((item,i)=><button type="button" role="tab" id={`certificate-tab-${i}`} aria-selected={certificateIndex===i} aria-controls="certificate-panel" tabIndex={certificateIndex===i?0:-1} key={item.letter} onClick={()=>setCertificateIndex(i)} onKeyDown={event=>{const delta=event.key==="ArrowRight"||event.key==="ArrowDown"?1:event.key==="ArrowLeft"||event.key==="ArrowUp"?-1:event.key==="Home"?-certificateIndex:event.key==="End"?certificates.length-1-certificateIndex:0;if(delta){event.preventDefault();const index=(certificateIndex+delta+certificates.length)%certificates.length;setCertificateIndex(index);document.getElementById(`certificate-tab-${index}`)?.focus();}}}>{item.title}</button>)}</div><figure className={s.certificateFigure}><img src="/assets/images/Get%20involved/recognition-awards-certification/Certificate.webp" alt={'Specimen certificate design preview; not valid or issued'} loading="lazy" decoding="async"/><span className={s.specimen}>{'SPECIMEN • NOT VALID'}</span><figcaption>{'Illustrative design only. This is not an officially issued certificate.'}</figcaption></figure><div className={s.certificateDetail} role="tabpanel" id="certificate-panel" aria-labelledby={`certificate-tab-${certificateIndex}`}><h3>{selected?.title}</h3>{paragraphs((selected?.lines||[]).filter(line=>!certificateLevels.includes(line)))}{certificateLevels.length>0&&selected?.letter==='E'&&<div className={s.levels}><h4>{'Proposed internal educator recognition levels'}</h4>{certificateLevels.map((level,i)=><p key={level}><span>{i+1}</span>{level}</p>)}</div>}</div></div></div></section>

  <section className={`${s.section} ${s.process}`}><div className={s.wrap}><SectionTitle subtitle={sections[5].lines[0]}>{sections[5].title}</SectionTitle><Reveal variant="group" className={s.processGrid}>{process.map(([title,body],i)=>{const Icon=processIcons[i];return <article key={title}><span>{i+1}</span><Icon aria-hidden="true"/><h3>{title}</h3><p>{body}</p></article>;})}</Reveal>{<p className={s.note}>{sections[5].lines[1]}</p>}</div></section>

  <section className={`${s.section} ${s.criteria}`}><div className={s.wrap}><SectionTitle subtitle={sections[6].lines[0]}>{sections[6].title}</SectionTitle><Checks items={criteria} icons={criteriaIcons}/>{paragraphs(sections[6].lines.slice(11),s.note)}</div></section>

  <section className={`${s.section} ${s.ethics}`}><div className={s.wrap}><SectionTitle subtitle={sections[7].lines[0]}>{sections[7].title}</SectionTitle><Checks items={ethics} icons={ethicsIcons}/>{paragraphs(sections[7].lines.slice(12),s.note)}</div></section>

  <section className={`${s.section} ${s.verify}`} id="certificate-verification"><div className={s.wrap}><div className={s.verifyIntro}><BadgeCheck aria-hidden="true"/><div><SectionTitle>{sections[8].title}</SectionTitle>{paragraphs(sections[8].lines.slice(0,3))}</div></div><div className={s.verifyGrid}><Checks items={verification} icons={verificationIcons}/><div className={s.verifyPanel}><label htmlFor="certificate-number">{'Certificate number'}</label><input id="certificate-number" disabled placeholder={'Verification service is not available yet'}/><button type="button" disabled>{'Verify Certificate'}<Search aria-hidden="true"/></button>{paragraphs(sections[8].lines.slice(11),s.note)}<small>{'Preview only. No certificate has been checked or verified.'}</small></div></div></div></section>

  <section className={`${s.section} ${s.appeals}`}><div className={s.wrap}><SectionTitle subtitle={sections[9].lines[0]}>{sections[9].title}</SectionTitle><Checks items={appeals} icons={[FileCheck2,Scale,MessageIcon,Search,FileWarning,ShieldCheck]}/><p className={s.note}>{sections[9].lines.at(-1)}</p></div></section>

  <section className={`${s.section} ${s.events}`}><div className={s.wrap}><SectionTitle subtitle={sections[10].lines[0]}>{sections[10].title}</SectionTitle><Reveal variant="group" className={s.eventGrid}>{events.map((text,i)=>{const Icon=eventIcons[i];return <article key={text}><Icon aria-hidden="true"/><p>{text}</p></article>;})}</Reveal>{paragraphs(sections[10].lines.slice(9),s.note)}</div></section>

  <section className={`${s.section} ${s.clarification}`}><div className={s.wrap}><div className={s.clarifyHead}><ShieldCheck aria-hidden="true"/><div><SectionTitle>{sections[11].title}</SectionTitle><p>{sections[11].lines[0]}</p><p>{sections[11].lines[1]}</p></div></div><Checks items={clarifications} icons={[ShieldCheck,GraduationCap,Scale,BriefcaseIcon,GraduationCap,Landmark]}/><p className={s.note}>{sections[11].lines.at(-1)}</p></div></section>


  <section className={s.cta} id="nomination-note"><img src="/assets/images/Get%20involved/recognition-awards-certification/recognition-cta.webp" alt={'Community members standing together at sunset'} loading="lazy" decoding="async"/><div className={s.ctaShade}/><div className={s.wrap}><h2>{final[0]}</h2>{paragraphs(final.slice(1,3))}<strong>{final[3]}</strong><p className={s.ctaNote}>{final[9]}</p><div className={s.actions}>{final.slice(5,9).map((label,i)=><LocaleAnchor className={(i===0?s.goldButton:s.outlineButton) + ' motion-cta'} href={["#recognition-framework","#nomination-note","#certificate-verification","/contact#contact-form"][i]} key={label}>{label}<ArrowRight size={16}/></LocaleAnchor>)}</div></div><div className={s.ctaWave}/></section>
 </main><SiteFooter/></div>;
}
function BriefcaseIcon(p){return <Landmark {...p}/>;}
