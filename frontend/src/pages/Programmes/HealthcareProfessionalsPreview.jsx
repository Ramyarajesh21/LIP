import { useLocale, LocaleAnchor } from '../../locale.jsx';
import { PrimaryHeading } from '../../components/common/SectionHeading.jsx';
import { useEffect, useLayoutEffect } from 'react';
import { Activity, ArrowRight, Brain, Check, Heart, Leaf, ShieldCheck, Users } from 'lucide-react';
import { useLocation } from 'react-router-dom';
import { SiteHeader } from '../../components/layout/SiteHeader.jsx';
import { SiteFooter } from '../../components/layout/SiteFooter.jsx';
import { useInView } from '../../hooks/useInView.js';
import content from './healthcare.json';
import { healthcareAssets } from './healthcareAssets.js';
import s from './HealthcareProfessionalsPage.module.css';

const dimensionIcons = [Activity, Brain, Heart, Users, Leaf, ShieldCheck];

function Reveal({ children, className = '' }) {
  const ref = useInView();
  return <div ref={ref} className={`stagger-reveal ${className}`}>{children}</div>;
}

function PageHeading({ item, id, primary }) {
  const Title = primary ? PrimaryHeading : 'h2';
  return <header className={s.heading}>
    <Title id={id}>{item.title.replace(/^\d+\.\s*/, '')}</Title><span className={s.goldRule} aria-hidden="true" />
  </header>;
}

function Paragraphs({ lines, className = '' }) {
  return <div className={`${s.paragraphs} ${className}`}>{lines.map((line, i) => <p key={`${i}-${line}`}>{line}</p>)}</div>;
}

function Points({ lines, className = '', icons = [] }) {
  return <ul className={`${s.points} ${className}`}>{lines.map((line, i) => {
    const Icon = icons[i] || Check;
    return <li key={`${i}-${line}`}><Icon aria-hidden="true" /><span>{line}</span></li>;
  })}</ul>;
}

function Photo({ slot, className = '', priority = false, decorative = false }) {
  const asset = healthcareAssets[slot];
  return <img className={[s.photo, s[`photo${slot}`], className].filter(Boolean).join(' ')} src={asset.src} alt={decorative ? '' : asset.label} width={asset.width} height={asset.height} loading={priority ? 'eager' : 'lazy'} fetchPriority={priority ? 'high' : 'auto'} decoding="async" style={{ objectPosition: asset.position, aspectRatio: asset.aspectRatio }} />;
}

function Section({ item, number, children, variant = '' }) {
  return <section className={`${s.section} ${variant}`} aria-labelledby={`healthcare-${number}`}>
    <div className={s.container}>
      <PageHeading item={item} id={`healthcare-${number}`} primary={number === 2} />
      <Reveal>{children}</Reveal>
    </div>
  </section>;
}

function Hero({ item, language }) {
  return <section data-hero="clinical" className={s.hero} aria-labelledby="healthcare-title">
    <Photo slot="hero" className={s.heroPhoto} priority decorative />
    <div className={`${s.heroInner} hero-entrance`}>
      <h1 id="healthcare-title">{language === 'ta' ? '\u0b9a\u0bc1\u0b95\u0bbe\u0ba4\u0bbe\u0bb0 \u0ba8\u0bbf\u0baa\u0bc1\u0ba3\u0bb0\u0bcd\u0b95\u0bb3\u0bcd' : 'Healthcare Professionals Programmes'}</h1>
      <p data-hero-lead="" className={s.heroLead}>{item.lines[0]}</p>
      <span className={s.goldRule} aria-hidden="true" /><LocaleAnchor className="button button--gold" href="/get-involved/partnerships">{language === 'ta' ? '\u0b95\u0bc2\u0b9f\u0bcd\u0b9f\u0bbe\u0ba3\u0bcd\u0bae\u0bc8\u0b95\u0bcd\u0b95\u0bbe\u0b95 \u0b8e\u0b99\u0bcd\u0b95\u0bb3\u0bc8\u0ba4\u0bcd \u0ba4\u0bca\u0b9f\u0bb0\u0bcd\u0baa\u0bc1\u0b95\u0bca\u0bb3\u0bcd\u0bb3\u0bc1\u0b99\u0bcd\u0b95\u0bb3\u0bcd' : 'Get in Touch for Partnership'} <ArrowRight size={18} aria-hidden="true" /></LocaleAnchor>
    </div>
    <svg viewBox="0 0 1200 84" preserveAspectRatio="none" aria-hidden="true"><path fill="var(--gold-light)" d="M0 4Q158 95 420 49T862 46Q1090 84 1200 6V84H0Z" /><path fill="#fcf9f1" d="M0 12Q158 98 420 53T862 52Q1090 90 1200 21V84H0Z" /></svg>
  </section>;
}

