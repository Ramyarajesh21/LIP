import { useLocale, localized } from '../../locale.jsx';
import { navLabel } from '../../data/navigationTamil.js';

import { useEffect, useLayoutEffect, useRef, useState } from 'react';
import {
  ArrowUpRight,
  Globe2,
  Menu,
  Search,
  X,
  ChevronDown,
  ChevronRight,
} from 'lucide-react';

import { brand } from '../../data/homeContent.js';
import { navigation } from '../../data/navigation.js';
import { Link, useLocation } from 'react-router-dom';

const sectionRoutes = {
  2: '/about#why-live-in-peace',
  3: '/about#vision',
  4: '/human-development#framework',
};
const searchPages = navigation.flatMap(item => [item, ...(item.children || [])]).map(item => {
  const href = sectionRoutes[item.page] || item.href;
  const alias = href === '/learning-centre' ? 'Learning Resources'
    : href === '/global-vision' ? 'Humanity & Global Peace' : '';
  const terms = [item.label, alias].flatMap(label => [label, navLabel(label, 'ta')]);
  return { href, label: item.label, terms: terms.join(' ').normalize().toLowerCase() };
});

function SiteSearch({ closeMenus }) {
  const { language, hrefFor } = useLocale();
  const dialog = useRef(null);
  const [query, setQuery] = useState('');
  const words = query.normalize().toLowerCase().trim().split(/\s+/);
  const results = searchPages.filter(page => words.every(word => page.terms.includes(word)));
  const title = navLabel('Search', language);
  const tamil = language === 'ta';

  return <>
    <button className="utility-search" type="button" aria-label={title} aria-haspopup="dialog"
      onClick={() => { closeMenus(); dialog.current.showModal(); }}>
      <Search size={15} aria-hidden="true" />
      <span>{title}</span>
    </button>
    <dialog className="site-search" ref={dialog} aria-label={title} onClose={() => setQuery('')}>
      <form role="search" onSubmit={event => {
        event.preventDefault();
        if (query.trim()) dialog.current.querySelector('a')?.click();
      }}>
        <input type="search" autoFocus aria-label={title} placeholder={title}
          value={query} onChange={event => setQuery(event.target.value)} />
        <button type="button" aria-label={tamil ? 'மூடு' : 'Close'} onClick={() => dialog.current.close()}>
          <X aria-hidden="true" />
        </button>
      </form>
      <div className="site-search-results" key={query}>
        {results.map(page => <Link key={page.href} to={hrefFor(page.href)}
          onClick={() => dialog.current.close()}>{navLabel(page.label, language)}</Link>)}
        {!results.length && <div role="status">{tamil ? 'முடிவுகள் இல்லை' : 'No results'}</div>}
      </div>
    </dialog>
  </>;
}

