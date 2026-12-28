import { Leaf } from 'lucide-react';
import { homeContent } from '../../data/homeContent.js';
import { useInView } from '../../hooks/useInView.js';

export function VisionMission({ tamil }) {
  const contentRef = useInView();
  return <section id="vision" className="vision-mission">
    <div ref={contentRef} className="vision-mission__inner page-container stagger-reveal">
      <div className="vision-block"><p className="eyebrow eyebrow--gold">{tamil ? 'எமது தொலைநோக்கு' : 'OUR VISION'}</p><h2>{tamil ? 'ஒரே மனிதகுலம். ஒரே பகிரப்பட்ட எதிர்காலம்.' : homeContent.vision.title}</h2><Leaf className="vision-block__leaf" aria-hidden="true" /></div>
      <div className="mission-block"><p className="eyebrow eyebrow--gold">{tamil ? 'எமது செயல்நோக்கம்' : 'OUR MISSION'}</p><p>{tamil ? 'தனிமனிதர்கள், குடும்பங்கள் மற்றும் சமூகங்களின் வாழ்நாள் முழுவதும் தொடரும் கற்றல் பயணமாக மனித மேம்பாட்டை உருவாக்குதல்.' : homeContent.mission.text}</p></div>
    </div>
    <img className="vision-mission__image" src={`/assets/images/home/${homeContent.vision.image}`} alt="" width={homeContent.vision.imageWidth} height={homeContent.vision.imageHeight} loading="lazy" decoding="async" />
    <div className="vision-mission__glow" aria-hidden="true" />
  </section>;
}
