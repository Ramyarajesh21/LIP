
import { useInView } from '../../hooks/useInView.js';

export function FinalInvitation({ tamil }) {
  const sectionRef = useInView();

  return (
    <section
      id="final-invitation"
      className="final-invitation"
      aria-labelledby="final-invitation-title"
    >
      <div
        ref={sectionRef}
        className="page-container final-invitation__inner stagger-reveal"
      >
        <div
          className="final-invitation__line"
          aria-hidden="true"
        />

        <h2 id="final-invitation-title">
          {tamil ? 'மனிதகுலத்தின் சிறந்த எதிர்காலம் நம்மிடமிருந்தே தொடங்குகிறது!' : 'A Better Humanity Begins With Us.'}
        </h2>

        <h3>
          Let Us Learn. Let Us Grow. Let Us Live in Peace.
        </h3>

        <p className="final-invitation__description">
          Join a shared journey towards healthy individuals,
          harmonious families and peaceful communities.
        </p>

        <div className="final-invitation__brand">
          <p>LIVE IN PEACE GLOBAL</p>

          <span>
            Learn Peace • Live Peace • Share Peace
          </span>
        </div>
      </div>
    </section>
  );
}
