
import { useEffect, useRef, useState } from 'react';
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
const directPageRoutes = new Set([
  '/about/founders-message',
  '/about/roadmap',
  '/about/transparency-governance',
  '/about/impact',
]);
const existingRoutes = new Set([
  '/', '/about', '/about/founders-message', '/about/roadmap',
  '/about/transparency-governance', '/about/impact', '/human-development',
  '/human-development/lifelong-journey', '/human-development/individuals',
  '/human-development/families', '/programmes/schools', '/programmes/teachers',
  '/programmes/corporates',
  '/programmes/communities', '/programmes/youth',
  '/programmes/clubs', '/live-in-peace-club', '/programmes/educators', '/live-in-peace-educator',
  '/programmes/volunteers', '/volunteer-network',
  '/get-involved/partnerships', '/partnerships',
  '/get-involved/membership', '/join-membership', '/join-membership/', '/ta/join-membership', '/ta/join-membership/',
  '/recognition-awards-certification/', '/get-involved/recognition', '/get-involved/recognition/', '/ta/recognition-awards-certification', '/ta/recognition-awards-certification/',
  '/programmes/healthcare-professionals',
]);
const navigationTarget = child => directPageRoutes.has(child.href)
  ? child.href
  : sectionRoutes[child.page] || child.href;

function DropdownChild({ child, closeMenus, pathname }) {
  const target = navigationTarget(child);
  const available = existingRoutes.has(child.href) || Boolean(sectionRoutes[child.page]);
  const active = pathname === child.href || pathname === target.split('#')[0];

  return available ? (
    <Link
      to={target}
      className={`nav-dropdown__link${active ? ' is-active' : ''}`}
      aria-current={active ? 'page' : undefined}
      onClick={closeMenus}
    >
      <span>{child.label}</span>
      <ChevronRight size={14} aria-hidden="true" />
    </Link>
  ) : (
    <span
      className="nav-dropdown__link nav-dropdown__pending"
      aria-disabled="true"
      title="Page development pending"
    >
      <span>{child.label}</span>
      <ChevronRight size={14} aria-hidden="true" />
    </span>
  );
}

export function SiteHeader({ language, onLanguageChange }) {
  const { pathname, hash, key } = useLocation();

  const [menuOpen, setMenuOpen] = useState(false);
  const [openDropdown, setOpenDropdown] = useState(null);

  const headerRef = useRef(null);
  const menuButtonRef = useRef(null);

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
      pathname === item.href ||
      pathname.startsWith(`${item.href}/`)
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

            {onLanguageChange ? (
              <button
                className="language-label"
                type="button"
                onClick={() =>
                  onLanguageChange(language === 'ta' ? 'en' : 'ta')
                }
                aria-label={
                  language === 'ta'
                    ? 'Switch page language to English'
                    : 'பக்க மொழியை தமிழுக்கு மாற்று'
                }
                style={{
                  border: 0,
                  padding: 0,
                  background: 'transparent',
                  cursor: 'pointer',
                }}
              >
                {language === 'ta' ? 'தமிழ்' : 'English'}
              </button>
            ) : (
              <span className="language-label">English</span>
            )}

            <button
              className="utility-search"
              type="button"
              aria-disabled="true"
              title="Search is not available yet"
            >
              <Search size={15} aria-hidden="true" />
              <span>Search</span>
            </button>

            <a className="utility-join" href="/#join">
              Join LIVE IN PEACE
              <ArrowUpRight size={14} aria-hidden="true" />
            </a>

          </div>
        </div>
      </div>

      {/* Main Navigation */}

      <div className="nav-shell">

        <Link
          to="/"
          className="brand-link"
          aria-label="LIVE IN PEACE GLOBAL home"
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
                key={item.label}
                className={`nav-item${active ? ' is-active' : ''}`}
                      >

                {hasChildren ? (
                  
<div className="nav-split">

  <Link
    to={item.href}
    className={`nav-trigger${active ? ' is-active' : ''}`}
    aria-current={pathname === item.href ? 'page' : undefined}
    onClick={closeMenus}
  >
    {item.label}
  </Link>

  <button
    id={`nav-trigger-${index}`}
    type="button"
    className="nav-arrow-toggle"
    aria-label={`Toggle ${item.label} submenu`}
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
                    to={item.href}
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
                                <DropdownChild key={child.href} child={child} closeMenus={closeMenus} pathname={pathname} />
                              ))}
                            </div>
                          </section>
                        ))}
                      </div>
                    ) : item.children.map(child => (
                      <DropdownChild key={child.href} child={child} closeMenus={closeMenus} pathname={pathname} />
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
