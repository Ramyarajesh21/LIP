import { useLocale } from '../../locale.jsx';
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
  const { language } = useLocale();
  const tamil = language === 'ta';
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
    <div className={styles.page}>

      <a className="skip-link" href="#main-content">
        {tamil ? 'முக்கிய உள்ளடக்கத்திற்குச் செல்லவும்' : 'Skip to main content'}
      </a>

      <SiteHeader />

      <main id="main-content">

        <Hero tamil={tamil} />

        <WelcomeSection tamil={tamil} />

        <VisionMission tamil={tamil} />

        <FrameworkSection tamil={tamil} />

        <LearningJourney tamil={tamil} />

        <PhilosophyProgrammes tamil={tamil} />

        <CommunitySections tamil={tamil} />

        <FinalInvitation tamil={tamil} />

      </main>

      <SiteFooter />

    </div>
  );
}
