import { PrimaryHeading } from '../../components/common/SectionHeading.jsx';
import { useLocale, LocaleAnchor } from '../../locale.jsx';
import { useEffect, useMemo, useState } from 'react';
import { ArrowDown, ArrowRight, ArrowUpRight, BookOpen, Brain, CheckCircle2, ChevronDown, Heart, HeartHandshake, HeartPulse, Leaf, Lightbulb, Network, ShieldCheck, Sprout, Users, Globe2, Compass, Sparkles, HandHeart, BriefcaseBusiness, Baby, PersonStanding, House, Stethoscope } from 'lucide-react';
import { SiteHeader } from '../../components/layout/SiteHeader.jsx';
import { SiteFooter } from '../../components/layout/SiteFooter.jsx';
import source from '../../data/humanDevelopmentContent.json';
import { useInView } from '../../hooks/useInView.js';
import styles from './HumanDevelopmentPage.module.css';

const root = '/assets/images/Humandevelopment/';
const image = (filename) => `${root}${filename}`;
const wheelIcons = [HeartPulse,Brain,Heart,HeartHandshake,House,ShieldCheck,Compass,HandHeart,Users,Globe2];
const ecosystemIcons = [PersonStanding,House,BookOpen,Stethoscope,BriefcaseBusiness,Users,Network,Leaf];
const stagePhotos = ['parenthood-preparation.png','pregnancy-responsible-parenting.png','first-1000-days.png','Early Childhood.jpg','School Childhood.jpg','Adolescents.jpg','Youth.jpg','families.jpg','adults.jpg','Senior citizens.jpg'];
const stageIcons = [HeartHandshake,Users,Baby,Baby,BookOpen,Brain,Lightbulb,HeartHandshake,BriefcaseBusiness,Sparkles];
const foundationIcons = [Sprout, Sparkles, BookOpen, Globe2];
const applicationStageIcons = [Sprout, Brain, HeartPulse, BookOpen, HeartHandshake, BriefcaseBusiness, Globe2];

function Reveal({ children, className = '', id }) { const ref = useInView(); return <div id={id} ref={ref} className={`${styles.reveal} ${className}`}>{children}</div>; }
function cleanHeading(text = '') { return text.replace(/^\d+\.\s*/, ''); }
function SectionHeading({ titleTag: Title = 'h2',  eyebrow, title, intro, centered = false }) { return <div className={`${styles.sectionHeading} ${centered ? styles.centered : ''}`}><p className={styles.eyebrow}>{eyebrow}</p><Title>{title}</Title>{intro && <p className={styles.sectionIntro}>{intro}</p>}</div>; }

