import { useEffect, useState } from 'react';
import { useInView } from '../../../hooks/useInView.js';
import founderContent from '../../../data/founderContent.json';
import styles from './FounderMessage.module.css';

const languageNames = { en: 'English', ta: 'தமிழ்' };

function EditorialHeading({ children }) {
  return <h2 className={styles.editorialHeading}>{children}</h2>;
}

function EditorialSection({ children, className = '' }) {
  const ref = useInView();
  return <section ref={ref} className={`${styles.editorialSection} stagger-reveal ${className}`}>{children}</section>;
}

export function FounderMessage() {
  const [language, setLanguage] = useState('en');
  const openingRef = useInView();
  const closingRef = useInView();
  const c = language === 'ta' ? founderContent.tamil : founderContent.english;
  const tamil = language === 'ta';

  useEffect(() => {
    const previousTitle = document.title;
    const description = document.querySelector('meta[name="description"]');
    const previousDescription = description?.content;
    const previousLanguage = document.documentElement.lang;
    document.title = founderContent.pageTitle;
    description?.setAttribute('content', founderContent.metaDescription);
    document.documentElement.lang = language;
    return () => {
      document.title = previousTitle;
      if (previousDescription) description?.setAttribute('content', previousDescription);
      document.documentElement.lang = previousLanguage;
    };
  }, [language]);

  return (
    <div className={styles.section} lang={language}>
      <section className={styles.hero} aria-labelledby="founders-heading">
        <div className={styles.heroInner}>
          <div className={styles.heroCopy}>
            <p className={styles.heroEyebrow}>{tamil ? 'நிறுவனரின் செய்தி' : 'A MESSAGE FROM THE FOUNDER'}</p>
            <h1 id="founders-heading">{tamil ? c.heroHeading : 'Peace Begins With Us.'}</h1>
            <p className={styles.heroSupport}>{tamil ? 'சிறந்த உலகை உருவாக்குவது மனித மேம்பாட்டிலிருந்து தொடங்குகிறது.' : 'Building a better world begins with the development of the human being.'}</p>
            <p className={styles.heroVision}>{c.visionLine}</p>
          </div>
          <figure className={styles.founderPortrait}>
            <img src="/assets/images/About/founder-dr-kk.webp" width="1000" height="1000" alt={tamil ? 'நிறுவனர் டாக்டர் கே.கே. அவர்களின் படம்' : 'Portrait of Dr. K.K., Founder'} fetchPriority="high" />
            <figcaption>Dr.KK</figcaption>
          </figure>
        </div>
        <svg className={styles.heroDivider} viewBox="0 0 1200 70" preserveAspectRatio="none" aria-hidden="true"><path d="M0 14Q260 70 560 34T950 32Q1080 44 1200 8V70H0Z" /></svg>
      </section>

      <div className={styles.content}>
        <div className={styles.languageBar}>
          <span>{tamil ? 'செய்தியைப் படிக்கவும்' : 'Read this message in'}</span>
          <div className={styles.languageToggle} role="group" aria-label="Message language">
            {Object.entries(languageNames).map(([code, label]) => (
              <button key={code} type="button" lang={code} aria-pressed={language === code} onClick={() => setLanguage(code)}>{label}</button>
            ))}
          </div>
        </div>

        <article className={styles.letter} id="founder-letter" aria-label={c.heroEyebrow}>
          <div ref={openingRef} className="stagger-reveal">
            <p className={styles.salutation}>{c.subHeading}</p>
            {c.openingParagraphs.map((paragraph, index) => <p key={`opening-${index}`}>{paragraph}</p>)}
          </div>

          <EditorialSection>
            <EditorialHeading>{c.whySection.heading}</EditorialHeading>
            <p>{c.whySection.intro}</p><p>{c.whySection.body}</p>
            <p className={styles.beliefLead}>{c.whySection.beliefLead}</p>
            <blockquote className={styles.principleQuote}>{c.guidingPrinciple.heading}</blockquote>
            {c.guidingPrinciple.paragraphs.map((paragraph, index) => <p key={`principle-${index}`}>{paragraph}</p>)}
          </EditorialSection>

          <EditorialSection>
            <EditorialHeading>{c.heritageSection.heading}</EditorialHeading>
            {c.heritageSection.paragraphs.map((paragraph, index) => <p key={`heritage-${index}`}>{paragraph}</p>)}
          </EditorialSection>

          <EditorialSection>
            <EditorialHeading>{c.movementSection.heading}</EditorialHeading>
            <p>{c.movementSection.intro}</p><p>{c.movementSection.body}</p>
            <p className={styles.beliefLead}>{c.movementSection.purposeStatement}</p>
            <p>{c.movementSection.purposeDescription}</p>
            <ul className={styles.behavioursList}>{c.movementSection.behaviours.map((item, index) => <li key={`behaviour-${index}`}>{item}</li>)}</ul>
          </EditorialSection>

          <EditorialSection>
            <EditorialHeading>{c.invitationSection.heading}</EditorialHeading>
            {c.invitationSection.paragraphs.map((paragraph, index) => <p key={`invitation-${index}`}>{paragraph}</p>)}
            <p>{c.invitationSection.closing1}</p><p>{c.invitationSection.closing2}</p>
          </EditorialSection>

          <footer ref={closingRef} className={`${styles.closing} stagger-reveal`}>
            <p>{c.invitationSection.mottoLine}</p>
            <div className={styles.signature}>
              <strong className={styles.founderName}>Dr.KK</strong>
              <p>{c.signature.line1}</p><strong>{c.signature.line2}</strong><p>{c.signature.line3}</p>
            </div>
          </footer>
        </article>
      </div>
    </div>
  );
}
