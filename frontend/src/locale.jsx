import { createContext, useContext, useLayoutEffect } from 'react';
import { Link, Navigate, useLocation } from 'react-router-dom';

const pairs = [
  ['/contact', '/ta/contact'],
  ['/get-involved', '/ta/get-involved'],
  ['/join-membership', '/ta/join-membership', '/get-involved/membership'],
  ['/recognition-awards-certification', '/ta/recognition-awards-certification', '/get-involved/recognition'],
  ['/learning-centre-knowledge-library/', '/ta/learning-centre-knowledge-library/', '/learning-centre', '/learning-centre/learning-resources'],
  ['/global-movement/', '/ta/global-movement/', '/global-vision/global-movement'],
  ['/future-civilization/', '/ta/future-civilization/', '/global-vision/future-civilization'],
];

const clean = path => path.toLowerCase().replace(/\/+$/, '') || '/';

function withoutLegacyLanguage(search) {
  const parameters = new URLSearchParams(search);
  if (!parameters.has('lang', 'ta')) return search;
  parameters.delete('lang', 'ta');
  const remaining = parameters.toString();
  return remaining ? '?' + remaining : '';
}

export function localized(href) {
  if (typeof href !== 'string' || !href.startsWith('/') || href.startsWith('//')) return href;
  const url = new URL(href, window.location.origin);
  const pair = pairs.find(row => row.some(entry => clean(entry) === clean(url.pathname)));
  return (pair?.[0] ?? url.pathname) + withoutLegacyLanguage(url.search) + url.hash;
}

const Locale = createContext({ language: 'en', hrefFor: localized });
export const useLocale = () => useContext(Locale);

export function LocaleProvider({ children }) {
  const { pathname, search, hash } = useLocation();
  const legacyPair = pairs.find(([, legacy]) => clean(legacy) === clean(pathname));
  const normalizedSearch = withoutLegacyLanguage(search);

  useLayoutEffect(() => {
    document.documentElement.lang = 'en';
  }, []);

  if (legacyPair || normalizedSearch !== search) {
    return <Navigate replace to={{ pathname: legacyPair?.[0] ?? pathname, search: normalizedSearch, hash }} />;
  }

  return children;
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
