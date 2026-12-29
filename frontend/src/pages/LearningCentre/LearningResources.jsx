import { RevealImage } from '../../components/common/Reveal.jsx';
import { PrimaryHeading } from '../../components/common/SectionHeading.jsx';
import { useLocale, LocaleLink as Link, LocaleAnchor } from '../../locale.jsx';
import { useRef } from 'react';
import { useSearchParams } from 'react-router-dom';
import { ArrowRight, ArrowUpRight, BookOpen, Landmark, Laptop, UsersRound, HeartPulse, Scale, Brain, Cpu, Sprout, Globe, Newspaper, CirclePlay, Headphones, BookMarked, ChartColumn, Layers, ClipboardPen, Search, Library, Baby, Backpack, GraduationCap, UserRound, HeartHandshake, Lightbulb, Settings, Target, Languages, BadgeCheck, HandHeart } from 'lucide-react';
import { Details, Reveal, useMetadata } from './LearningShared.jsx';
import { filterResources, keys, resources } from './resources.js';
import en from './en.json';
import ta from './ta.json';
import s from './LearningResources.module.css';

const asset = '/assets/images/Learning centre/';
const photos = ['Early Years','School Children','Adolescents','Youth','Adults','Senior Citizens','Families'];
const icons = {
  category: [UsersRound, HeartPulse, HeartHandshake, BookOpen, Scale, Landmark, Brain, Cpu, Sprout, Globe],
  format: [Newspaper, CirclePlay, Headphones, BookMarked, ChartColumn, Layers, ClipboardPen, Search, Library],
  age: [Baby, Backpack, UserRound, GraduationCap, HeartHandshake, UserRound, UsersRound]
};
const roots = [Landmark, BookOpen, Laptop];
const steps = [UsersRound, BookOpen, Lightbulb, Settings, Target];
const principles = [Languages, BadgeCheck, UsersRound, HandHeart];

