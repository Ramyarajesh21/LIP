import {
  ArrowRight,
  HandHeart,
  Handshake,
  Heart,
  UsersRound,
  BookOpen,
  Building2,
} from 'lucide-react';
import { homeContent } from '../../data/homeContent.js';
import { SectionHeading } from '../common/SectionHeading.jsx';
import { useInView } from '../../hooks/useInView.js';

const participationIcons = [
  UsersRound,
  HandHeart,
  BookOpen,
  Heart,
  Building2,
  Handshake,
];

export function CommunitySections({ tamil }) {
  const clubsRef = useInView();
  const educatorsRef = useInView();
  const commitmentsRef = useInView();
  const commitmentListRef = useInView();
  const joinRef = useInView();
  const joinActionsRef = useInView();
  return <>
    <section className="community-band">
      <div ref={clubsRef} className="page-container community-band__inner stagger-reveal">
        <div id="clubs"><p className="eyebrow eyebrow--gold">{tamil ? 'LIVE IN PEACE கழகங்கள்' : 'LIVE IN PEACE CLUBS'}</p><h2>{homeContent.clubs.title}</h2><p>{homeContent.clubs.description}</p></div>
        <a className="button button--outline-light" href="#join">{tamil ? 'LIVE IN PEACE-இல் இணையுங்கள்' : 'Join LIVE IN PEACE'} <ArrowRight size={17} aria-hidden="true" /></a>
      </div>
    </section>
    <section ref={educatorsRef} id="educators" className="educator-section section-pad page-container stagger-reveal">
      <div className="educator-section__icon"><HandHeart size={48} strokeWidth={1.2} aria-hidden="true" /></div>
      <div><SectionHeading eyebrow="BECOME A LIVE IN PEACE EDUCATOR" titleLang="en" title={homeContent.educators.title} intro={homeContent.educators.description} animateTitle /></div>
      <a className="round-link" href="#join" aria-label="Become a LIVE IN PEACE Educator"><ArrowRight size={20} aria-hidden="true" /></a>
    </section>
    <section id="join" className="join-section">
      <div className="join-section__landscape" aria-hidden="true">
        <img src={`/assets/images/home/${homeContent.participationBanner.image}`} alt="" width={homeContent.participationBanner.width} height={homeContent.participationBanner.height} loading="lazy" decoding="async" />
      </div>
      <div ref={joinRef} className="page-container join-section__inner stagger-reveal">
        <div className="join-intro"><p className="eyebrow">BE PART OF THE MOVEMENT</p><h2>{homeContent.join.title}</h2></div>
        <div ref={joinActionsRef} className="join-actions stagger-reveal">
          {homeContent.join.cardGroups.map((group, index) => {
            const Icon = participationIcons[index];
            const [title] = group.map((actionIndex) => homeContent.join.actions[actionIndex]);
            return (
              <div className="join-action" key={title}>
                <Icon size={22} strokeWidth={1.6} aria-hidden="true" /><span>{title}</span>
                <ArrowRight className="join-action__arrow" size={17} strokeWidth={1.8} aria-hidden="true" />
              </div>
            );
          })}
        </div>
      </div>
    </section>
    <section id="commitment" className="commitment-section section-pad">
      <div ref={commitmentsRef} className="page-container commitment-section__inner stagger-reveal">
        <div><SectionHeading eyebrow={tamil ? 'எமது உறுதிப்பாடுகள்' : 'OUR COMMITMENT'} titleLang="en" title="We are committed to:" animateTitle /></div>
        <ul ref={commitmentListRef} className="stagger-reveal">{homeContent.commitments.map((item) => <li key={item}><Heart size={16} aria-hidden="true" />{item}</li>)}</ul>
      </div>
    </section>
    
  </>;
}
