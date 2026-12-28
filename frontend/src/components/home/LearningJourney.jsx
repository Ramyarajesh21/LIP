import { Leaf } from 'lucide-react';
import { homeContent } from '../../data/homeContent.js';
import { SectionHeading } from '../common/SectionHeading.jsx';
import { useInView } from '../../hooks/useInView.js';

export function LearningJourney({ tamil }) {
  const trackRef = useInView();
  return <section id="journey" className="journey-section section-pad page-container">
    <div className="journey-heading"><SectionHeading eyebrow={tamil ? 'வாழ்நாள் மனித மேம்பாட்டுப் பயணம்' : 'LEARNING THROUGHOUT LIFE'} title={homeContent.journey.title} animateTitle /></div>
    <div ref={trackRef} className="journey-track stagger-reveal" role="list" aria-label="Learning stages through life">
      <svg className="journey-track__line journey-track__line--desktop" viewBox="0 0 1000 80" preserveAspectRatio="none" aria-hidden="true"><path d="M0 42 C120 42 105 22 220 34 S340 58 450 38 S570 20 690 39 S840 55 1000 34" /></svg>
      <Leaf className="journey-track__leaf journey-track__leaf--start" aria-hidden="true" />
      <Leaf className="journey-track__leaf journey-track__leaf--end" aria-hidden="true" />
      {homeContent.journey.stages.map((stage) => <article className="journey-stage" role="listitem" key={stage.name}>
        <div className="journey-stage__portrait">
          <img src={`/assets/images/home/${stage.image}`} alt={stage.alt} width={stage.width} height={stage.height} loading="lazy" decoding="async" style={{ objectPosition: stage.position }} />
        </div>
        <div className="journey-stage__copy"><h3>{stage.name}</h3><p>{stage.age}</p></div>
      </article>)}
    </div>
    <p className="journey-note">Learning, sharing and growing together across generations.</p>
  </section>;
}
