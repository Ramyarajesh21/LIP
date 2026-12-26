import { Link } from 'react-router-dom';
import { useEffect, useState } from 'react';
import {
  ArrowRight, BookOpen, Building2, Globe2, GraduationCap, Handshake,
  HeartPulse, Leaf, Sprout, Users, Flower2,
} from 'lucide-react';
import { SiteHeader } from '../../components/layout/SiteHeader.jsx';
import { SiteFooter } from '../../components/layout/SiteFooter.jsx';
import { useInView } from '../../hooks/useInView.js';
import { cards } from './content.js';
import s from './ProgrammesPage.module.css';

const base = '/assets/images/Program/';
const groups = [
  {
    layout: 'vertical', title: 'Education & Institutional Programmes',
    intro: 'Practical learning for classrooms, healthcare settings and workplaces.',
    items: [
      ['schools', 'Schools', BookOpen], ['teachers', 'Teachers', GraduationCap],
      ['healthcare', 'Healthcare Professionals', HeartPulse], ['corporates', 'Corporates', Building2],
    ],
  },
  {
    layout: 'wide', title: 'Community & Youth Development',
    intro: 'Programmes that bring neighbours and young people together to learn and serve.',
    items: [['communities', 'Communities', Users], ['youth', 'Youth', Sprout]],
  },
  {
    layout: 'split', title: 'Learning & Participation Network',
    intro: 'Opportunities to learn, guide others and contribute to LIVE IN PEACE.',
    items: [
      ['clubs', 'LIVE IN PEACE Club', Flower2], ['educators', 'LIVE IN PEACE Educator', BookOpen],
      ['volunteers', 'Volunteer Network', Handshake],
    ],
  },
];
const approach = [
  [GraduationCap, 'Learning', 'Continuous & Practical'],
  [Flower2, 'Wellbeing', 'Holistic & Sustainable'],
  [Users, 'Human Values', 'For Personal & Social Growth'],
  [Globe2, 'Social Responsibility', 'For a Peaceful World'],
];

