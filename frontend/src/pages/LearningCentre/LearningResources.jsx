import { RevealImage } from '../../components/common/Reveal.jsx';
import { PrimaryHeading } from '../../components/common/SectionHeading.jsx';
import { LocaleLink as Link, LocaleAnchor } from '../../locale.jsx';
import { useRef } from 'react';
import { useSearchParams } from 'react-router-dom';
import { ArrowRight, ArrowUpRight, BookOpen, Landmark, Laptop, UsersRound, HeartPulse, Scale, Brain, Cpu, Sprout, Globe, Newspaper, CirclePlay, Headphones, BookMarked, ChartColumn, Layers, ClipboardPen, Search, Library, Baby, Backpack, GraduationCap, UserRound, HeartHandshake, Lightbulb, Settings, Target, Languages, BadgeCheck, HandHeart } from 'lucide-react';
import { Details, Reveal, useMetadata } from './LearningShared.jsx';
import { filterResources, keys, resources } from './resources.js';
import en from './en.json';
import s from './LearningResources.module.css';

const asset = '/assets/images/Learning centre/';
const photos = ['Early Years.webp','School Children.webp','Adolescents.jpg','Youth.webp','Adults.webp','Senior Citizens.webp','Families.webp'];
const icons = {
  category: [UsersRound, HeartPulse, HeartHandshake, BookOpen, Scale, Landmark, Brain, Cpu, Sprout, Globe],
  format: [Newspaper, CirclePlay, Headphones, BookMarked, ChartColumn, Layers, ClipboardPen, Search, Library],
  age: [Baby, Backpack, UserRound, GraduationCap, HeartHandshake, UserRound, UsersRound]
};
const roots = [Landmark, BookOpen, Laptop];
const steps = [UsersRound, BookOpen, Lightbulb, Settings, Target];
const principles = [Languages, BadgeCheck, UsersRound, HandHeart];

