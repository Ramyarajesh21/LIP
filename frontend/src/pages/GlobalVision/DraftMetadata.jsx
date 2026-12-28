import { useEffect } from 'react';
import { useMetadata } from '../LearningCentre/LearningShared.jsx';

export function DraftMetadata({lang, routes, content}) {
  useMetadata(content[lang],lang,routes[lang]);
  useEffect(() => {
    const tags = Object.entries(routes).map(([language,path]) => {
      const link = document.createElement('link');
      link.rel = 'alternate';
      link.hreflang = language;
      link.href = location.origin + path;
      document.head.append(link);
      return link;
    });
    const robots = document.createElement('meta');
    robots.name = 'robots';
    robots.content = 'noindex';
    document.head.append(robots);
    return () => [...tags,robots].forEach(tag => tag.remove());
  },[routes]);
  return null;
}

