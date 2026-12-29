import { createContext, useContext, useLayoutEffect, useRef } from 'react';
import { Link, useLocation, useNavigate, useNavigationType } from 'react-router-dom';

// Canonical registered pairs followed by English aliases for the same page.
const pairs = [
  ['/contact', '/ta/contact'],
  ['/get-involved', '/ta/get-involved'],
  ['/join-membership', '/ta/join-membership', '/get-involved/membership'],
  ['/recognition-awards-certification', '/ta/recognition-awards-certification', '/get-involved/recognition'],
  ['/learning-centre-knowledge-library/', '/ta/learning-centre-knowledge-library/', '/learning-centre', '/learning-centre/learning-resources'],
  ['/global-movement/', '/ta/global-movement/', '/global-vision/global-movement'],
  ['/future-civilization/', '/ta/future-civilization/', '/global-vision/future-civilization'],
];

// Only pages with existing bilingual copy support the in-place query selector.
const bilingual = new Set([
  '/', '/about', '/about/founders-message', '/about/roadmap', '/about/impact',
  '/about/transparency-governance', '/human-development', '/human-development/individuals',
  '/human-development/families', '/human-development/lifelong-journey',
  '/programmes', '/programmes/schools', '/programmes/teachers', '/programmes/youth',
  '/programmes/communities', '/programmes/healthcare-professionals', '/preview/healthcare-professionals',
  '/programmes/corporates', '/programmes/clubs', '/live-in-peace-club',
  '/programmes/educators', '/live-in-peace-educator', '/programmes/volunteers', '/volunteer-network',
  '/get-involved/partnerships', '/partnerships', '/learning-centre/educational-programmes',
  '/humanity-global-peace', '/global-vision/humanity-global-peace', '/global-vision',
]);
const clean = path => path.toLowerCase().replace(/\/+$/, '') || '/';
const pairFor = path => pairs.find(row => row.some(entry => clean(entry) === clean(path)));

export function localized(href, language) {
  if (typeof href !== 'string' || !href.startsWith('/') || href.startsWith('//')) return href;
  const url = new URL(href, window.location.origin);
  const pair = pairFor(url.pathname);
  if (pair) {
    url.pathname = language === 'ta' ? pair[1] : pair[0];
    if (url.searchParams.has('lang')) url.searchParams.delete('lang');
  } else if (bilingual.has(clean(url.pathname))) {
    if (language === 'ta') url.searchParams.set('lang', 'ta');
    else if (url.searchParams.has('lang')) url.searchParams.delete('lang');
  } else return href;
  return url.pathname + url.search + url.hash;
}

const Locale = createContext(null);
export const useLocale = () => useContext(Locale);

export function LocaleProvider({ children }) {
  const { pathname, search, hash } = useLocation();
  const navigate = useNavigate();
  const action = useNavigationType();
  const previousPath = useRef(pathname);

  // Router links change the URL without the browser's document fragment lookup.
  useLayoutEffect(() => {
    const changed = previousPath.current !== pathname;
    previousPath.current = pathname;
    if (!changed || action === 'POP') return;
    if (hash) document.getElementById(hash.slice(1))?.scrollIntoView({ behavior: 'instant' });
    else window.scrollTo({ top: 0, behavior: 'instant' });
  }, [action, pathname, hash]);
  const pair = pairFor(pathname);
  const available = Boolean(pair) || bilingual.has(clean(pathname));
  const tamil = pair ? clean(pathname) === clean(pair[1])
    : available && new URLSearchParams(search).get('lang') === 'ta';
  const language = tamil ? 'ta' : 'en';

  // The URL is durable across reloads and history traversal, even without storage.
  useLayoutEffect(() => {
    document.documentElement.lang = language;
  }, [language]);

  function setLanguage(next) {
    if (available && next !== language) navigate(localized(pathname + search + hash, next));
  }

  return <Locale.Provider value={{ language, setLanguage, available, hrefFor: href => localized(href, language) }}>
    {children}
  </Locale.Provider>;
}

export function LocaleAnchor({ href, ...props }) {
  const { hrefFor } = useLocale();
  if (typeof href === 'string' && href.startsWith('/') && !href.startsWith('//')) {
    return <Link {...props} to={hrefFor(href)} />;
  }
  return <a {...props} href={href} />;
}

export function LocaleLink({ to, ...props }) {
  const { hrefFor } = useLocale();
  const { search } = useLocation();
  const target = typeof to === 'string' && to.startsWith('#') ? { search, hash: to } : hrefFor(to);
  return <Link {...props} to={target} />;
}
