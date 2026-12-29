import { useLocale, localized } from '../../locale.jsx';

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
  const terms = [item.label, alias];
  return { href, label: item.label, terms: terms.join(' ').normalize().toLowerCase() };
});

function SiteSearch({ closeMenus }) {
  const { hrefFor } = useLocale();
  const dialog = useRef(null);
  const [query, setQuery] = useState('');
  const words = query.normalize().toLowerCase().trim().split(/\s+/);
  const results = searchPages.filter(page => words.every(word => page.terms.includes(word)));
  const title = 'Search';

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
        <button type="button" aria-label={'Close'} onClick={() => dialog.current.close()}>
          <X aria-hidden="true" />
        </button>
      </form>
      <div className="site-search-results" key={query}>
        {results.map(page => <Link key={page.href} to={hrefFor(page.href)}
          onClick={() => dialog.current.close()}>{page.label}</Link>)}
        {!results.length && <div role="status">{'No results'}</div>}
      </div>
    </dialog>
  </>;
}

function menuPath(path) {
  const english = localized(path).split(/[?#]/)[0].replace(/\/$/, '') || '/';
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
  const { hrefFor } = useLocale();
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
      <span>{child.label}</span>
      <ChevronRight size={14} aria-hidden="true" />
    </Link>
  );
}

export function SiteHeader() {
  const { pathname, hash, key } = useLocation();
  const { hrefFor } = useLocale();
  const activePath = menuPath(pathname);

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
  }, [pathname]);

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
            {brand.motto}
          </p>

          <div className="utility-bar__actions">

            <SiteSearch closeMenus={closeMenus} />

            <Link className="utility-join" to={hrefFor('/join-membership')}>
              {'Join LIVE IN PEACE'}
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
          aria-label={'LIVE IN PEACE GLOBAL ' + 'Home'}
          onClick={closeMenus}
 >
          <img
            src="/assets/logos/header-logo.png"
            srcSet="/assets/logos/header-logo.png 3x, /assets/logos/live-in-peace-primary-transparent.png 6x"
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
    {item.label}
  </Link>

  <button
    id={`nav-trigger-${index}`}
    type="button"
    className="nav-arrow-toggle"
    aria-label={item.label}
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
                    {item.label}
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
                            <h3 id={`nav-dropdown-${index}-${group.id}`}>{group.label}</h3>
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
