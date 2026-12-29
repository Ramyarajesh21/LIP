import { RevealImage } from '../../components/common/Reveal.jsx';
import { PrimaryHeading } from '../../components/common/SectionHeading.jsx';
import { useLocale, LocaleLink as Link } from '../../locale.jsx';
import {
  ArrowUpRight, Apple, BadgeCheck, BookOpen, Brain, Check, ClipboardList, Globe,
  GraduationCap, HandHeart, Handshake, Heart, HeartPulse, Leaf, Lightbulb, Flower2,
  Presentation, Scale, Settings, ShieldCheck, Sprout, Star, Target, UsersRound,
  ChartColumnIncreasing, Layers, UserRound
} from 'lucide-react';
import { educatorContent } from '../Programmes/educatorContent.js';
import { Details, Reveal, useMetadata } from './LearningShared.jsx';
import en from './en.json';
import ta from './ta.json';
import base from './LearningResources.module.css';
import s from './EducationalProgrammes.module.css';

const assets = '/assets/images/Learning centre/Educational programs/';
const audiences = [
  [UserRound, 'Individuals', 'தனிநபர்கள்', '/human-development/individuals'],
  [Heart, 'Families', 'குடும்பங்கள்', '/human-development/families'],
  [UsersRound, 'Communities', 'சமூகங்கள்', '/programmes/communities']
];
const dimensions = [HeartPulse, Brain, Flower2, Handshake, UsersRound, Scale, Settings, Heart, Sprout, Globe];
const modules = [Sprout, UsersRound, Apple, Brain, Handshake, Presentation, ShieldCheck, ClipboardList];
const levels = [Sprout, UsersRound, Star];
const model = [UsersRound, BookOpen, Lightbulb, Settings, Target];
const resources = [BookOpen, UsersRound, Presentation, Layers, ShieldCheck, ChartColumnIncreasing, GraduationCap];
const titles = {
  en: 'Educational Programmes & Educator Resources',
  ta: 'கல்வி நிகழ்ச்சிகள் மற்றும் கல்வியாளர் வளங்கள்'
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
  const { language: lang } = useLocale();
  const c = educatorContent[lang];
  const t = (english,tamil) => lang === 'ta' ? tamil : english;
  const material = t(en,ta).more[0].items;
  useMetadata(metadata[lang], lang, '/learning-centre/educational-programmes');
  const application = '/programmes/educators#application';
  const arrow = <ArrowUpRight aria-hidden="true" size={17}/>;
  return <>
    <a href="#learning" className="skip-link">{t('Skip to content','உள்ளடக்கத்திற்குச் செல்லவும்')}</a>
    <main id="learning" lang={lang} className={base.page+' '+s.page}>
      <section data-hero="panorama" className={base.hero}>
        <img src={assets+'hero.png'} width="1774" height="887" fetchPriority="high"
          alt={t('Teacher leading a discussion with schoolchildren','மாணவர்களுடன் கலந்துரையாடும் ஆசிரியர்')}/>
        <Leaf className={base.leaf} aria-hidden="true"/>
        <div className={base.copy + ' hero-entrance'}>
          <strong>{t('Learning Centre','கற்றல் மையம்')}</strong>
          <h1>{titles[lang]}</h1>
          <p data-hero-lead="">{c.hero}</p>
          <div className={base.actions}>
            <a href="#training" className={base.gold + ' motion-cta'}>{c.actions[1]} {arrow}</a>
            <Link className="motion-cta" to={application}>{t('Become an Educator',c.actions[0])} {arrow}</Link>
          </div>
        </div>
        <svg className={base.wave} viewBox="0 0 1000 80" preserveAspectRatio="none" aria-hidden="true">
          <path fill="#fffbf1" stroke="#f6cf42" strokeWidth="7" d="M-5 20 Q120 95 380 63 T700 60 Q900 90 1005 6 V100 H-5Z"/>
        </svg>
      </section>

      <div className={s.wrap}>
        <section className={s.intro}>
          <RevealImage src={assets+'educational-programmes.jpg'} width="1456" height="816" loading="lazy"
            alt={t('Educator guiding children through a lesson','குழந்தைகளுக்குப் பாடம் கற்பிக்கும் கல்வியாளர்')}/>
          <div>
            <PrimaryHeading>{t('Our Educational Programmes','எங்கள் கல்வி நிகழ்ச்சிகள்')}</PrimaryHeading>
            <p>{t('Practical, values-based learning helps people build healthy habits, strengthen relationships and take responsibility for their communities at every stage of life.',c.heroBody)}</p>
            <Details title={c.why} items={[c.whyIntro,...c.objectives]}/>
          </div>
          <div>
            <h2>{t('For Individuals, Families & Communities','தனிநபர்கள், குடும்பங்கள் மற்றும் சமூகங்களுக்கு')}</h2>
            <p>{t('Explore learning for personal wellbeing, stronger relationships and peaceful communities.',c.serveIntro)}</p>
            <Reveal className={s.tiles}>
              {audiences.map(([Icon,name,tamil,path]) => <Link className="motion-card" to={path} key={path}><Icon/>{t(name,tamil)} {arrow}</Link>)}
            </Reveal>
          </div>
        </section>

        <section className={s.dimensions}>
          <h2>{t('The Ten Dimensions of Learning',c.teachingTitle)}</h2>
          <p>{c.dimensionIntro}</p>
          <Tiles items={c.dimensions} icons={dimensions}/>
          <Details title={c.knowledgeTitle} items={[c.knowledgeIntro,...c.knowledge.map(([label]) => label),c.knowledgeNote]}/>
        </section>

        <div className={s.pair}>
          <section className={s.philosophy}>
            <RevealImage src={assets+'educator-philosophy.jpg'} width="1280" height="670" loading="lazy"
              alt={t('Educator holding a book outdoors','புத்தகத்துடன் கல்வியாளர்')}/>
            <GraduationCap/>
            <h2>{c.philosophyTitle}</h2>
            <p>{c.roleSummary}</p>
            <Details title={t('Educator principles',c.philosophyIntro)} items={c.philosophy.map(pair => pair.join(' — '))}/>
            <Details title={c.who} items={[c.definition,...c.helps]}/>
          </section>
          <section>
            <UsersRound/><h2>{t('Who Can Be an Educator?',c.eligibilityTitle)}</h2>
            <p>{c.eligibilityIntro}</p>
            <Checks items={c.applicants.map(([label]) => label)}/>
            <Details title={c.qualitiesTitle} items={[...c.qualities,c.eligibilityNote]}/>
          </section>
        </div>

        <div id="training" className={s.pair+' '+s.training}>
          <section>
            <GraduationCap/><h2>{t('Proposed 30-Hour Educator Training',c.duration)}</h2>
            <p>{c.trainingIntro}</p><p>{c.trainingBody}</p>
            <Details title={c.assessmentTitle} items={[c.assessmentIntro,...c.assessment,c.assessmentNote]}/>
          </section>
          <section>
            <h2>{t('Training Modules (30 Hours – Proposed)',c.trainingLabel)}</h2>
            <Tiles items={c.modules} icons={modules} numbered/>
          </section>
        </div>

        <div className={s.pair}>
          <section>
            <BadgeCheck/><h2>{t('Educator Development Levels',c.levelsTitle)}</h2>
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
            <h2>{t('The 45-Minute Teaching Model',c.modelTitle)}</h2>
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
            <BookOpen/><h2>{t('Educator Resources','கல்வியாளர் வளங்கள்')}</h2>
            <p>{material[0]} <strong>{material[1]}</strong></p>
            <Tiles items={material.slice(2,-1)} icons={resources}/>
            <Details title={c.conductTitle} items={[c.conductIntro,...c.conduct,c.conductEnd,material.at(-1)]}/>
          </section>
          <section>
            <HandHeart/><h2>{t('Continuous Learning & Support',c.supportTitle)}</h2>
            <p>{c.supportIntro}</p><Checks items={c.support}/>
            <Details title={t('Continuing development',c.supportTitle)} items={[c.supportEnd,c.serveIntro,...c.environments,c.serveNote]}/>
          </section>
        </div>
      </div>

      <section className={base.cta}>
        <RevealImage src={assets+'educator-community.jpg'} width="750" height="409" loading="lazy"
          alt={t('Educators planning together around a laptop','இணைந்து திட்டமிடும் கல்வியாளர்கள்')}/>
        <div><h2>{t('Join Our Educator Community',c.applyTitle)}</h2><p>{c.applyIntro}</p></div>
        <div className={base.actions}>
          <Link className={base.gold + ' motion-cta'} to={application}>{t('Educator Application Guidance',c.applyLabel)} {arrow}</Link>
          <Link className="motion-cta" to="/programmes/educators">{t('Get Programme Details',c.trainingTitle)} {arrow}</Link>
        </div>
      </section>
    </main>
  </>;
}

