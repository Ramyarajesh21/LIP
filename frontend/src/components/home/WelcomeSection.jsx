import { ArrowRight, BookOpen, HeartPulse, HandHeart, UsersRound } from 'lucide-react';
import { homeContent } from '../../data/homeContent.js';
import { SectionHeading } from '../common/SectionHeading.jsx';
import { useInView } from '../../hooks/useInView.js';

export function WelcomeSection() {
  const { welcome, why } = homeContent;
  const artRef = useInView();
  const copyRef = useInView();
  const valuesRef = useInView();
  const icons = { heart: HeartPulse, family: HandHeart, book: BookOpen, community: UsersRound };
  return <section id="about" className="welcome-section">
    <div className="welcome-section__inner page-container section-pad">
    <div ref={artRef} className="welcome-art">
      <svg className="welcome-art__mask" viewBox="0 0 100 100" aria-hidden="true"><defs><clipPath id="welcome-leaf-mask" clipPathUnits="objectBoundingBox"><path d="M.03 .39 C.25 .18 .55 .07 .78 .22 C.92 .34 .98 .52 .95 .67 C.78 .83 .53 .92 .31 .81 C.16 .73 .07 .57 .03 .39Z" /></clipPath></defs></svg>
      <div className="welcome-art__back-leaf" aria-hidden="true" />
      <picture>
        <source media="(width < 768px)" srcSet={`/assets/images/home/${welcome.mobileImage}`} />
        <img className="welcome-art__image" src={`/assets/images/home/${welcome.image}`} alt={welcome.imageAlt} width={welcome.imageWidth} height={welcome.imageHeight} loading="lazy" decoding="async" />
      </picture>
      <svg className="welcome-art__outline" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true"><path d="M3 39 C25 18 55 7 78 22 C92 34 98 52 95 67 C78 83 53 92 31 81 C16 73 7 57 3 39Z" /></svg>
      <svg className="welcome-art__twig" viewBox="0 0 180 90" aria-hidden="true"><path d="M5 78 C43 68 75 48 112 18" /><path d="M55 56 C39 54 31 45 29 33 C43 35 53 43 55 56Z" /><path d="M90 34 C91 21 100 12 112 8 C112 20 104 30 90 34Z" /></svg>
      <svg className="welcome-art__leaf" viewBox="0 0 120 150" aria-hidden="true"><path d="M15 143 C24 93 44 44 101 8 C109 70 82 121 15 143Z" /><path className="welcome-art__leaf-vein" d="M17 139 C46 93 70 57 101 9" /></svg>
    </div>
    <div ref={copyRef} className="welcome-copy">
      <SectionHeading eyebrow={'WHO WE ARE'} title={welcome.title} animateTitle />
      {welcome.paragraphs.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
      <p>{why.introduction}</p>
      <a className="welcome-cta" href="#vision">Explore Our Mission <ArrowRight size={18} aria-hidden="true" /></a>
    </div>
    <aside ref={valuesRef} className="welcome-values stagger-reveal" aria-label="Our focus areas">
      {why.features.map((feature) => { const Icon = icons[feature.icon]; return <div className="welcome-values__item" key={feature.title}><Icon aria-hidden="true" /><span>{feature.displayTitle ?? feature.title}</span><small>{feature.text}</small></div>; })}
    </aside>
    </div>
  </section>;
}