function HealthcareSections({ data, language }) {
  const [vision, dimensions, prevention, nutrition, mental, life, roles, knowledge, communities, partners, ethics, research, outcomes, closing] = data.slice(1);
  return <>
    <Section item={vision} number={2} variant={s.visionSection}>
      <div className={`${s.split} ${s.visionLayout}`}>
        <Photo slot="vision" />
        <div><Paragraphs lines={vision.lines.slice(0, 2)} /><Points lines={vision.lines.slice(2)} className={s.compactPoints} /></div>
      </div>
    </Section>

    <Section item={dimensions} number={3} variant={s.dimensionsSection}>
      <Paragraphs lines={dimensions.lines.slice(0, 2)} />
      <div className={s.dimensionGrid}>{dimensions.lines.slice(2, 8).map((line, i) => {
        const [label, ...detail] = line.split(/\s+[\u2013\u2014]\s+/u);
        const Icon = dimensionIcons[i];
        return <article className={s.dimension} key={label}><Icon aria-hidden="true" /><h3>{label}</h3><p>{detail.join(' \u2013 ')}</p></article>;
      })}</div>
      <p className={s.sectionNote}>{dimensions.lines[8]}</p>
    </Section>

    <Section item={prevention} number={4} variant={s.preventionSection}>
      <div className={`${s.split} ${s.editorialSplit}`}>
        <div><Paragraphs lines={prevention.lines.slice(0, 2)} /><Points lines={prevention.lines.slice(2, 12)} /></div>
        <Photo slot="prevention" />
      </div>
      <p className={s.sectionNote}>{prevention.lines[12]}</p>
    </Section>

    <Section item={nutrition} number={5} variant={s.nutritionSection}>
      <div className={s.nutritionLayout}>
        <div><Paragraphs lines={nutrition.lines.slice(0, 2)} /><Points lines={nutrition.lines.slice(2, 11)} className={s.nutritionPoints} /></div>
        <Photo slot="nutrition" />
      </div>
      <div className={s.guidance}><p>{nutrition.lines[11]}</p><p>{nutrition.lines[12]}</p></div>
    </Section>

    <Section item={mental} number={6} variant={s.mentalSection}>
      <div className={s.mentalLayout}><div><div className={s.mentalIntro}><Heart aria-hidden="true" /><Paragraphs lines={mental.lines.slice(0, 2)} /></div><Points lines={mental.lines.slice(2, 10)} className={s.mentalPoints} /></div><Photo slot="mental" /></div>
      <div className={s.disclaimer}><p>{mental.lines[10]}</p><p>{mental.lines[11]}</p></div>
    </Section>

    <Section item={life} number={7} variant={s.lifeSection}>
      <Paragraphs lines={life.lines.slice(0, 2)} />
      <ol className={s.lifeTimeline} aria-label={life.title.replace(/^\d+\.\s*/, '')}>
        {[
          ['beforeParenthood', 'lifeBefore'], ['pregnancy', 'lifePregnancy'], ['earlyLife', 'lifeEarly'],
          ['schoolAge', 'lifeSchool'], ['adolescence', 'lifeAdolescence'], ['adultWellbeing', 'lifeAdult'], ['olderAdulthood', 'lifeOlder'],
        ].map(([slot], i) => <li className={s.lifeStage} key={life.lines[2 + i * 2]}>
          <Photo slot={slot} />
          <span className={s.lifeNode} aria-hidden="true" />
          <div><h3>{life.lines[2 + i * 2]}</h3><p>{life.lines[3 + i * 2]}</p></div>
        </li>)}
      </ol>
      <p className={s.sectionNote}>{life.lines[16]}</p>
    </Section>

    <Section item={roles} number={8} variant={s.rolesSection}>
      <div className={`${s.split} ${s.rolesLayout}`}>
        <Photo slot="team" />
        <div><Paragraphs lines={roles.lines.slice(0, 1)} /><h3 className={s.lead}>{roles.lines[1]}</h3><Points lines={roles.lines.slice(2, 12)} /></div>
      </div>
      <article className={s.contributionPanel}><h3>{roles.lines[12]}</h3><Points lines={roles.lines.slice(13, 20)} /></article>
      <p className={s.sectionNote}>{roles.lines[20]}</p>
    </Section>

    <Section item={knowledge} number={9} variant={s.knowledgeSection}>
      <Paragraphs lines={knowledge.lines.slice(0, 3)} className={s.knowledgeIntro} />
      <div className={s.knowledgePair}>
        <article><Photo slot="heritage" /><Points lines={knowledge.lines.slice(3, 7)} /></article>
        <span className={s.knowledgeConnector} aria-hidden="true"><span /></span>
        <article><Photo slot="science" /><Points lines={knowledge.lines.slice(7, 10)} /></article>
      </div>
      <div className={s.guidance}><p>{knowledge.lines[10]}</p><p>{knowledge.lines[11]}</p><p>{knowledge.lines[12]}</p></div>
    </Section>

    <Section item={communities} number={10} variant={s.communitySection}>
      <div className={`${s.split} ${s.communityLayout}`}>
        <Photo slot="community" />
        <div><Paragraphs lines={communities.lines.slice(0, 2)} /><Points lines={communities.lines.slice(2, 11)} /></div>
      </div>
      <p className={s.sectionNote}>{communities.lines[11]}</p>
    </Section>

    <Section item={partners} number={11} variant={s.partnersSection}>
      <div className={`${s.split} ${s.partnersLayout}`}>
        <div><Paragraphs lines={partners.lines.slice(0, 2)} /><Points lines={partners.lines.slice(2, 10)} /></div>
        <Photo slot="partners" />
      </div>
      <p className={s.sectionNote}>{partners.lines[10]}</p>
    </Section>

    <Section item={ethics} number={12} variant={s.ethicsSection}>
      <div className={s.ethicsLead}><ShieldCheck aria-hidden="true" /><Paragraphs lines={ethics.lines.slice(0, 2)} /></div>
      <Points lines={ethics.lines.slice(2, 11)} className={s.ethicsPoints} />
      <p className={s.ethicsNote}>{ethics.lines[11]}</p>
    </Section>

    <Section item={research} number={13} variant={s.researchSection}>
      <div className={`${s.split} ${s.researchLayout}`}>
        <Photo slot="research" />
        <div><Paragraphs lines={research.lines.slice(0, 2)} /><Points lines={research.lines.slice(2, 9)} /></div>
      </div>
      <p className={s.sectionNote}>{research.lines[9]}</p>
    </Section>

    <Section item={outcomes} number={14} variant={s.outcomesSection}>
      <Paragraphs lines={outcomes.lines.slice(0, 1)} />
      <div className={s.outcomesLayout}><Photo slot="outcomes" /><Points lines={outcomes.lines.slice(1, 10)} className={s.outcomesGrid} /></div>
      <p className={s.sectionNote}>{outcomes.lines[10]}</p>
    </Section>

    <section className={s.closingSection} aria-labelledby="healthcare-15">
      <Photo slot="closing" className={s.closingPhoto} decorative />
      <div className={s.closingContent}><h2 id="healthcare-15">{closing.title.replace(/^\d+\.\s*/, '')}</h2><span className={s.goldRule} />
        <Paragraphs lines={closing.lines.slice(0, 2)} /><p className={s.closingStatement}>{closing.lines[2]}</p><p className={s.closingMotto}>{closing.lines[3]}</p>
      </div>
    </section>
  </>;
}

