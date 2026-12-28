import { useId, useState } from 'react';
import { BookOpen, UserRound, Home, GraduationCap, HeartPulse, Heart, Users, Globe2, Compass, Leaf, HandHeart, ChevronDown } from 'lucide-react';
import styles from './AboutPage.module.css';

const icons = [BookOpen, UserRound, Home, GraduationCap, HeartPulse, Heart, Users, Globe2, Compass, Leaf, HandHeart];

export function AboutDetails({ content, tamil }) {
  const [openIndex, setOpenIndex] = useState(null);
  const id = useId();

  return <section className={styles.detailsSection} aria-labelledby="about-details-title">
    <div className={styles.container}>
      <h2 id="about-details-title">{tamil ? 'ஏன் LIVE IN PEACE?' : 'Why LIVE IN PEACE?'}</h2>
      <div className={styles.detailsGrid}>
        {content.why.slice(1).map((section, index) => {
          const Icon = icons[index];
          const expanded = openIndex === index;
          const buttonId = `about-why-${id}-${index}`;
          const panelId = `about-why-panel-${id}-${index}`;
          return <article className={styles.detailsCard} key={section.title}>
            <h3>
              <button
                id={buttonId}
                className={styles.detailsToggle}
                type="button"
                aria-expanded={expanded}
                aria-controls={panelId}
                onClick={() => setOpenIndex(current => current === index ? null : index)}
              >
                <span className={styles.detailsIcon}><Icon aria-hidden="true" /></span>
                <span className={styles.detailsTitle}>{section.title}</span>
                <span className={styles.detailsIndicator} aria-hidden="true"><ChevronDown /></span>
              </button>
            </h3>
            <div
              className={`${styles.detailsPanel} ${expanded ? styles.detailsPanelOpen : ''}`}
              id={panelId}
              role="region"
              aria-labelledby={buttonId}
              aria-hidden={!expanded}
              inert={!expanded}
            >
              <div className={styles.detailsPanelInner}>
                {section.lines.map((line, i) => <p key={i}>{line}</p>)}
              </div>
            </div>
          </article>;
        })}
      </div>
    </div>
  </section>;
}