function menuPath(path) {
  const english = localized(path, 'en').split(/[?#]/)[0].replace(/\/$/, '') || '/';
  return ({
    '/future-civilization': '/global-vision/future-civilization',
    '/global-movement': '/global-vision/global-movement',
    '/humanity-global-peace': '/global-vision/humanity-global-peace',
    '/learning-centre-knowledge-library': '/learning-centre/learning-resources',
    '/join-membership': '/get-involved/membership',
    '/recognition-awards-certification': '/get-involved/recognition',
    '/partnerships': '/get-involved/partnerships',
    '/volunteer-network': '/programmes/volunteers',
    '/live-in-peace-club': '/programmes/clubs',
    '/live-in-peace-educator': '/programmes/educators',
    '/preview/healthcare-professionals': '/programmes/healthcare-professionals',
  })[english] || english;
}

function DropdownChild({ child, closeMenus, pathname }) {
  const { hrefFor, language } = useLocale();
  const { hash } = useLocation();
  const target = sectionRoutes[child.page] || child.href;
  const section = target.split('#')[1];
  const active = pathname === menuPath(target) && (!section || hash === '#' + section);
  const destination = hrefFor(target);

  return (
    <Link
      to={destination}
      className={`nav-dropdown__link${active ? ' is-active' : ''}`}
      aria-current={active ? 'page' : undefined}
      onClick={closeMenus}
    >
      <span>{navLabel(child.label, language)}</span>
      <ChevronRight size={14} aria-hidden="true" />
    </Link>
  );
}

export function SiteHeader() {
  const { pathname, hash, key } = useLocation();
  const { language, setLanguage: onLanguageChange, available, hrefFor } = useLocale();
  const activePath = menuPath(pathname);
  const label = text => navLabel(text, language);
  const partial = ['/', '/about', '/programmes', '/programmes/communities'].includes(activePath);

  const [menuOpen, setMenuOpen] = useState(false);
  const [openDropdown, setOpenDropdown] = useState(null);

  const headerRef = useRef(null);
  const menuButtonRef = useRef(null);

  useLayoutEffect(() => {
    const header = headerRef.current;
    const root = document.documentElement;
    const measure = () => root.style.setProperty('--sticky-header-height', header.offsetHeight + 'px');
    measure();
    const observer = new ResizeObserver(measure);
    observer.observe(header);
    return () => {
      observer.disconnect();
      root.style.removeProperty('--sticky-header-height');
    };
  }, []);

  const closeMenus = () => {
    setMenuOpen(false);
    setOpenDropdown(null);
  };

  useEffect(() => {
    setMenuOpen(false);
    setOpenDropdown(null);
  }, [pathname, language]);

  useEffect(() => {
    if (pathname !== '/human-development' || hash !== '#framework') return;

    const frame = requestAnimationFrame(() => {
      document.getElementById('framework')?.scrollIntoView({
        behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth',
        block: 'start',
      });
    });
    return () => cancelAnimationFrame(frame);
  }, [pathname, hash, key]);

  useEffect(() => {
    const handleOutsideClick = (event) => {
      if (!headerRef.current?.contains(event.target)) {
        setMenuOpen(false);
        setOpenDropdown(null);
      }
    };

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        if (openDropdown !== null) {
          document.getElementById(
            `nav-trigger-${openDropdown}`
          )?.focus();
          if (['/learning-centre', '/global-vision'].includes(navigation[openDropdown].href)) {
            setOpenDropdown(null);
            return;
          }
        } else if (menuOpen) {
          menuButtonRef.current?.focus();
        }

        setMenuOpen(false);
        setOpenDropdown(null);
      }
    };

    document.addEventListener('pointerdown', handleOutsideClick);
    document.addEventListener('keydown', handleKeyDown);

    return () => {
      document.removeEventListener('pointerdown', handleOutsideClick);
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, [menuOpen, openDropdown]);

  const isActive = (item) => {
    if (item.href === '/') {
      return pathname === '/';
    }

    return (
      activePath === item.href ||
      activePath.startsWith(`${item.href}/`)
    );
  };

  const toggleDropdown = (index) => {
    setOpenDropdown((current) =>
      current === index ? null : index
    );
  };

  return (
    <header className="site-header" ref={headerRef}>

      {/* Existing Utility Bar */}

      <div className="utility-bar">
        <div className="utility-bar__inner">

          <p>
            <Globe2 size={15} aria-hidden="true" />
            {language === 'ta' ? 'அமைதியைக் கற்போம் • அமைதியாக வாழ்வோம் • அமைதியைப் பகிர்வோம்' : brand.motto}
          </p>

          <div className="utility-bar__actions">

            {available ? (
              <button
                className="language-label"
                title={partial ? "Tamil translation is partial" : undefined}
                type="button"
                onClick={() =>
                  onLanguageChange(language === 'ta' ? 'en' : 'ta')
                }
                aria-label={
                  language === 'ta'
                    ? 'தமிழ் · Switch page language to English'
                    : 'English · பக்க மொழியை தமிழுக்கு மாற்று'
                }
                style={{
                  border: 0,
                  padding: 0,
                  background: 'transparent',
                  cursor: 'pointer',
                }}
              >
                {language === 'ta' ? 'தமிழ்' : 'English'}{partial && language === 'ta' && <span lang="en"> (partial)</span>}
              </button>
            ) : (
              <span className="language-label" title="Tamil translation unavailable">English only</span>
            )}

            <SiteSearch closeMenus={closeMenus} />

            <Link className="utility-join" to={hrefFor('/join-membership')}>
              {label('Join LIVE IN PEACE')}
              <ArrowUpRight size={14} aria-hidden="true" />
            </Link>

          </div>
        </div>
      </div>

      {/* Main Navigation */}

      <div className="nav-shell">

        <Link
          to={hrefFor('/')}
          className="brand-link"
          aria-label={'LIVE IN PEACE GLOBAL ' + label('Home')}
          onClick={closeMenus}
        >
          <img
            src="/assets/logos/live-in-peace-primary-transparent.png"
            width="410"
            height="137"
            alt="LIVE IN PEACE GLOBAL — Learn Peace, Live Peace, Share Peace"
          />
        </Link>

        {/* Mobile Toggle */}

        <button
          ref={menuButtonRef}
          className="menu-toggle"
          type="button"
          aria-label={
            menuOpen ? 'Close navigation menu' : 'Open navigation menu'
          }
          aria-expanded={menuOpen}
          aria-controls="primary-navigation"
          onClick={() => {
            setMenuOpen(!menuOpen);
            setOpenDropdown(null);
          }}
        >
          {menuOpen ? <X /> : <Menu />}
        </button>

        {/* Eight Main Menus */}

        <nav
          id="primary-navigation"
          className={`primary-navigation${menuOpen ? ' is-open' : ''}`}
          aria-label="Main navigation"
        >
          {navigation.map((item, index) => {

            const hasChildren = Boolean(item.children?.length);
            const active = isActive(item);
            const expanded = openDropdown === index;
            return (
              <div
                key={item.href}
                className={`nav-item${active ? ' is-active' : ''}`}
                      >

                {hasChildren ? (
                  
<div className="nav-split">

  <Link
    to={hrefFor(item.href)}
    className={`nav-trigger${active ? ' is-active' : ''}`}
    aria-current={activePath === item.href ? 'page' : undefined}
    onClick={closeMenus}
  >
    {label(item.label)}
  </Link>

  <button
    id={`nav-trigger-${index}`}
    type="button"
    className="nav-arrow-toggle"
    aria-label={label(item.label)}
    aria-expanded={expanded}
    aria-controls={`nav-dropdown-${index}`}
    onClick={() => toggleDropdown(index)}
  >
    <ChevronDown
      size={14}
      className={expanded ? 'chevron-open' : ''}
      aria-hidden="true"
    />
  </button>

</div>

                ) : (
                  <Link
                    to={hrefFor(item.href)}
                    className={`nav-trigger${active ? ' is-active' : ''}`}
                    aria-current={active ? 'page' : undefined}
                    onClick={closeMenus}
                  >
                    {label(item.label)}
                  </Link>
                )}

                {hasChildren && expanded && (
                  <div
                    id={`nav-dropdown-${index}`}
                    className={`nav-dropdown${item.megaMenu ? ' nav-dropdown--mega' : ''}`}
                  >

                    {item.megaMenu ? (
                      <div className="nav-dropdown__groups">
                        {[
                          { id: 'serve', label: 'Who We Serve' },
                          { id: 'engage', label: 'Ways to Engage' },
                        ].map(group => (
                          <section
                            key={group.id}
                            className="nav-dropdown__group"
                            aria-labelledby={`nav-dropdown-${index}-${group.id}`}
                          >
                            <h3 id={`nav-dropdown-${index}-${group.id}`}>{label(group.label)}</h3>
                            <div className="nav-dropdown__group-links">
                              {item.children.filter(child => child.group === group.id).map(child => (
                                <DropdownChild key={child.href} child={child} closeMenus={closeMenus} pathname={activePath} />
                              ))}
                            </div>
                          </section>
                        ))}
                      </div>
                    ) : item.children.map(child => (
                      <DropdownChild key={child.href} child={child} closeMenus={closeMenus} pathname={activePath} />
                    ))}

                  </div>
                )}

              </div>
            );
          })}
        </nav>

      </div>
    </header>
  );
}
