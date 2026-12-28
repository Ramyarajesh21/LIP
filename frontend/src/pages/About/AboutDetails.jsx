import { BookOpen, UserRound, Home, GraduationCap, HeartPulse, Heart, Users, Globe2, Compass, Leaf, HandHeart } from 'lucide-react';
import styles from './AboutPage.module.css';
const icons = [BookOpen, UserRound, Home, GraduationCap, HeartPulse, Heart, Users, Globe2, Compass, Leaf, HandHeart];
export function AboutDetails({ content, tamil }) {
  return <section className={styles.detailsSection} aria-labelledby="about-details-title">
    <div className={styles.container}>
      <h2 id="about-details-title">{tamil ? 'ஏன் LIVE IN PEACE?' : 'Why LIVE IN PEACE?'}</h2>
      <div className={styles.detailsGrid}>
        {content.why.slice(1).map((section, index) => {
          const Icon = icons[index];
          return <article className={styles.detailsCard} key={section.title}>
            <div className={styles.detailsIcon}><Icon aria-hidden="true" /></div>
            <h3>{section.title}</h3>
            {section.lines.map((line, i) => <p key={i}>{line}</p>)}
          </article>;
        })}
      </div>
    </div>
  </section>;
}
