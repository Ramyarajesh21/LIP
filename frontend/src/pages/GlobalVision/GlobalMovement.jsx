import { Reveal, RevealImage } from '../../components/common/Reveal.jsx';
import { PrimaryHeading } from '../../components/common/SectionHeading.jsx';
import { useLocale, LocaleLink as Link } from '../../locale.jsx';
import {
  ArrowUpRight, BookOpen, ChartNoAxesCombined, Check, Earth, Flower2, GraduationCap,
  HandHeart, Handshake, HeartPulse, House, Landmark, Languages, Leaf, Map,
  Microscope, Mountain, Network, ShieldCheck, Sprout, Target, UserRound, UsersRound
} from 'lucide-react';
import { DraftMetadata } from './DraftMetadata.jsx';
import content from './movement.json';
import base from './HumanityPeace.module.css';
import s from './GlobalMovement.module.css';

const routes = {en:'/global-movement/', ta:'/ta/global-movement/'};
const assets = '/assets/images/global vision/globalmovement/';
const pillars = [UsersRound, HeartPulse, House, BookOpen, HandHeart, Sprout, Earth];
const levels = [UserRound, House, UsersRound, Landmark, Map, Earth];
const education = [BookOpen, Languages, Network, Flower2, GraduationCap, Microscope];
const participation = [UsersRound, HandHeart, House, Landmark, BookOpen];

function Photo({ as: Image = 'img', file, alt}) {
  return <Image src={assets+file} alt={alt} width="600" height="380" loading="lazy"/>;
}

function Paragraphs({items}) {
  return items.map(item => <p key={item}>{item}</p>);
}

function Checklist({items}) {
  return <ul>{items.map(item => <li key={item}><Check aria-hidden="true"/>{item}</li>)}</ul>;
}

function More({label, items}) {
  return <details><summary>{label}</summary><Checklist items={items}/></details>;
}

function Cards({items, icons}) {
  return <Reveal className={s.cards}>
    {items.map(([title,text],i) => {
      const Icon = icons[i];
      return <details key={title}>
        <summary className="motion-card"><Icon aria-hidden="true"/>{title}</summary>
        <p>{text}</p>
      </details>;
    })}
  </Reveal>;
}

