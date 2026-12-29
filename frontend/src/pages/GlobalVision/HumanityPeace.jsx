import { Reveal, RevealImage } from '../../components/common/Reveal.jsx';
import { PrimaryHeading } from '../../components/common/SectionHeading.jsx';
import { useLocale, LocaleLink as Link } from '../../locale.jsx';
﻿import { useState } from 'react';
import {
  ArrowUpRight, BookOpen, BriefcaseBusiness, ChartNoAxesCombined, Check,
  Earth, GraduationCap, HandHeart, Handshake, Heart, HeartPulse,
  House, Landmark, Languages, Leaf, MessageCircle, Network, Scale, ShieldCheck,
  Smile, Sprout, Target, UserRound, UsersRound
} from 'lucide-react';
import { useMetadata } from '../LearningCentre/LearningShared.jsx';
import content from './peace.json';
import s from './HumanityPeace.module.css';

const path = '/global-vision/humanity-global-peace';
const assets = '/assets/images/global vision/humanity global peace/';
const aspects = [UsersRound, Heart, MessageCircle, ShieldCheck, Scale, HandHeart, Sprout, Leaf];
const benefits = [GraduationCap, HeartPulse, UsersRound, ChartNoAxesCombined, Network, Leaf, UserRound];
const stages = [Smile, House, UsersRound, BriefcaseBusiness, Landmark, Earth];
const pillars = [UserRound, Heart, Scale, Handshake, Earth];
const initiatives = [
  ['humanity-education', BookOpen], ['cultural-understanding', Languages],
  ['youth-global-peace', UsersRound], ['global-community-cooperation', Sprout],
  ['peace-through-knowledge', GraduationCap]
];

function Share({label, c}) {
  const [status, setStatus] = useState('');
  const { hrefFor } = useLocale();
  const url = window.location.origin + hrefFor(path);
  async function share() {
    setStatus('');
    if (navigator.share) {
      try {
        await navigator.share({title:c.heading, text:c.slogan, url});
        return;
      } catch (error) {
        if (error.name === 'AbortError') return;
      }
    }
    try {
      await navigator.clipboard.writeText(url);
      setStatus('copied');
    } catch {
      setStatus('manual');
    }
  }
  return <div className={s.share}>
    <button className="motion-cta" type="button" onClick={share}>{label}<ArrowUpRight/></button>
    <div role="status">
      {status === 'copied' && (c === content.en ? 'Link copied' : 'இணைப்பு நகலெடுக்கப்பட்டது')}
      {status === 'manual' && <input aria-label={label} readOnly value={url} onFocus={e=>e.target.select()}/>}
    </div>
  </div>;
}

function List({items}) {
  return <ul>{items.map(item => <li key={item}><Check/>{item}</li>)}</ul>;
}

function Tiles({items, icons, className=''}) {
  return <Reveal className={s.tiles+' '+className}>
    {items.map((item,i) => {
      const Icon = icons[i];
      const [title,body] = Array.isArray(item) ? item : [item];
      return <article key={title}>
        <div><Icon/>{title}</div>{body && <p>{body}</p>}
      </article>;
    })}
  </Reveal>;
}

function Photo({ as: Image = 'img', name, alt}) {
  return <Image src={assets+name+'.jpg'} loading="lazy" alt={alt} width="600" height="360"/>;
}

