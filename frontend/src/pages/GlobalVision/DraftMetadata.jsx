import { useEffect } from 'react';
import { useMetadata } from '../LearningCentre/LearningShared.jsx';

export function DraftMetadata({canonical, content}) {
  useMetadata(content, canonical);
  useEffect(() => {
    const robots = document.createElement('meta');
    robots.name = 'robots';
    robots.content = 'noindex';
    document.head.append(robots);
    return () => robots.remove();
  },[]);
  return null;
}

