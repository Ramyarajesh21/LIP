import { useEffect } from 'react';
import { useInView } from '../../hooks/useInView.js';

export function Reveal({children, className=''}) {
  const ref = useInView();
  return <div ref={ref} className={'stagger-reveal '+className}>{children}</div>;
}

export function Details({title, items}) {
  return <details><summary>{title}</summary>{items.map(line => <p key={line}>{line}</p>)}</details>;
}

export function useMetadata(c, lang, canonical = (lang === 'ta' ? '/ta' : '') + '/learning-centre-knowledge-library/') {
  useEffect(() => {
    const head = document.head;
    const oldTitle = document.title;
    document.title = c.title;
    const tags = [...head.querySelectorAll('meta[name="description"],meta[property^="og:"],meta[name^="twitter:"]')]
      .filter(tag => /title|description/.test(tag.name || tag.getAttribute('property')));
    const original = tags.map(tag => tag.content);
    tags.forEach(tag => tag.content = (tag.name || tag.getAttribute('property')).endsWith('title') ? c.title : c.description);
    const link = document.createElement('link');
    link.rel = 'canonical';
    link.href = location.origin + canonical;
    head.append(link);
    return () => {
      document.title = oldTitle;
      tags.forEach((tag,i) => tag.content = original[i]);
      link.remove();
    };
  }, [c,lang,canonical]);
}

