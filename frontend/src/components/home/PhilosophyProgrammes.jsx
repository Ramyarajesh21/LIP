import { ArrowRight, BookOpen, Compass, Globe2, Leaf } from 'lucide-react';
import { LocaleAnchor } from '../../locale.jsx';
import { homeContent } from '../../data/homeContent.js';
import { SectionHeading } from '../common/SectionHeading.jsx';
import { useInView } from '../../hooks/useInView.js';

const destinations = [
  '/human-development',
  '/human-development/families',
  '/programmes/educators',
  '/programmes/communities',
  '/programmes/corporates',
  '/future-civilization/#nature-environment',
];

export function PhilosophyProgrammes({ tamil }) {
  const gridRef = useInView();
  const programmesRef = useInView();
  return <section className="philosophy-programmes section-pad">
    <div ref={gridRef} className="page-container philosophy-programmes__grid stagger-reveal">
      <aside id="philosophy" className="philosophy-panel">
        <Leaf className="philosophy-panel__botanical" aria-hidden="true" />
        <p className="eyebrow eyebrow--gold">{tamil ? 'எமது வழிகாட்டும் தத்துவம்' : 'OUR GUIDING PHILOSOPHY'}</p>
        <ul>{homeContent.philosophy.principles.map((principle, index) => <li key={principle}><span aria-hidden="true">{[<Leaf />, <Globe2 />, <BookOpen />, <Compass />][index]}</span>{principle}</li>)}</ul>
        <p className="philosophy-panel__description">{homeContent.philosophy.description}</p>
      </aside>
      <div id="programmes" className="programmes-panel">
        <SectionHeading eyebrow="OUR LEARNING PROGRAMMES" title={tamil ? 'எங்கள் திட்டங்கள்' : 'Our Programmes'} animateTitle />
        <div ref={programmesRef} className="programme-grid stagger-reveal">
          {homeContent.programmes.map((programme, index) => {
            return <LocaleAnchor href={destinations[index]} className="programme-card" key={programme.title}>
              <div className="programme-image-wrapper"><img className="programme-card__image" src={`/assets/images/home/${programme.image}`} alt={programme.alt} width={programme.width} height={programme.height} loading="lazy" decoding="async" style={{ objectPosition: programme.position }} /></div>
              <div className="programme-card__body"><h3>{programme.title}</h3><span className="programme-card__arrow" aria-hidden="true"><ArrowRight size={17} /></span></div>
            </LocaleAnchor>;
          })}
        </div>
      </div>
    </div>
  </section>;
}