function ProgrammeGroup({ group, tamil }) {
  const ref = useInView();
  return (
    <section className={`page-container ${s.group}`}>
      <h2 className={s.ruled}>{group.title}</h2>
      <p>{group.intro}</p>
      <div ref={ref} className={`stagger-reveal ${s.grid} ${s[group.layout]}`}>
        {group.items.map(([slug, title, Icon]) => {
          const card = cards[slug];
          const target = slug === 'healthcare' ? '/programmes/healthcare-professionals' : `/programmes/${slug}`;
          return (
            <article key={slug} className={s.card}>
              <div className={s.photo}>
                <img src={base + card.file} alt={card.alt} loading="lazy" decoding="async" />
              </div>
              <div className={s.body}>
                <span className={s.badge}><Icon aria-hidden="true" /></span>
                <div lang={tamil ? 'ta' : 'en'}>
                  <h3>{tamil ? card.taTitle : title}</h3>
                  <p>{tamil ? card.taDescription : card.description}</p>
                </div>
                {slug === 'youth' || slug === 'schools' || slug === 'teachers' || slug === 'healthcare' ? (
                  <Link to={target} className={s.pending} style={{ cursor: 'pointer' }}>
                    Explore Programme <ArrowRight size={17} aria-hidden="true" />
                  </Link>
                ) : (
                  <span className={s.pending} aria-disabled="true" role="link"
                    data-href={`/programmes/${slug}`} title="Page development pending">
                    Explore Programme <ArrowRight size={17} aria-hidden="true" />
                  </span>
                )}
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
}

function Approach() {
  const ref = useInView();
  return (
    <section className={s.approach}>
      <svg className={s.wave} viewBox="0 0 1000 60" preserveAspectRatio="none" aria-hidden="true">
        <path fill="var(--gold)" d="M0 0H1000V42Q930 62 800 33Q500 -15 200 33Q70 65 0 44Z" />
        <path fill="var(--paper)" d="M0 0H1000V25Q930 53 800 30Q500 -18 200 30Q70 59 0 20Z" />
      </svg>
      <h2 className={s.ruled}>Our Programme Approach</h2>
      <div ref={ref} className={`page-container stagger-reveal ${s.pillars}`}>
        {approach.map(([Icon, label, detail]) => (
          <div key={label}>
            <Icon aria-hidden="true" size={46} strokeWidth={1.6} />
            <strong>{label}</strong>({detail})
          </div>
        ))}
      </div>
    </section>
  );
}

export function ProgrammesPage() {
  const [language, setLanguage] = useState('en');
  const tamil = language === 'ta';
  useEffect(() => {
    const previous = document.title;
    document.title = 'Programmes | LIVE IN PEACE GLOBAL';
    window.scrollTo({ top: 0, behavior: 'instant' });
    return () => { document.title = previous; };
  }, []);

  return (
    <>
      <a className="skip-link" href="#programme-main">Skip to main content</a>
      <SiteHeader language={language} onLanguageChange={setLanguage} />
      <main id="programme-main" className={s.page}>
        <section className={s.hero}>
          <img src={base + 'hero image.png'} fetchPriority="high" alt="An intergenerational learning circle outdoors" />
          <div className="hero-entrance">
            <p className="eyebrow eyebrow--gold">Our Programmes</p>
            <h1>Programmes</h1>
            <p lang={language}>{tamil ? 'அமைதியைக் கற்போம் • அமைதியாக வாழ்வோம் • அமைதியைப் பகிர்வோம்' : 'Learn Peace • Live Peace • Share Peace'}</p>
            <a className="button button--gold" href="#programme-list">
              {tamil ? 'திட்டங்களை ஆராயுங்கள்' : 'Explore Programmes'}
              <ArrowRight size={18} aria-hidden="true" />
            </a>
          </div>
          <svg className={s.wave} viewBox="0 0 1000 70" preserveAspectRatio="none" aria-hidden="true">
            <path fill="#073e35" d="M0 10Q150 64 300 50T600 48L1000 60V70H0Z" />
            <path fill="var(--gold-light)" d="M0 6C260 83 250 31 400 44S530 19 680 46Q850 79 1000 36V44Q850 85 680 52C530 25 550 59 400 47S260 87 0 13Z" />
            <path fill="var(--paper)" d="M0 38C180 79 250 36 400 48S530 26 680 53Q850 87 1000 44V70H0Z" />
          </svg>
        </section>
        <section className={s.purpose}>
          <Flower2 aria-hidden="true" />
          <h2>Our Purpose</h2>
          <p>LIVE IN PEACE brings practical human development education to schools, workplaces and communities. Our programmes help people care for their wellbeing, build respectful relationships and put human values into practice.</p>
        </section>
        <div id="programme-list" tabIndex={-1}>
          {groups.map(group => <ProgrammeGroup key={group.layout} group={group} tamil={tamil} />)}
        </div>
        <Approach />
        <section className={s.invitation}>
          <svg className={s.hills} viewBox="0 0 1200 180" preserveAspectRatio="none" aria-hidden="true">
            <path fill="#a4b8bc" opacity=".55" d="M0 48L68 38L110 50L141 47L224 72L300 83L411 131L600 166L760 139L916 91L958 87L1120 19L1200 36V180H0Z" />
            <path fill="#58797b" opacity=".65" d="M0 73L58 90L100 85L200 127L310 143L455 180H720L899 139L970 114L1037 98L1118 56L1200 32V180H0Z" />
            <path fill="#234e43" d="M0 98Q60 100 128 145L226 180H870Q1060 146 1200 68V180H0Z" />
          </svg>
          <div className={s.ruled}><Leaf aria-hidden="true" size={34} /></div>
          <h2>Be a Part of Our Programmes</h2>
          <p>{tamil ? <span lang="ta">ஒரே மனிதகுலம். ஒரே பகிரப்பட்ட எதிர்காலம்.</span> : 'Learn, participate and help create a more peaceful, caring society.'}</p>
          <a className="button button--gold" href="#programme-list">Explore Programmes <ArrowRight size={18} aria-hidden="true" /></a>
        </section>
      </main>
      <SiteFooter />
    </>
  );
}

