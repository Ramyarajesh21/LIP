import { useEffect } from 'react';
import { Hero } from '../../components/home/Hero.jsx';
import { WelcomeSection } from '../../components/home/WelcomeSection.jsx';
import { VisionMission } from '../../components/home/VisionMission.jsx';
import { FrameworkSection } from '../../components/home/FrameworkSection.jsx';
import { LearningJourney } from '../../components/home/LearningJourney.jsx';
import { PhilosophyProgrammes } from '../../components/home/PhilosophyProgrammes.jsx';
import { CommunitySections } from '../../components/home/CommunitySections.jsx';
import { FinalInvitation } from '../../components/home/FinalInvitation.jsx';
import { homeContent } from '../../data/homeContent.js';

export function HomePage() {
  useEffect(() => {
    document.title = homeContent.seo.title;

    const description = document.querySelector(
      'meta[name="description"]'
    );

    description?.setAttribute(
      'content',
      homeContent.seo.description
    );

  }, []);

  return (
    <main id="main-content">

        <Hero />

        <WelcomeSection />

        <VisionMission />

        <FrameworkSection />

        <LearningJourney />

        <PhilosophyProgrammes />

        <CommunitySections />

        <FinalInvitation />

      </main>
  );
}
