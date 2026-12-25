import { useLayoutEffect } from 'react';
import { Outlet, useLocation } from 'react-router-dom';
import { SiteHeader } from '../../components/layout/SiteHeader.jsx';
import { SiteFooter } from '../../components/layout/SiteFooter.jsx';
import styles from './AboutPage.module.css';

export function AboutSectionLayout() {
  const { key, hash } = useLocation();

  useLayoutEffect(() => {
    if (!hash) window.scrollTo({ top: 0, behavior: 'instant' });
  }, [key, hash]);

  return (
    <div className={styles.page} id="about-top">
      <a className="skip-link" href="#about-main">Skip to main content</a>
      <SiteHeader />
      <main id="about-main">
        <Outlet />
      </main>
      <SiteFooter />
    </div>
  );
}
