import { BookOpen, HeartHandshake, HeartPulse, UsersRound } from 'lucide-react';
import { homeContent } from '../../data/homeContent.js';
import { useInView } from '../../hooks/useInView.js';

const icons = { heart: HeartPulse, family: HeartHandshake, book: BookOpen, community: UsersRound };

export function FeatureStrip() {
  const stripRef = useInView();
  return <section id="why" className="why-feature-section page-container" aria-labelledby="why-title">
    <h2 id="why-title" className="sr-only">Why LIVE IN PEACE?</h2>
    <div ref={stripRef} className="feature-strip stagger-reveal">
    {homeContent.why.features.map((feature) => {
      const Icon = icons[feature.icon];
      return <article className="feature-item" key={feature.title}>
        <span className="feature-item__icon"><Icon size={31} strokeWidth={1.65} aria-hidden="true" /></span>
        <span className="feature-item__copy"><strong>{feature.bandTitle ?? feature.title}</strong><span>{feature.text}</span></span>
      </article>;
    })}
    </div>
  </section>;
}
