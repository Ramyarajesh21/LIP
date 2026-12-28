import { useInView } from '../../hooks/useInView.js';

// Keep Tamil vowel signs and consonants together during the existing letter animation.
const graphemes = typeof Intl.Segmenter === 'function'
  ? new Intl.Segmenter('ta', { granularity: 'grapheme' }) : null;

export function SectionHeading({ eyebrow, title, titleLang, intro, centered = false, light = false, animateTitle = false }) {
  const ref = useInView();
  let letterIndex = 0;
  const titleParts = animateTitle ? title.split(/(\s+)/).map((part, partIndex) => {
    if (!part.trim()) return part;
    const wordIndex = letterIndex;
    const letters = /[஀-௿]/.test(part)
      ? (graphemes ? Array.from(graphemes.segment(part), item => item.segment) : [part])
      : Array.from(part);
    letterIndex += letters.length;
    return <span className="section-heading__word" aria-hidden="true" key={`${part}-${partIndex}`}>
      {letters.map((letter, index) => <span className="section-heading__letter" style={{ '--letter-index': wordIndex + index }} key={`${letter}-${index}`}>{letter}</span>)}
    </span>;
  }) : title;
  return (
    <div ref={ref} className={`section-heading${centered ? ' section-heading--center' : ''}${light ? ' section-heading--light' : ''}${animateTitle ? ' section-heading--animate-title' : ''}`}>
      {eyebrow && <p className="eyebrow">{eyebrow}</p>}
      <h2 lang={titleLang} className={animateTitle ? 'section-heading__title--animated' : undefined} aria-label={animateTitle ? title : undefined}>{titleParts}</h2>
      {intro && <p className="section-heading__intro">{intro}</p>}
    </div>
  );
}
