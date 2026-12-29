import { Leaf } from 'lucide-react';
import { homeContent } from '../../data/homeContent.js';
import { useInView } from '../../hooks/useInView.js';

export function VisionMission() {
  const contentRef = useInView();
  return <section id="vision" className="vision-mission">
    <div ref={contentRef} className="vision-mission__inner page-container stagger-reveal">
      <div className="vision-block"><p className="eyebrow eyebrow--gold">{'OUR VISION'}</p><h2>{homeContent.vision.title}</h2><Leaf className="vision-block__leaf" aria-hidden="true" /></div>
      <div className="mission-block"><p className="eyebrow eyebrow--gold">{'OUR MISSION'}</p><p>{homeContent.mission.text}</p></div>
    </div>
    <img className="vision-mission__image" src={`/assets/images/home/${homeContent.vision.image}`} alt="" width={homeContent.vision.imageWidth} height={homeContent.vision.imageHeight} loading="lazy" decoding="async" />
    <div className="vision-mission__glow" aria-hidden="true" />
  </section>;
}
