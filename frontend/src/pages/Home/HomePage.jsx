
import { useEffect } from 'react';
import { SiteHeader } from '../../components/layout/SiteHeader.jsx';
import { SiteFooter } from '../../components/layout/SiteFooter.jsx';
import { Hero } from '../../components/home/Hero.jsx';
import { WelcomeSection } from '../../components/home/WelcomeSection.jsx';
import { VisionMission } from '../../components/home/VisionMission.jsx';
import { FrameworkSection } from '../../components/home/FrameworkSection.jsx';
import { LearningJourney } from '../../components/home/LearningJourney.jsx';
import { PhilosophyProgrammes } from '../../components/home/PhilosophyProgrammes.jsx';
import { CommunitySections } from '../../components/home/CommunitySections.jsx';
import { FinalInvitation } from '../../components/home/FinalInvitation.jsx';
import { homeContent } from '../../data/homeContent.js';
import styles from './HomePage.module.css';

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

    document.documentElement.lang = 'en';
  }, []);

  return (
    <div className={styles.page}>

      <a className="skip-link" href="#main-content">
        Skip to main content
      </a>

      <SiteHeader />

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

      <SiteFooter />

    </div>
  );
}
