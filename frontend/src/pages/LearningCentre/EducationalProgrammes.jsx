import { RevealImage } from '../../components/common/Reveal.jsx';
import { PrimaryHeading } from '../../components/common/SectionHeading.jsx';
import { LocaleLink as Link } from '../../locale.jsx';
import {
  ArrowUpRight, Apple, BadgeCheck, BookOpen, Brain, Check, ClipboardList, Globe,
  GraduationCap, HandHeart, Handshake, Heart, HeartPulse, Leaf, Lightbulb, Flower2,
  Presentation, Scale, Settings, ShieldCheck, Sprout, Star, Target, UsersRound,
  ChartColumnIncreasing, Layers, UserRound
} from 'lucide-react';
import { educatorContent } from '../Programmes/educatorContent.js';
import { Details, Reveal, useMetadata } from './LearningShared.jsx';
import en from './en.json';
import base from './LearningResources.module.css';
import s from './EducationalProgrammes.module.css';

const assets = '/assets/images/Learning centre/Educational programs/';
const audiences = [
  [UserRound, 'Individuals', '/human-development/individuals'],
  [Heart, 'Families', '/human-development/families'],
  [UsersRound, 'Communities', '/programmes/communities']
];
const dimensions = [HeartPulse, Brain, Flower2, Handshake, UsersRound, Scale, Settings, Heart, Sprout, Globe];
const modules = [Sprout, UsersRound, Apple, Brain, Handshake, Presentation, ShieldCheck, ClipboardList];
const levels = [Sprout, UsersRound, Star];
const model = [UsersRound, BookOpen, Lightbulb, Settings, Target];
const resources = [BookOpen, UsersRound, Presentation, Layers, ShieldCheck, ChartColumnIncreasing, GraduationCap];
const titles = {
  en: 'Educational Programmes & Educator Resources'
};
const metadata = Object.fromEntries(Object.entries(educatorContent).map(([lang,c]) =>
  [lang, {title: titles[lang] + ' | LIVE IN PEACE GLOBAL', description: c.description}]
));

function Tiles({items, icons, numbered=false}) {
  return <Reveal className={numbered ? s.numbered : s.tiles}>
    {items.map((item,i) => {
      const Icon = icons[i];
      return <div key={item}>{numbered && <b>{i+1}</b>}<Icon aria-hidden="true"/>{item}</div>;
    })}
  </Reveal>;
}

function Checks({items}) {
  return <ul className={s.checks}>{items.map(item =>
    <li key={item}><Check aria-hidden="true"/>{item}</li>)}</ul>;
}