export function HealthcareProfessionalsPreview() {
  const { language } = useLocale();
  const { key, pathname } = useLocation();
  const isPreview = pathname === '/preview/healthcare-professionals';
  const data = content[language];
  useLayoutEffect(() => { window.scrollTo({ top: 0, left: 0, behavior: 'instant' }); }, [key]);
  useEffect(() => {
    const previousTitle = document.title;
    const description = document.querySelector('meta[name="description"]');
    const previousDescription = description?.content;
    document.title = `${language === 'ta' ? '\u0b9a\u0bc1\u0b95\u0bbe\u0ba4\u0bbe\u0bb0 \u0ba8\u0bbf\u0baa\u0bc1\u0ba3\u0bb0\u0bcd\u0b95\u0bb3\u0bcd' : 'Healthcare Professionals'} | LIVE IN PEACE GLOBAL${isPreview ? ' — Preview' : ''}`;
    if (description) description.content = data[0].lines[0];
    return () => { document.title = previousTitle; if (description && previousDescription) description.content = previousDescription; };
  }, [data, language, isPreview]);
  return <div className={s.page}>
    <a className="skip-link" href="#healthcare-main">{language === 'ta' ? 'முக்கிய உள்ளடக்கத்திற்குச் செல்லவும்' : 'Skip to main content'}</a>
    <SiteHeader />
    <main id="healthcare-main" lang={language}>
      <Hero item={data[0]} language={language} />
      <Section item={data[0]} number={1} variant={s.openingSection}>
        <div className={`${s.split} ${s.openingLayout}`}><Photo slot="healthyFamilies" /><Paragraphs lines={data[0].lines.slice(1)} /></div>
      </Section>
      <HealthcareSections data={data} language={language} />
    </main>
    <SiteFooter />
  </div>;
}
