import { useEffect, useRef } from 'react';

export function useInView() {
  const ref = useRef(null);

  useEffect(() => {
    const node = ref.current;
    if (!node || !('IntersectionObserver' in window)) return undefined;
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        node.classList.add('is-visible');
        observer.unobserve(node);
      }
    }, { threshold: 0.12, rootMargin: '0px 0px -36px 0px' });
    node.classList.add('reveal-ready');
    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  return ref;
}