export default function EducationalProgrammes() {
  const c = educatorContent.en;
  const material = en.more[0].items;
  useMetadata(metadata.en, '/learning-centre/educational-programmes');
  const application = '/programmes/educators#application';
  const arrow = <ArrowUpRight aria-hidden="true" size={17}/>;
  return <>
    <a href="#learning" className="skip-link">{'Skip to content'}</a>
    <main id="learning" lang="en" className={base.page+' '+s.page}>
      <section data-hero="panorama" className={base.hero}>
        <img src={assets+'hero.webp'} width="1774" height="887" fetchPriority="high"
          alt={'Teacher leading a discussion with schoolchildren'}/>
        <Leaf className={base.leaf} aria-hidden="true"/>
        <div className={base.copy + ' hero-entrance'}>
          <strong>{'Learning Centre'}</strong>
          <h1>{titles.en}</h1>
          <p data-hero-lead="">{c.hero}</p>
          <div className={base.actions}>
            <a href="#training" className={base.gold + ' motion-cta'}>{c.actions[1]} {arrow}</a>
            <Link className="motion-cta" to={application}>{'Become an Educator'} {arrow}</Link>
          </div>
        </div>
        <svg className={base.wave} viewBox="0 0 1000 80" preserveAspectRatio="none" aria-hidden="true">
          <path fill="#fffbf1" stroke="#f6cf42" strokeWidth="7" d="M-5 20 Q120 95 380 63 T700 60 Q900 90 1005 6 V100 H-5Z"/>
        </svg>
      </section>

      <div className={s.wrap}>
        <section className={s.intro}>
          <RevealImage src={assets+'educational-programmes.webp'} width="1456" height="816" loading="lazy"
            alt={'Educator guiding children through a lesson'}/>
          <div>
            <PrimaryHeading>{'Our Educational Programmes'}</PrimaryHeading>
            <p>{'Practical, values-based learning helps people build healthy habits, strengthen relationships and take responsibility for their communities at every stage of life.'}</p>
            <Details title={c.why} items={[c.whyIntro,...c.objectives]}/>
          </div>
          <div>
            <h2>{'For Individuals, Families & Communities'}</h2>
            <p>{'Explore learning for personal wellbeing, stronger relationships and peaceful communities.'}</p>
            <Reveal className={s.tiles}>
              {audiences.map(([Icon,name,path]) => <Link className="motion-card" to={path} key={path}><Icon/>{name} {arrow}</Link>)}
            </Reveal>
          </div>
        </section>

        <section className={s.dimensions}>
          <h2>{'The Ten Dimensions of Learning'}</h2>
          <p>{c.dimensionIntro}</p>
          <Tiles items={c.dimensions} icons={dimensions}/>
          <Details title={c.knowledgeTitle} items={[c.knowledgeIntro,...c.knowledge.map(([label]) => label),c.knowledgeNote]}/>
        </section>

        <div className={s.pair}>
          <section className={s.philosophy}>
            <RevealImage src={assets+'educator-philosophy.webp'} width="1280" height="670" loading="lazy"
              alt={'Educator holding a book outdoors'}/>
            <GraduationCap/>
            <h2>{c.philosophyTitle}</h2>
            <p>{c.roleSummary}</p>
            <Details title={'Educator principles'} items={c.philosophy.map(pair => pair.join(' — '))}/>
            <Details title={c.who} items={[c.definition,...c.helps]}/>
          </section>
          <section>
            <UsersRound/><h2>{'Who Can Be an Educator?'}</h2>
            <p>{c.eligibilityIntro}</p>
            <Checks items={c.applicants.map(([label]) => label)}/>
            <Details title={c.qualitiesTitle} items={[...c.qualities,c.eligibilityNote]}/>
          </section>
        </div>

        <div id="training" className={s.pair+' '+s.training}>
          <section>
            <GraduationCap/><h2>{'Proposed 30-Hour Educator Training'}</h2>
            <p>{c.trainingIntro}</p><p>{c.trainingBody}</p>
            <Details title={c.assessmentTitle} items={[c.assessmentIntro,...c.assessment,c.assessmentNote]}/>
          </section>
          <section>
            <h2>{'Training Modules (30 Hours – Proposed)'}</h2>
            <Tiles items={c.modules} icons={modules} numbered/>
          </section>
        </div>

        <div className={s.pair}>
          <section>
            <BadgeCheck/><h2>{'Educator Development Levels'}</h2>
            <p>{c.levelsIntro}</p>
            <Reveal className={s.levels}>
              {c.levels.map(([name,subtitle,body,duties],i) => {
                const Icon = levels[i];
                return <article key={name}><Icon/><h3>{name}</h3><p>{body}</p>
                  <Details title={subtitle} items={duties}/>
                </article>;
              })}
            </Reveal>
            <p className={s.notice}>{c.levelsNote}</p>
          </section>
          <section className={s.model}>
            <h2>{'The 45-Minute Teaching Model'}</h2>
            <p>{c.modelIntro}</p>
            <Reveal className={s.steps}>
              {c.model.map(([name,time,body],i) => {
                const Icon = model[i];
                return <article key={name}><Icon/><h3>{name}</h3><b>{time}</b><p>{body}</p></article>;
              })}
            </Reveal>
            <p>{c.modelNote}</p>
          </section>
        </div>

        <div className={s.pair+' '+s.materials}>
          <section id="educator-resources">
            <BookOpen/><h2>{'Educator Resources'}</h2>
            <p>{material[0]} <strong>{material[1]}</strong></p>
            <Tiles items={material.slice(2,-1)} icons={resources}/>
            <Details title={c.conductTitle} items={[c.conductIntro,...c.conduct,c.conductEnd,material.at(-1)]}/>
          </section>
          <section>
            <HandHeart/><h2>{'Continuous Learning & Support'}</h2>
            <p>{c.supportIntro}</p><Checks items={c.support}/>
            <Details title={'Continuing development'} items={[c.supportEnd,c.serveIntro,...c.environments,c.serveNote]}/>
          </section>
        </div>
      </div>

      <section className={base.cta}>
        <RevealImage src={assets+'educator-community.webp'} width="750" height="409" loading="lazy"
          alt={'Educators planning together around a laptop'}/>
        <div><h2>{'Join Our Educator Community'}</h2><p>{c.applyIntro}</p></div>
        <div className={base.actions}>
          <Link className={base.gold + ' motion-cta'} to={application}>{'Educator Application Guidance'} {arrow}</Link>
          <Link className="motion-cta" to="/programmes/educators">{'Get Programme Details'} {arrow}</Link>
        </div>
      </section>
    </main>
  </>;
}

