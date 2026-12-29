import { Reveal, RevealImage } from '../../components/common/Reveal.jsx';
import { PrimaryHeading } from '../../components/common/SectionHeading.jsx';
import { useLocale, LocaleLink as Link } from '../../locale.jsx';
import { useLayoutEffect, useRef, useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import {
  ArrowRight, ArrowUpRight, Baby, BookOpen, Brain, BriefcaseBusiness,
  ChartNoAxesCombined, ChevronRight, CircleCheck, Compass, Earth, GraduationCap,
  HandHeart, Handshake, Heart, HeartHandshake, HeartPulse, House, Landmark,
  Laptop, PersonStanding, Settings, ShieldCheck, Sprout, UserRound, UsersRound, X
} from 'lucide-react';
import { DraftMetadata } from './DraftMetadata.jsx';
import content from './future.json';
import base from './HumanityPeace.module.css';
import s from './FutureCivilization.module.css';

const routes = {en:'/future-civilization/',ta:'/ta/future-civilization/'};
const assets = '/assets/images/global vision/Future civilization/';
const wheelIcons = [HeartPulse, Brain, Heart, HeartHandshake, House, ShieldCheck, Compass, HandHeart, Sprout, UsersRound];
const stageIcons = [UsersRound, Heart, Baby, PersonStanding, BookOpen, UserRound, GraduationCap, House, BriefcaseBusiness, HandHeart];
const pillarIcons = [UserRound, UsersRound, GraduationCap, HeartPulse, BriefcaseBusiness, House, BookOpen, Landmark, Sprout];
const topics = [
  ['family',UsersRound], ['education',BookOpen], ['health',HeartPulse],
  ['technology',Laptop], ['economy-work',ChartNoAxesCombined],
  ['nature-environment',Sprout], ['global-humanity',Earth]
];
const participation = [UsersRound, HandHeart, House, Landmark, BookOpen];

function Lines({items}) {
  return items.map(item => <p key={item}>{item}</p>);
}

function List({items}) {
  return <ul>{items.map(item => <li key={item}><CircleCheck aria-hidden="true"/>{item}</li>)}</ul>;
}

function More({label,items}) {
  return <details><summary>{label}</summary><List items={items}/></details>;
}

function Photo({ as: Image = 'img', name,alt,className}) {
  return <Image className={className} src={assets+'future-'+name+'.webp'} width="600" height="360" loading="lazy" alt={alt}/>;
}

function moveSelection(event,i,count,select) {
  const keys = {ArrowLeft:i-1,ArrowUp:i-1,ArrowRight:i+1,ArrowDown:i+1,Home:0,End:count-1};
  if (!(event.key in keys)) return;
  event.preventDefault();
  const next = (keys[event.key]+count)%count;
  select(next);
  event.currentTarget.parentElement.querySelectorAll('[aria-pressed]')[next].focus();
}

function Description({item}) {
  return <div className={s.description} aria-live="polite" aria-atomic="true">
    <strong>{item[0]}</strong> – {item[1]}
  </div>;
}

function Alternative({title,items}) {
  return <details><summary>{title}</summary>
    <List items={items.map(pair => pair.join(' – '))}/>
  </details>;
}

// Angles start at twelve o'clock and increase clockwise.
function point(angle,r) {
  const a = angle*Math.PI/180;
  return [r*Math.sin(a),-r*Math.cos(a)];
}

function Wheel({c,tamil}) {
  const [active,setActive] = useState(0);
  return <div className={s.wheel}>
    <svg viewBox="-252 -252 504 504" role="group" aria-label={c.dimensionsTitle}>
      {c.dimensions.map(([title],i) => {
        const start = i*36;
        const [x,y] = point(start+18,184);
        const Icon = wheelIcons[i];
        const lines = title.replace(' and ',' & ').split(' ');
        const path = 'M'+point(start,110)+' A110 110 0 0 1 '+point(start+36,110)+
          ' L'+point(start+36,248)+' A248 248 0 0 0 '+point(start,248)+'Z';
        return <g key={title} role="button" aria-label={title} aria-pressed={active===i}
          tabIndex={0} onClick={()=>setActive(i)} onKeyDown={e=>{
            if (e.key==='Enter'||e.key===' ') {e.preventDefault();setActive(i);}
            else moveSelection(e,i,10,setActive);
          }}>
          <path d={path}/>
          <g transform={'translate('+x+' '+y+')'} aria-hidden="true">
            <Icon x="-17" y="-34" width="34" height="34"/>
            <text className={s.words}>{lines.map((word,j)=>
              <tspan key={j} x="0" y={15+j*16}>{word}</tspan>)}</text>
            <text className={s.number} y="25">{i+1}</text>
            {active===i && <text x="26" y="-13">✓</text>}
          </g>
        </g>;
      })}
      <circle r="109" fill="#003925" stroke="#edc341" strokeWidth="4"/>
      <Sprout x="-23" y="-79" width="46" height="46" className={s.seed}/>
      <text className={s.hub}>{(tamil ? ['மனித','மேம்பாட்டு','சக்கரம்'] : ['Wheel of','Human','Development™']).map((word,i)=>
        <tspan key={word} x="0" y={-6+i*27}>{word}</tspan>)}</text>
    </svg>
    <div className={s.legend} role="group" aria-label={c.dimensionsTitle}>
      {c.dimensions.map(([name],i)=><button key={name} aria-pressed={i===active}
        onClick={()=>setActive(i)}>{i+1}. {name}</button>)}
    </div>
    <Description item={c.dimensions[active]}/>
    <Alternative title={c.dimensionsTitle} items={c.dimensions}/>
  </div>;
}

function Framework({c}) {
  const [active,setActive] = useState(0);
  return <section id="civilization-framework" className={s.framework} tabIndex={-1}>
    <PrimaryHeading>{c.framework}</PrimaryHeading><p>{c.proposal}</p>
    <div className={s.pillars} role="group" aria-label={c.pillarsTitle}>
      {c.pillars.map(([title],i) => {
        const Icon = pillarIcons[i];
        return <button key={title} aria-pressed={active===i} onClick={()=>setActive(i)}
          onKeyDown={e=>moveSelection(e,i,9,setActive)}>
          <Icon aria-hidden="true"/>{title}
        </button>;
      })}
    </div>
    <Description item={c.pillars[active]}/>
    <Alternative title={c.pillarsTitle} items={c.pillars}/>
    <Lines items={c.frameworkNotes}/>
  </section>;
}

function Priorities({c,tamil}) {
  const {hash,pathname,search} = useLocation();
  const navigate = useNavigate();
  const active = topics.findIndex(([id]) => hash==='#'+id);
  const previous = useRef(null);
  useLayoutEffect(()=>{
    const target = document.getElementById(hash.slice(1));
    if (target) {
      target.focus({preventScroll:true});
      target.scrollIntoView();
    } else if (previous.current) {
      previous.current.focus();
    }
  },[hash,pathname]);
  function close() { navigate({pathname,search},{replace:true}); }
  return <section className={s.priorities}>
    <h2>{tamil ? 'எதிர்கால நாகரிகத்திற்கான முக்கியத் துறைகள்' : 'Key Areas for a Better Future Civilization'}</h2>
    <Reveal className={s.cards}>
      {c.areas.map((area,i)=>{
        const [id,Icon] = topics[i];
        return <button className="motion-card" key={id} aria-expanded={i===active} aria-controls={i===active?id:undefined}
          onClick={e=>{previous.current=e.currentTarget; if(i===active) close(); else navigate({search,hash:'#'+id});}}>
          <Photo className="motion-image-zoom" name={id} alt={area.name}/>
          <span><Icon/>{area.name}</span>
          <small>{area.intro[0]}</small><ArrowRight/>
        </button>;
      })}
    </Reveal>
    {c.areas.map((area,i)=><article key={area.title} id={topics[i][0]} hidden={active!==i}
      tabIndex={-1} aria-label={area.title}
      onKeyDown={e=>{if(e.key==='Escape')close();}}>
      <button className={s.close} onClick={close} aria-label={tamil?'மூடு':'Close'}><X/></button>
      <h3>{area.title}</h3><Lines items={area.intro}/><List items={area.items}/>
      <Lines items={i===2 ? area.end.slice(1) : area.end}/>
    </article>)}
    <p className={s.note}>{c.areas[2].end[0]}</p>
  </section>;
}

export default function FutureCivilization() {

  const tamil = useLocale().language === 'ta';
  const lang = tamil?'ta':'en';
  const c = content[lang];
  const labels = tamil ?
    ['உறுப்பினராகுங்கள்','தன்னார்வலராகுங்கள்','LIVE IN PEACE கழகத்தைத் தொடங்குங்கள்','நிறுவனக் கூட்டாளியாகுங்கள்','உங்கள் அறிவைப் பகிருங்கள்'] :
    ['Become a Member','Become a Volunteer','Start a LIVE IN PEACE Club','Become an Institutional Partner','Contribute Knowledge'];
  const destinations = [tamil?'/ta/join-membership':'/join-membership','/programmes/volunteers','/programmes/clubs','/get-involved/partnerships',tamil?'/ta/contact':'/contact'];
  const vision = tamil ? ['மனித நல்வாழ்வு','நிலையான வாழ்வு','வாழ்நாள் கற்றல்','பொறுப்பான தொழில்நுட்பம்','அமைதியான வாழ்வு'] :
    ['Human Wellbeing','Sustainable Living','Lifelong Learning','Responsible Technology','Peaceful Coexistence'];
  return <>
    <DraftMetadata lang={lang} routes={routes} content={content}/>
    <a className="skip-link" href="#future">{tamil?'உள்ளடக்கத்திற்குச் செல்லவும்':'Skip to content'}</a>
    <main id="future" lang={lang} key={lang} className={base.page+' '+s.page}>
      <section data-hero="panorama" className={base.hero}>
        <img src={assets+'hero.webp'} width="2100" height="700" fetchPriority="high" alt={c.heading}/>
        <div className={base.copy + ' hero-entrance'}>
          <strong>{c.eyebrow}</strong>
          <h1>{c.heading}</h1><h2>{c.headline}</h2><p>{c.subtitle}</p>
          <div className={base.actions}>
            <Link className="motion-cta" to="#civilization-framework">{tamil?c.framework:'Explore the Civilization Framework'}<ArrowUpRight/></Link>
            <Link className="motion-cta" to={destinations[0]}>{tamil?'எங்கள் எதிர்காலக் கனவில் பங்கேற்கவும்':'Be Part of Our Future Vision'}<ArrowUpRight/></Link>
          </div>
        </div>
        <svg className={base.curve} viewBox="0 0 1000 80" preserveAspectRatio="none" aria-hidden="true">
          <path fill="#fffcf3" stroke="#ffda44" strokeWidth="7" d="M-5 20 Q120 95 380 63 T700 60 Q900 90 1005 6 V100 H-5Z"/>
        </svg>
      </section>
      <div className={s.wrap}>
        <section className={s.vision}>
          <Photo as={RevealImage} name="civilization-vision" alt={c.vision}/>
          <div><h2>{c.vision}</h2><p>{c.intro[3]}</p>
            <details><summary>{c.intro[0]}</summary><Lines items={[c.intro[1],c.intro[2],c.intro[4]]}/></details>
          </div>
          <div><h2>{tamil?'மனிதகுலத்தின் எதிர்காலம்':'The Future of Humanity'}</h2>
            <Reveal className={s.values}>{[UsersRound,Sprout,BookOpen,Settings,Handshake].map((Icon,i)=>
              <div key={i}><Icon/>{vision[i]}</div>)}</Reveal>
            <details><summary>{c.lead}</summary><List items={c.statements}/></details>
            <p>{c.visionNote}</p>
          </div>
        </section>
        <div className={s.development}>
          <Reveal as="section" variant="body"><h2>{c.foundation}</h2><Lines items={c.foundationIntro}/><p>{c.wheel}</p></Reveal>
          <Wheel c={c} tamil={tamil}/>
          <section><h2>{c.journey}</h2><Lines items={c.life}/>
            <ol>{c.stages.map((title,i)=>{
              const Icon=stageIcons[i];
              return <li key={title}><Link className="motion-link" to={'/human-development/lifelong-journey?stage='+(i+1)+'&lang='+lang+'#life-stage'}>
                <b>{i+1}</b><Icon/>{title}<ChevronRight/></Link></li>;
            })}</ol>
            <p className={s.note}>{c.choice}</p><p>{c.lifeEnd}</p>
          </section>
        </div>
        <Priorities c={c} tamil={tamil}/>
        <Framework c={c}/>
        <div className={s.band}>
          <Photo as={RevealImage} name="educational-model" alt={c.areas[1].name}/>
          <section><h2>{tamil?'முன்மொழியப்பட்ட கல்வி மாதிரி':'Proposed Educational Model'}</h2>
            <Lines items={c.areas[1].end}/><p>{c.areas[0].end.at(-1)}</p>
          </section>
          <section><HandHeart/><h2>{c.role}</h2><More label={c.aim} items={c.programmes}/><Lines items={c.roleNotes}/></section>
        </div>
        <div className={s.band}>
          <Photo as={RevealImage} name="progress" alt={c.progress}/>
          <section><h2>{c.progress}</h2><p>{c.measure[0]}</p><More label={c.measure[1]} items={c.indicators}/><p>{c.report}</p></section>
          <section><ShieldCheck/><h2>{tamil?'எதிர்காலத்திற்கான நமது உறுதிப்பாடுகள்':'Our Commitments for the Future'}</h2>
            <List items={[c.statements[0],c.statements[3],c.statements[8],c.areas[6].items[1],c.areas[6].items[2],c.indicators[9]]}/>
          </section>
        </div>
      </div>
      <section className={s.join}>
        <Photo name="civilization-cta" alt={c.slogan}/>
        <div><h2>{c.call}</h2><Lines items={c.invite}/><More label={c.future} items={c.appeal}/></div>
        <div className={s.links}>{participation.map((Icon,i)=>
          <Link className="motion-link" key={i} to={destinations[i]}><Icon/>{labels[i]}</Link>)}</div>
        <p><strong>LIVE IN PEACE<span className={s.slogan}>{c.slogan}</span></strong> {c.motto}</p>
      </section>
    </main>
  </>;
}