export default function HumanityPeace() {
  const { language: lang } = useLocale();
  const c = content[lang];
  const english = lang === 'en';
  const member = english ? '/get-involved/membership' : '/ta/join-membership';
  const participate = english ? '/get-involved' : '/ta/get-involved';
  useMetadata(c,lang,path);
  return <>
    <a className="skip-link" href="#humanity">{english ? 'Skip to content' : 'உள்ளடக்கத்திற்குச் செல்லவும்'}</a>
    <main id="humanity" className={s.page} lang={lang} key={lang}>
      <section data-hero="panorama" data-full-photo="" className={s.hero}>
        <img src={assets+'hero.png'} alt={c.slogan} width="2172" height="724" fetchPriority="high"/>
        <div className={s.copy + ' hero-entrance'}>
          <strong>{english ? 'Global Vision' : c.heading}</strong>
          <h1>{c.heading}</h1>
          <h2>{c.slogan}</h2>
          <p>{c.intro}</p>
          <div className={s.actions}>
            <Link className="motion-cta" to={member}>{c.actions[0]}<ArrowUpRight/></Link>
            <Link className="motion-cta" to={participate}>{c.actions[1]}<ArrowUpRight/></Link>
            <Share label={c.actions[2]} c={c}/>
          </div>
        </div>
        <svg className={s.curve} viewBox="0 0 1000 80" preserveAspectRatio="none" aria-hidden="true">
          <path fill="#fffcf3" stroke="#ffda44" strokeWidth="7" d="M-5 20 Q120 95 380 63 T700 60 Q900 90 1005 6 V100 H-5Z"/>
        </svg>
      </section>

      <div className={s.wrap}>
        <section className={s.split}>
          <Photo as={RevealImage} name="meaning-of-humanity" alt={c.meaning}/>
          <div>
            <PrimaryHeading>{c.meaning}</PrimaryHeading><p>{c.definition}</p><p>{c.meaningEnd}</p>
            <details><summary>{c.slogan}</summary>{c.vision.map(v=><p key={v}>{v}</p>)}</details>
          </div>
          <div><h3>{c.means}</h3><Tiles items={c.aspects} icons={aspects} className={s.aspects}/></div>
        </section>
        <section className={s.why}>
          <Reveal variant="body"><h2>{c.why}</h2>{c.need.map(line=><p key={line}>{line}</p>)}</Reveal>
          <div><h3>{c.opportunities}</h3><Tiles items={c.benefits} icons={benefits}/><p>{c.peaceEnd}</p></div>
        </section>
        <section className={s.journey}>
          <div><h2>{c.journey}</h2><p>{c.journeyIntro}</p></div>
          <Tiles items={c.stages} icons={stages}/>
        </section>
        <section className={s.split}>
          <Photo as={RevealImage} name="humanity-beyond-differences" alt={c.beyond}/>
          <div>
            <h2>{c.beyond}</h2><p>{c.diversity}</p>
            <details><summary>{c.respect}</summary><List items={c.groups}/></details>
            {c.identity.map(line=><p key={line}>{line}</p>)}
          </div>
          <div><h3>{c.pillarsTitle}</h3><Tiles items={c.pillars} icons={pillars}/></div>
        </section>

        <section className={s.initiatives}>
          <h2>{c.initiativesTitle}</h2>
          <p>{english ? 'Proposed activities for education and community cooperation' : 'கல்வி மற்றும் சமூக ஒத்துழைப்புக்கான முன்மொழியப்பட்ட செயல்பாடுகள்'}</p>
          <Reveal className={s.cards}>
            {c.initiatives.map(({title,intro,items},i) => {
              const [name,Icon] = initiatives[i];
              return <article key={name}>
                <Photo name={name} alt={title}/>
                <details>
                  <summary><Icon/><strong>{title}</strong><span>{intro}</span></summary>
                  <List items={items}/>
                </details>
              </article>;
            })}
          </Reveal>
        </section>

        <div className={s.community}>
          <section>
            <div><HandHeart/><h2>{c.everyday}</h2><p>{c.everydayIntro}</p><strong>{c.choicesEnd}</strong></div>
            <div><b>{c.contribute}</b><List items={c.choices}/></div>
          </section>
          <section>
            <Earth className={s.globe} aria-hidden="true"/>
            <UsersRound/><h2>{c.community}</h2><p>{c.communityIntro}</p>
            <details><summary>{c.membersTitle}</summary><List items={c.members}/></details>
            <p>{c.voluntary}</p>
          </section>
        </div>
        <section className={s.commitment}>
          <Photo as={RevealImage} name="global-responsibility" alt={c.commitment}/>
          <Reveal variant="body"><Target/><h2>{c.commitment}</h2><p>{c.scope}</p></Reveal>
          <div><b>{c.commits}</b><List items={c.pledges}/></div>
        </section>
      </div>

      <section className={s.closing}>
        <Photo name="shared-future-cta" alt={c.slogan}/>
        <div><h2>{c.message}</h2><h3>{c.final}</h3>
          <p>{c.closing.slice(0,5).join(' ')}</p><p>{c.closing[5]}</p><p>{c.closing[6]}</p>
        </div>
        <div className={s.actions}>
          <Link className="motion-cta" to={member}>{c.links[0]}<ArrowUpRight/></Link>
          <Link className="motion-cta" to={member}>{c.links[1]}<ArrowUpRight/></Link>
          <Link className="motion-cta" to="/get-involved/partnerships">{c.links[2]}<ArrowUpRight/></Link>
          <Share label={c.links[3]} c={c}/>
        </div>
      </section>
    </main>
  </>;
}