export default function LearningResources() {

  const c = en;
  useMetadata(c);

  const [params, setParams] = useSearchParams();
  const form = useRef(null);
  const results = useRef(null);
  const names = {
    category: 'All Categories',
    age: 'All Age Groups',
    format: 'All Formats'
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
        {field === 'age' && <img className="motion-image-zoom" loading="lazy" width="320" height="200" src={asset+photos[i]} alt="" />}
        <Icon aria-hidden="true"/><span>{labels[field][id]}</span>
        {field === 'category' && <ArrowRight aria-hidden="true"/>}
      </button>;
    })}</Reveal>;
  }
  const explore = <a className={s.gold + ' motion-cta'} href="#discovery">{c.explore}<ArrowUpRight size={17}/></a>;
  const status = 'Planned library · In development';
  return <>
    <a href="#learning" className="skip-link">{'Skip to content'}</a>
    <main id="learning" className={s.page} lang="en">
      <section data-hero="panorama" data-full-photo="" className={s.hero}>
        <img src={asset+'Hero.webp'} width="1774" height="887" fetchPriority="high" alt={'Generations reading together in a library'}/>
        <div className={s.copy + ' hero-entrance'}>
          <strong>{'Learning Resources'}</strong>
          <h1>{c.headline.replace(/(Explore\.) /,'$1\n')}</h1>
          <p data-hero-lead="">{c.sub}</p>
          <div className={s.actions}>{explore}<a className="motion-cta" href="#library">{c.discover}<small>{status}</small></a></div>
        </div>
        <svg className={s.wave} viewBox="0 0 1000 80" preserveAspectRatio="none" aria-hidden="true"><path fill="#fffbf1" stroke="#f6cf42" strokeWidth="7" d="M-5 20 Q120 95 380 63 T700 60 Q900 90 1005 6 V100 H-5Z"/></svg>
      </section>
      <div className={s.wrap}>
        <section className={s.intro}>
          <RevealImage src={asset+'Knowledge Introduction.webp'} width="400" height="250" loading="lazy" alt={'Globe and books'}/>
          <div><PrimaryHeading>{c.intro}</PrimaryHeading><p>{c.about[0]}</p><Details title={'About the Learning Centre'} items={[...c.welcome,...c.about.slice(1)]}/><a className="motion-cta" href="#pathways">{c.start} ↓</a></div>
          <div><h2>{c.dimensions}</h2><Reveal className={s.roots}>{roots.map((Icon,i) => <div key={i}><Icon/>{c.roots[i].title}</div>)}</Reveal>
          <details><summary>{'Explore the three dimensions'}</summary>{c.roots.map(group => <Details key={group.title} {...group}/>)}<p>{c.respect}</p></details></div>
        </section>
        <section id="library" className={s.library}>
          <h2>{'The LIVE IN PEACE Knowledge Library'}</h2>
          <p>{'Learning for personal, family and societal wellbeing.'} <em>{status}</em></p>
          {cards('category')}
        </section>
        <section aria-label={c.explore}>
          <form id="discovery" role="search" ref={form} className={s.search} onSubmit={e => {e.preventDefault();apply({},true);}}>
            <label><Search size={20}/><input key={filters.q} type="search" name="q" defaultValue={filters.q} placeholder={'Search Learning Resources'} aria-label={'Keywords'}/></label>
            {Object.entries(names).map(([field,name]) => <select key={field} aria-label={name} value={filters[field]} onChange={e => apply({[field]:e.target.value})}>
              <option value="">{name}</option>{Object.entries(labels[field]).map(([id,label]) => <option key={id} value={id}>{label}</option>)}
            </select>)}
            <button className={s.gold}>{'Search'} <ArrowUpRight size={17}/></button>
          </form>
          <div className={s.results} tabIndex="-1" ref={results}>
            {active.map(([key,value]) => <button key={key} onClick={() => apply({[key]:''})}>{labels[key]?.[value] || value} ×</button>)}
            {active.length>0 && <button onClick={() => apply({q:'',category:'',format:'',age:''})}>{'Reset filters'}</button>}
            <p role="status">{matches.length} {'results'} · {!matches.length && (active.length ? 'No published resources match these filters.' : status)}</p>
            {matches.map(r => <article key={r.id}>
              {r.thumbnail && <img alt="" src={r.thumbnail} loading="lazy" width="160" height="100"/>}
              <h3>{r.title}</h3><p>{r.description}</p>
              <p>{[labels.category[r.category],labels.format[r.format],...r.ageGroups.map(id => labels.age[id]),r.language].join(' · ')}</p>
              <LocaleAnchor className="motion-link" href={r.resourceUrl}>{'Open resource'}</LocaleAnchor>
            </article>)}
          </div>
          <Details title={'Planned topics and library features'} items={c.more[1].items.concat(c.categories.map(v => v.title+' — '+v.items.join(' ')))}/>
        </section>
        <section><div className={s.formats}><h2>{'Learning Resource Formats'}</h2>{cards('format')}</div>
          <Details title={c.formatsIntro} items={[...c.formats.map(v=>v.join(': ')),c.availability]}/>
        </section>
        <section id="pathways"><h2>{'Learning Pathways for All'}</h2><p>{c.pathsIntro}</p>
          {cards('age')}<Details title={c.note} items={c.paths.map(v=>v.join(' — '))}/><Details {...c.more[0]}/>
        </section>
        <section className={s.model}><h2>{'The 45-Minute Learning Model'}</h2>
          <div><p>{c.model}</p><Reveal>{steps.map((Icon,i) => <div key={i}><Icon/>{c.steps[i]}<small>{['Set the context','Explore key ideas','Relate ideas to life','Apply what you learn','Choose a next step'][i]}</small></div>)}</Reveal>
          <Details title={'How the proposed model works'} items={c.apply}/></div>
        </section>
        <Reveal className={s.principles}>{principles.map((Icon,i) => <div key={i}><Icon/><Details title={['Multilingual Access','Knowledge Quality','Inclusive Learning','Responsible Use & Contributors'][i]} items={i===3 ? c.more.slice(5).flatMap(v=>v.items) : c.more[i+2].items}/>
          <p>{['English, Tamil and Hindi are the initial language priorities.','Materials will be reviewed for accuracy and relevance.','Clear language and accessible formats help everyone learn.','Credit sources and respect copyright. Contributions are subject to review.'][i]}</p></div>)}</Reveal>
      </div>
      <section className={s.cta}><img loading="lazy" width="600" height="400" src={asset+'Bottom CTA Image.webp'} alt={'Young reader with a book'}/>
        <div><h2>{c.share}</h2><p>{c.invite[1]}</p><Link className="motion-cta" to="/get-involved/membership">{c.join} ↗</Link></div>
        <div className={s.actions}>{explore}<Link className="motion-cta" to={'/contact'}>{'Contribute a Resource'} ↗</Link></div>
      </section>
    </main>
  </>;
}