export default function LearningResources() {

  const tamil = useLocale().language === 'ta';
  const lang = tamil ? 'ta' : 'en';
  const c = tamil ? ta : en;
  const t = (english, translated) => tamil ? translated : english;
  useMetadata(c, lang);

  const [params, setParams] = useSearchParams();
  const form = useRef(null);
  const results = useRef(null);
  const names = {
    category: t('All Categories','அனைத்துப் பிரிவுகள்'),
    age: t('All Age Groups','அனைத்து வயதினரும்'),
    format: t('All Formats','அனைத்து வடிவங்கள்')
  };
  const labels = {};
  const filters = {q: params.get('q') || ''};
  for (const [field, ids] of Object.entries(keys)) {
    const titles = field === 'category' ? c.categories.map(v => v.title) :
      (field === 'age' ? c.paths : c.formats).map(v => v[0]);
    labels[field] = Object.fromEntries(ids.map((id,i) => [id,titles[i]]));
    filters[field] = ids.includes(params.get(field)) ? params.get(field) : '';
  }
  const matches = filterResources(resources, filters, labels);
  const active = Object.entries(filters).filter(([,value]) => value);
  function apply(change, scroll=false) {
    // Browser history can advance before the previous router transition renders.
    const next = new URLSearchParams(window.location.search);
    const values = {q: form.current.elements.q.value.trim(), ...change};
    for (const [key,value] of Object.entries(values)) {
      if (value) next.set(key,value);
      else next.delete(key);
    }
    form.current.elements.q.value = values.q;
    setParams(next, {preventScrollReset:true});
    if (scroll) requestAnimationFrame(() => {
      results.current.focus({preventScroll:true});
      form.current.scrollIntoView();
    });
  }
  function cards(field) {
    return <Reveal className={s[field]}>{keys[field].map((id,i) => {
      const Icon = icons[field][i];
      return <button className="motion-card" type="button" key={id} aria-pressed={filters[field] === id}
        onClick={() => apply({[field]:id},true)}>
        {field === 'age' && <img className="motion-image-zoom" loading="lazy" width="320" height="200" src={asset+photos[i]+'.jpg'} alt="" />}
        <Icon aria-hidden="true"/><span>{labels[field][id]}</span>
        {field === 'category' && <ArrowRight aria-hidden="true"/>}
      </button>;
    })}</Reveal>;
  }
  const explore = <a className={s.gold + ' motion-cta'} href="#discovery">{c.explore}<ArrowUpRight size={17}/></a>;
  const status = t('Planned library · In development','திட்டமிடப்பட்ட களஞ்சியம் · உருவாக்கத்தில் உள்ளது');
  return <>
    <a href="#learning" className="skip-link">{t('Skip to content','உள்ளடக்கத்திற்குச் செல்லவும்')}</a>
    <main id="learning" className={s.page} lang={lang}>
      <section data-hero="panorama" data-full-photo="" className={s.hero}>
        <img src={asset+'Hero.png'} width="1774" height="887" fetchPriority="high" alt={t('Generations reading together in a library','நூலகத்தில் இணைந்து படிக்கும் குடும்பம்')}/>
        <div className={s.copy + ' hero-entrance'}>
          <strong>{t('Learning Resources','கற்றல் வளங்கள்')}</strong>
          <h1>{c.headline.replace(/(Explore\.) /,'$1\n')}</h1>
          <p data-hero-lead="">{c.sub}</p>
          <div className={s.actions}>{explore}<a className="motion-cta" href="#library">{c.discover}<small>{status}</small></a></div>
        </div>
        <svg className={s.wave} viewBox="0 0 1000 80" preserveAspectRatio="none" aria-hidden="true"><path fill="#fffbf1" stroke="#f6cf42" strokeWidth="7" d="M-5 20 Q120 95 380 63 T700 60 Q900 90 1005 6 V100 H-5Z"/></svg>
      </section>
      <div className={s.wrap}>
        <section className={s.intro}>
          <RevealImage src={asset+'Knowledge Introduction.jpg'} width="400" height="250" loading="lazy" alt={t('Globe and books','புவிக்கோளமும் புத்தகங்களும்')}/>
          <div><PrimaryHeading>{c.intro}</PrimaryHeading><p>{c.about[0]}</p><Details title={t('About the Learning Centre','கற்றல் மையம் பற்றி')} items={[...c.welcome,...c.about.slice(1)]}/><a className="motion-cta" href="#pathways">{c.start} ↓</a></div>
          <div><h2>{c.dimensions}</h2><Reveal className={s.roots}>{roots.map((Icon,i) => <div key={i}><Icon/>{c.roots[i].title}</div>)}</Reveal>
          <details><summary>{t('Explore the three dimensions','மூன்று பரிமாணங்கள்')}</summary>{c.roots.map(group => <Details key={group.title} {...group}/>)}<p>{c.respect}</p></details></div>
        </section>
        <section id="library" className={s.library}>
          <h2>{t('The LIVE IN PEACE Knowledge Library','LIVE IN PEACE அறிவுக் களஞ்சியம்')}</h2>
          <p>{t('Learning for personal, family and societal wellbeing.','தனிநபர், குடும்பம் மற்றும் சமூக நலனுக்கான கற்றல்.')} <em>{status}</em></p>
          {cards('category')}
        </section>
        <section aria-label={c.explore}>
          <form id="discovery" role="search" ref={form} className={s.search} onSubmit={e => {e.preventDefault();apply({},true);}}>
            <label><Search size={20}/><input key={filters.q} type="search" name="q" defaultValue={filters.q} placeholder={t('Search Learning Resources','கற்றல் வளங்களைத் தேடுங்கள்')} aria-label={t('Keywords','தேடல் சொற்கள்')}/></label>
            {Object.entries(names).map(([field,name]) => <select key={field} aria-label={name} value={filters[field]} onChange={e => apply({[field]:e.target.value})}>
              <option value="">{name}</option>{Object.entries(labels[field]).map(([id,label]) => <option key={id} value={id}>{label}</option>)}
            </select>)}
            <button className={s.gold}>{t('Search','தேடு')} <ArrowUpRight size={17}/></button>
          </form>
          <div className={s.results} tabIndex="-1" ref={results}>
            {active.map(([key,value]) => <button key={key} onClick={() => apply({[key]:''})}>{labels[key]?.[value] || value} ×</button>)}
            {active.length>0 && <button onClick={() => apply({q:'',category:'',format:'',age:''})}>{t('Reset filters','மீட்டமை')}</button>}
            <p role="status">{matches.length} {t('results','முடிவுகள்')} · {!matches.length && (active.length ? t('No published resources match these filters.','பொருத்தமான வளங்கள் வெளியிடப்படவில்லை.') : status)}</p>
            {matches.map(r => <article key={r.id}>
              {r.thumbnail && <img alt="" src={r.thumbnail} loading="lazy" width="160" height="100"/>}
              <h3>{r.title}</h3><p>{r.description}</p>
              <p>{[labels.category[r.category],labels.format[r.format],...r.ageGroups.map(id => labels.age[id]),r.language].join(' · ')}</p>
              <LocaleAnchor className="motion-link" href={r.resourceUrl}>{t('Open resource','வளத்தைத் திற')}</LocaleAnchor>
            </article>)}
          </div>
          <Details title={t('Planned topics and library features','திட்டமிடப்பட்ட தலைப்புகள்')} items={c.more[1].items.concat(c.categories.map(v => v.title+' — '+v.items.join(' ')))}/>
        </section>
        <section><div className={s.formats}><h2>{t('Learning Resource Formats','கற்றல் வள வடிவங்கள்')}</h2>{cards('format')}</div>
          <Details title={c.formatsIntro} items={[...c.formats.map(v=>v.join(': ')),c.availability]}/>
        </section>
        <section id="pathways"><h2>{t('Learning Pathways for All','அனைவருக்குமான கற்றல் பாதைகள்')}</h2><p>{c.pathsIntro}</p>
          {cards('age')}<Details title={c.note} items={c.paths.map(v=>v.join(' — '))}/><Details {...c.more[0]}/>
        </section>
        <section className={s.model}><h2>{t('The 45-Minute Learning Model','45 நிமிடக் கற்றல் முறை')}</h2>
          <div><p>{c.model}</p><Reveal>{steps.map((Icon,i) => <div key={i}><Icon/>{c.steps[i]}<small>{t(['Set the context','Explore key ideas','Relate ideas to life','Apply what you learn','Choose a next step'][i],'')}</small></div>)}</Reveal>
          <Details title={t('How the proposed model works','முன்மொழியப்பட்ட கற்றல் முறை')} items={c.apply}/></div>
        </section>
        <Reveal className={s.principles}>{principles.map((Icon,i) => <div key={i}><Icon/><Details title={t(['Multilingual Access','Knowledge Quality','Inclusive Learning','Responsible Use & Contributors'][i],c.more[i+2].title)} items={i===3 ? c.more.slice(5).flatMap(v=>v.items) : c.more[i+2].items}/>
          <p>{t(['English, Tamil and Hindi are the initial language priorities.','Materials will be reviewed for accuracy and relevance.','Clear language and accessible formats help everyone learn.','Credit sources and respect copyright. Contributions are subject to review.'][i],c.more[i+2].items[0])}</p></div>)}</Reveal>
      </div>
      <section className={s.cta}><img loading="lazy" width="600" height="400" src={asset+'Bottom CTA Image.jpg'} alt={t('Young reader with a book','புத்தகத்துடன் ஒரு வாசகர்')}/>
        <div><h2>{c.share}</h2><p>{c.invite[1]}</p><Link className="motion-cta" to="/get-involved/membership">{c.join} ↗</Link></div>
        <div className={s.actions}>{explore}<Link className="motion-cta" to={t('/contact','/ta/contact')}>{t('Contribute a Resource',c.contribute)} ↗</Link></div>
      </section>
    </main>
  </>;
}