export default function GlobalMovement() {

  const tamil = useLocale().language === 'ta';
  const lang = tamil ? 'ta' : 'en';
  const c = content[lang];
  const destinations = [
    tamil ? '/ta/join-membership' : '/join-membership',
    '/programmes/volunteers', '/programmes/clubs', '/get-involved/partnerships',
    tamil ? '/ta/contact' : '/contact'
  ];
  return <>
    <DraftMetadata lang={lang} routes={routes} content={content}/>
    <a className="skip-link" href="#movement">{tamil ? 'உள்ளடக்கத்திற்குச் செல்லவும்' : 'Skip to content'}</a>
    <main id="movement" lang={lang} key={lang} className={base.page+' '+s.page}>
      <section data-hero="panorama" className={base.hero}>
        <img src={assets+'hero.png'} alt={tamil ? c.slogan : 'People of different generations joining hands'} fetchPriority="high" width="2172" height="724"/>
        <Leaf className={base.leaf} aria-hidden="true"/>
        <div className={base.copy + ' hero-entrance'}>
          <strong>{tamil ? c.closing[2] : 'Global Vision'}</strong>
          <h1>{c.heading}</h1><h2>{c.slogan}</h2><p>{c.subtitle}</p>
          <div className={base.actions}>
            {c.buttons.map((label,i) => <Link className="motion-cta" key={label} to={destinations[i]}>{label}<ArrowUpRight/></Link>)}
          </div>
        </div>
      </section>

      <div className={s.wrap}>
        <section className={s.why}>
          <Photo as={RevealImage} file="why-global-movement.jpg" alt={tamil ? c.why : 'Hands holding a seedling in soil'}/>
          <div><PrimaryHeading>{c.why}</PrimaryHeading><Paragraphs items={c.challenges}/></div>
          <div><h3>{c.future}</h3><p>{c.response}</p>
            <details><summary>{c.motto}</summary><Paragraphs items={c.intro}/></details>
            <More label={c.purpose} items={c.goals}/>
            <p><b>{c.belief[0]}</b> {c.belief[1]}</p>
          </div>
        </section>

        <div className={s.band+' '+s.mission}>
          <section><Target/><h2>{c.vision}</h2><p>{c.visionLead}</p>
            <More label={c.visionLabel} items={c.visionList}/><p>{c.visionNote}</p>
          </section>
          <section><Mountain/><h2>{c.mission}</h2>
            <More label={c.missionLead} items={c.missionList}/><p>{c.missionNote}</p>
          </section>
          <Photo as={RevealImage} file="global-vision-mission.jpg" alt={tamil ? c.vision : 'Family enjoying time together outdoors'}/>
        </div>

        <div className={s.culture}>
          <Photo as={RevealImage} file="one-humanity-many-cultures..jpg" alt={tamil ? c.humanity : 'Hands supporting a globe'}/>
          <Reveal as="section" variant="body"><h2>{c.humanity}</h2><b>{c.diversity}</b>
            <details><summary>{c.welcome}</summary><Checklist items={c.backgrounds}/>
              <Paragraphs items={c.respect.slice(0,3)}/>
            </details>
            <p>{c.respect[3]}</p>
          </Reveal>
          <section><h2>{c.pillarsTitle}</h2><Cards items={c.pillars} icons={pillars}/></section>
        </div>

        <section className={s.journey}>
          <h2>{c.how}</h2>
          <div><p>{c.approach}</p><Cards items={c.levels} icons={levels}/><p>{c.voluntary}</p></div>
          <h3>{c.think}</h3>
        </section>

        <div className={s.network}>
          <Photo as={RevealImage} file="global-community-network..jpg" alt={tamil ? c.network : 'Women gathered for a community discussion'}/>
          <section><UsersRound/><h2>{c.network}</h2><b>{c.connected}</b>
            <p>{c.networkLead}</p><More label={c.networkLabel} items={c.members}/><p>{c.networkNote}</p>
          </section>
          <section><Network/><h2>{c.clubs}</h2><b>{c.local}</b><p>{c.clubLead}</p>
            <More label={c.placesLabel} items={c.places}/>
            <More label={c.activitiesLabel} items={c.activities}/><p>{c.clubNote}</p>
          </section>
          <Photo file="global-peace-clubs.jpg" alt={tamil ? c.clubs : 'Two volunteers planting a sapling'}/>
        </div>

        <section className={s.education}>
          <h2>{c.education}</h2><p><b>{c.knowledge}</b> {c.exchangeLead}</p>
          <p>{c.exchangeLabel}</p><Cards items={c.exchange} icons={education}/>
        </section>

        <div className={s.band+' '+s.partners}>
          <section><UsersRound/><h2>{c.volunteers}</h2><b>{c.contribution}</b>
            <p>{c.volunteerLead}</p><More label={c.areasLabel} items={c.areas}/>
            <Paragraphs items={c.volunteerNotes}/>
          </section>
          <section><Handshake/><h2>{c.partners}</h2><b>{c.together}</b>
            <More label={c.partnerLead} items={c.organisations}/><Paragraphs items={c.partnerNotes}/>
          </section>
          <Photo as={RevealImage} file="global-volunteer-network.jpg" alt={tamil ? c.volunteers : 'Volunteers meeting outdoors'}/>
        </div>

        <div className={s.actions}>
          <Photo as={RevealImage} file="global-action.jpg" alt={tamil ? c.actions : 'Woman standing in sunlight among trees'}/>
          <section><h2>{c.actions}</h2><p>{c.actionLead}</p><Checklist items={c.steps}/><p>{c.actionNote}</p></section>
          <section><Handshake/><h2>{c.roadmap}</h2><p>{c.growth}</p>
            <Reveal className={s.phases}>
              {c.phases.map(({title,items},i) => <article key={title}>
                <h3><span>{i+1}</span>{title}</h3><Checklist items={items}/>
              </article>)}
            </Reveal>
            <p className={s.note}>{c.roadmapNote}</p>
          </section>
        </div>

        <div className={s.band+' '+s.impact}>
          <Photo as={RevealImage} file="measuring-global-impact.jpg" alt={tamil ? c.impact : 'Community members planting trees'}/>
          <section><ChartNoAxesCombined/><h2>{c.impact}</h2><b>{c.measure}</b><p>{c.impactLead}</p>
            <More label={c.indicatorsLabel} items={c.indicators}/><Paragraphs items={c.reporting}/>
          </section>
          <section><ShieldCheck/><h2>{c.commitments}</h2><p>{c.commitLabel}</p>
            <Checklist items={c.promises}/><p className={s.note}>{c.scope}</p>
          </section>
        </div>
      </div>

      <section className={s.join}>
        <Photo file="join-global-movement.jpg" alt={tamil ? c.join : 'People standing together at sunset'}/>
        <div><h2>{c.join}</h2><strong>{c.change}</strong><Paragraphs items={c.invite}/></div>
        <Reveal className={s.links}>
          {c.links.map((label,i) => {
            const Icon = participation[i];
            return <Link className="motion-link" key={label} to={destinations[i]}><Icon aria-hidden="true"/>{label}</Link>;
          })}
        </Reveal>
      </section>
      <section className={s.closing}>
        <h2>{c.message}</h2><h3>{c.closing[0]}</h3><p>{c.closing[1]}</p>
        <strong>{c.closing[2]} · {c.closing[3]}</strong>
      </section>
    </main>
  </>;
}