export function HumanDevelopmentPage() {
  const { language } = useLocale();
  const [activeDimension, setActiveDimension] = useState(0);
  const copy = source[language === 'ta' ? 'tamil' : 'english'];
  const understanding = copy.understanding, wheel = copy.wheel, dimensions = copy.dimensions;
  const life = copy.lifeJourney, application = copy.application, model = copy.learningModel, progress = copy.progress, foundations = copy.foundations, belief = copy.belief;
  const dimension = dimensions[activeDimension];
  const ecosystemCards = useMemo(() => Array.from({ length: 8 }, (_, i) => ({ title: copy.ecosystem[4 + i * 2], text: copy.ecosystem[5 + i * 2], Icon: ecosystemIcons[i] })), [copy]);
  const treeGroups = useMemo(() => {
    const lines = copy.tree;
    const isGroup = (line) => /^(ROOTS|TRUNK|BRANCHES|LEAVES|FLOWERS|FRUITS|வேர்கள்|மரம்|கிளைகள்|இலைகள்|மலர்கள்|கனிகள்)/i.test(line);
    const indices = lines.map((line, i) => isGroup(line) ? i : -1).filter(i => i >= 0);
    return indices.map((start, index) => { const end = indices[index + 1] ?? lines.length - 1; return { title: lines[start], intro: lines[start + 1], items: lines.slice(start + 2, end) }; });
  }, [copy]);
  const stages = life.slice(3, 13);

  useEffect(() => {
    const previousTitle = document.title;
    const meta = document.querySelector('meta[name="description"]');
    const previousDescription = meta?.getAttribute('content');
    document.title = language === 'ta' ? 'மனித மேம்பாட்டுக் கட்டமைப்பு | LIVE IN PEACE GLOBAL' : 'Human Development Framework | LIVE IN PEACE GLOBAL';
    meta?.setAttribute('content', understanding[2]);
    return () => { document.title = previousTitle; if (previousDescription) meta?.setAttribute('content', previousDescription); };
  }, [language, understanding]);

  return <div className={`${styles.page} ${language === 'ta' ? styles.tamil : ''}`} id="human-development-top">
    <a className="skip-link" href="#human-main">{language === 'ta' ? 'முக்கிய உள்ளடக்கத்திற்குச் செல்லவும்' : 'Skip to main content'}</a>
    <SiteHeader />
    <main id="human-main">
      <section data-hero="scenic" className={styles.hero} aria-labelledby="human-hero-title" aria-label={language === 'ta' ? 'கையில் ஒளிரும் வண்ணத்துப்பூச்சியைக் காணும் சிறுமி' : 'A girl looking at a glowing butterfly in a forest'}>
        <div data-hero-shade="" className={styles.heroShade}/><div className={`${styles.heroInner} hero-entrance`}>
          <p className={styles.heroEyebrow}>{language === 'ta' ? 'மனித மேம்பாட்டுக் கட்டமைப்பு' : 'Human Development Framework'}</p><h1 id="human-hero-title">{understanding[1]}</h1>
          <p data-hero-lead="" className={styles.heroTagline}>{language === 'ta' ? 'அமைதியைக் கற்போம் • அமைதியாக வாழ்வோம் • அமைதியைப் பகிர்வோம்' : 'Learn Peace • Live Peace • Share Peace'}</p>
          <a className={styles.goldButton + ' motion-cta'} href="#framework">{language === 'ta' ? 'கட்டமைப்பைப் பாருங்கள்' : 'Explore Our Framework'} <ArrowRight aria-hidden="true"/></a>
        </div>
        <div className={styles.heroCurve} aria-hidden="true"><svg viewBox="0 0 1440 100" preserveAspectRatio="none"><path d="M0 20 C300 92 520 82 720 54 C960 18 1190 90 1440 26 L1440 100 L0 100Z"/><path className={styles.curveStroke} d="M0 19 C300 91 520 81 720 53 C960 17 1190 89 1440 25"/></svg></div>
      </section>

      <section className={styles.frameworkSection} id="framework"><div className={styles.container}>
        <SectionHeading titleTag={PrimaryHeading} eyebrow={language === 'ta' ? 'எமது அடித்தளம்' : 'Our Foundation'} title={cleanHeading(wheel[0])} intro={wheel[1]} centered/><p className={styles.frameworkLead}>{wheel[2]} {wheel[3]}</p>
        <div className={styles.wheelLayout}>
          <Reveal className={styles.frameworkAside}><p className={styles.eyebrow}>{language === 'ta' ? 'எமது அடித்தளம்' : 'Our Foundation'}</p><h3>{cleanHeading(understanding[0])}</h3>{understanding.slice(2).map((paragraph,index)=><p key={index}>{paragraph}</p>)}<a className={styles.textLink + ' motion-link'} href="#dimensions">{language === 'ta' ? 'பத்து பரிமாணங்களை ஆராயுங்கள்' : 'Explore the ten dimensions'} <ArrowDown size={17}/></a></Reveal>
          <Reveal className={styles.wheelVisual}><div className={styles.orbit} aria-hidden="true"/><div className={styles.orbitSecond} aria-hidden="true"/><img src={image('wheel.png')} width="1672" height="941" alt={language === 'ta' ? 'மனித மேம்பாட்டின் பத்து பரிமாணங்களைக் காட்டும் சக்கரம்' : 'Illustrated Wheel of Human Development showing ten dimensions'} loading="lazy" decoding="async"/></Reveal>
          <Reveal className={styles.dimensionPanel} id="dimensions"><p className={styles.panelHeading}>{language === 'ta' ? 'பத்து பரிமாணங்கள்' : 'Ten Dimensions'}</p><div className={styles.dimensionList} role="list" aria-label={language === 'ta' ? 'மனித மேம்பாட்டின் பரிமாணங்கள்' : 'Human development dimensions'}>
            {dimensions.map((item, index) => { const Icon = wheelIcons[index]; return <button key={item.title} type="button" className={`${styles.dimensionButton} ${activeDimension === index ? styles.dimensionActive : ''}`} aria-pressed={activeDimension === index} onClick={() => setActiveDimension(index)}><Icon aria-hidden="true"/><span>{cleanHeading(item.title)}</span></button>; })}
          </div><div className={styles.dimensionDetail} aria-live="polite"><h3>{cleanHeading(dimension.title)}</h3><p>{dimension.description}</p><p>
  <strong>{wheel[6]}</strong>
</p><ul>{dimension.areas.map(area => <li key={area}>{area}</li>)}</ul></div></Reveal>
        </div>
      </div></section>

      <section className={styles.treeSection} id="peace-tree"><div className={styles.container}><div className={styles.treeGrid}>
        <Reveal className={styles.treeImage}><img src={image('tree.jpg')} alt={language === 'ta' ? 'வேர்கள் பரந்து, ஒளிரும் மரம்' : 'A mature tree with spreading roots glowing in warm light'} width="800" height="533" loading="lazy" decoding="async"/><span className={styles.treeHalo} aria-hidden="true"/></Reveal>
        <div className={styles.treeContent}><SectionHeading eyebrow={cleanHeading(copy.tree[0])} title={copy.tree[1]} intro={copy.tree[2]}/><div className={styles.treeGroups}>{treeGroups.map(group => <details className={styles.treeGroup} key={group.title}><summary><span>{group.title}</span><ChevronDown aria-hidden="true"/></summary><p>{group.intro}</p><ul>{group.items.map(item => <li key={item}>{item}</li>)}</ul></details>)}</div><p className={styles.treeClosing}>{copy.tree.at(-1)}</p></div>
      </div></div></section>

      <section className={styles.ecosystemSection}><div className={styles.container}><SectionHeading eyebrow={cleanHeading(copy.ecosystem[0])} title={copy.ecosystem[1]} intro={copy.ecosystem[2]} centered/><p className={styles.sectionLead}>{copy.ecosystem[3]}</p><div className={styles.ecosystemGrid}>{ecosystemCards.map(({title,text,Icon},index)=><Reveal key={title}><article className={styles.ecosystemCard}><span className={styles.cardNumber}>{String(index+1).padStart(2,'0')}</span><Icon aria-hidden="true"/><h3>{cleanHeading(title)}</h3><p>{text}</p></article></Reveal>)}</div><p className={styles.ecosystemClosing}>{copy.ecosystem.at(-1)}</p></div></section>

      <section className={styles.journeySection}><div className={styles.container}><SectionHeading eyebrow={cleanHeading(life[0])} title={cleanHeading(life[0])} intro={life[1]} centered/><p className={styles.sectionLead}>{life[2]}</p><div className={styles.stageTrack} aria-label={language === 'ta' ? 'வாழ்க்கைப் பயணத்தின் பத்து நிலைகள்' : 'Ten stages across the life journey'}>{stages.map((label,index)=>{const Icon=stageIcons[index],photo=stagePhotos[index];return <Reveal className={styles.stageItem} key={label}><article className={styles.stageCard}>{photo?<img src={image(photo)} alt="" loading="lazy" decoding="async"/>:<span className={styles.stageIcon}><Icon aria-hidden="true"/></span>}<span className={styles.stageNumber}>{index+1}</span><h3>{label}</h3></article></Reveal>})}</div><p className={styles.journeyDisclaimer}>{life[13]}</p></div></section>

      <section className={styles.foundationSection}><div className={styles.foundationBackdrop} aria-hidden="true"/><div className={styles.container}><SectionHeading eyebrow={cleanHeading(foundations[0])} title={language==='ta'?'நான்கு அறிவு அடித்தளங்கள்':'Four Knowledge Foundations'} intro={foundations[1]} centered/><div className={styles.foundationGrid}>{Array.from({length:4},(_,i)=>{const Icon=foundationIcons[i];return <Reveal key={foundations[2+i*2]}><article className={styles.foundationCard}><img src={image(['Tamil Heritage.jpg','Indian Wisdom.jpg','Modern Knowledge.jpg','Universal Humanity.jpg'][i])} alt="" width="1200" height="800" loading="lazy" decoding="async"/><div className={styles.foundationShade}/><div className={styles.foundationCopy}><Icon aria-hidden="true"/><h3>{foundations[2+i*2]}</h3><p>{foundations[3+i*2]}</p></div></article></Reveal>})}</div><p className={styles.foundationNote}>{foundations[10]}</p></div></section>

      <section className={styles.applicationSection}><div className={styles.container}><SectionHeading eyebrow={cleanHeading(application[0])} title={cleanHeading(application[0])} intro={application[1]} centered/><Reveal className={styles.applicationFlow}><p className={styles.eyebrow}>{application[11]}</p><div className={styles.progression}>{application[12].split(' → ').map((step,index)=>{const Icon=applicationStageIcons[index];return <div className={styles.progressionStep} key={step}><span className={styles.progressionIcon}><Icon aria-hidden="true"/></span><span className={styles.progressionLabel}>{step}</span></div>;})}</div><p className={styles.progressionNote}>{application[13]}</p></Reveal><Reveal className={styles.applicationList}><h3>{language==='ta'?'கட்டமைப்பு வழிகாட்டுவது':'The Framework Guides'}</h3><ul>{application.slice(2,10).map(item=><li key={item}><CheckCircle2 aria-hidden="true"/>{item}</li>)}</ul><p>{application[10]}</p></Reveal></div></section>

      <section className={styles.learningSection}><div className={styles.container}><SectionHeading eyebrow={cleanHeading(model[0])} title={cleanHeading(model[0])} intro={model[1]} centered/><div className={styles.learningSteps}>{Array.from({length:5},(_,i)=><Reveal key={model[2+i*2]}><article className={styles.learningStep}><span className={styles.stepMinute}>{model[2+i*2].split(' – ')[0]}</span><h3>{model[2+i*2].split(' – ').slice(1).join(' – ')}</h3><p>{model[3+i*2]}</p></article></Reveal>)}</div><p className={styles.modelNote}>{model[12]}</p></div></section>

      <section className={styles.progressSection}><div className={styles.container}><div className={styles.progressGrid}><div><SectionHeading eyebrow={cleanHeading(progress[0])} title={cleanHeading(progress[0])} intro={progress[1]}/><p>{progress[2]}</p></div><ul className={styles.progressItems}>{progress.slice(3,9).map(item=><li key={item}><CheckCircle2 aria-hidden="true"/>{item}</li>)}</ul></div><div className={styles.measurementNote}><ShieldCheck aria-hidden="true"/><p>{progress.slice(9).join(' ')}</p></div></div></section>

      <section className={styles.ctaSection}><div className={styles.ctaOverlay}/><div className={styles.ctaInner}><p className={styles.eyebrow}>{cleanHeading(belief[0])}</p><h2>{belief[4]}</h2><p>{belief[1]}</p><p>{belief[2]} {belief[3]}</p><p>
  <strong>{belief[5]}</strong>
</p><LocaleAnchor className={styles.goldButton + ' motion-cta'} href="/join-membership">{language==='ta'?'LIVE IN PEACE-இல் இணையுங்கள்':'Join LIVE IN PEACE'} <ArrowUpRight aria-hidden="true"/></LocaleAnchor></div></section>
    </main><SiteFooter/>
  </div>;
}
