import { ArrowRight, Leaf } from 'lucide-react';
import { LocaleAnchor } from '../../locale.jsx';
import { homeContent } from '../../data/homeContent.js';
import { SectionHeading } from '../common/SectionHeading.jsx';
import { useInView } from '../../hooks/useInView.js';

const destinations = [
  '/human-development#peace-tree',
  '/human-development#framework',
  '/future-civilization/#health',
  '/future-civilization/#civilization-framework',
];

export function FrameworkSection({ tamil }) {
  const { framework } = homeContent;
  const cardsRef = useInView();
  const dimensionsRef = useInView();
  return <section id="framework" className="framework-section section-pad">
    <div className="page-container">
      <SectionHeading eyebrow="OUR FRAMEWORK" title={tamil ? 'மனித மேம்பாட்டுக் கட்டமைப்பு' : framework.title} intro={`${framework.introduction} ${framework.description}`} centered animateTitle />
      <div ref={cardsRef} className="framework-grid stagger-reveal">
        {framework.cards.map((card, index) => <LocaleAnchor href={destinations[index]} className="framework-card" key={card.title}>
          <div className="framework-card__art">
            <img src={`/assets/images/home/${card.image}`} alt={card.alt} width={card.width} height={card.height} loading="lazy" decoding="async" />
            <span className="framework-card__number" aria-hidden="true">0{index + 1}</span>
          </div>
          <div className="framework-card__body"><h3>{card.title}</h3><p>{card.description}</p><span className="framework-card__arrow" aria-hidden="true"><ArrowRight size={17} /></span></div>
        </LocaleAnchor>)}
      </div>
      <div ref={dimensionsRef} className="dimension-list stagger-reveal" aria-label="Dimensions of human development">
        {framework.dimensions.map((dimension) => <span key={dimension}><Leaf size={15} aria-hidden="true" />{dimension}</span>)}
      </div>
    </div>
  </section>;
}
