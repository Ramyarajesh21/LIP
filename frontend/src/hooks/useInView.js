import { useEffect, useRef } from 'react';

// All reveal targets share the same viewport and threshold.
const pending = new Set();
let observer;
let preference;

function release(node) {
  if (!pending.delete(node)) return;
  observer.unobserve(node);
  if (!pending.size) {
    observer.disconnect();
    observer = null;
    preference?.removeEventListener?.('change', onPreference);
  }
}

function show(node, immediate = false) {
  if (immediate) node.classList.remove('reveal-ready');
  node.classList.add('is-visible');
  release(node);
}

function onPreference(event) {
  if (event.matches) pending.forEach(node => show(node, true));
}

export function useInView() {
  const ref = useRef(null);

  useEffect(() => {
    const node = ref.current;
    if (!node || node.classList.contains('is-visible')) return;
    preference ??= window.matchMedia?.('(prefers-reduced-motion: reduce)');
    if (!window.IntersectionObserver || preference?.matches || node.matches(':focus-within, :target') || node.querySelector(':target')) {
      show(node, true);
      return;
    }
    try {
      if (!observer) {
        observer = new IntersectionObserver(entries => {
          for (const entry of entries) {
            if (entry.isIntersecting && pending.has(entry.target)) show(entry.target);
          }
        }, { threshold: 0.12, rootMargin: '0px 0px -36px 0px' });
        preference?.addEventListener?.('change', onPreference);
      }
      pending.add(node);
      observer.observe(node);
      node.classList.add('reveal-ready');
    } catch {
      show(node, true);
      return;
    }
    return () => release(node);
  }, []);

  return ref;
}
