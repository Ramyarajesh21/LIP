import { useInView } from '../../hooks/useInView.js';

export function SectionHeading({ eyebrow, title, intro, centered = false, light = false, animateTitle = false }) {
  const ref = useInView();
  let letterIndex = 0;
  const titleParts = animateTitle ? title.split(/(\s+)/).map((part, partIndex) => {
    if (!part.trim()) return part;
    const wordIndex = letterIndex;
    letterIndex += Array.from(part).length;
    return <span className="section-heading__word" aria-hidden="true" key={`${part}-${partIndex}`}>
      {Array.from(part).map((letter, index) => <span className="section-heading__letter" style={{ '--letter-index': wordIndex + index }} key={`${letter}-${index}`}>{letter}</span>)}
    </span>;
  }) : title;
  return (
    <div ref={ref} className={`section-heading${centered ? ' section-heading--center' : ''}${light ? ' section-heading--light' : ''}${animateTitle ? ' section-heading--animate-title' : ''}`}>
      {eyebrow && <p className="eyebrow">{eyebrow}</p>}
      <h2 className={animateTitle ? 'section-heading__title--animated' : undefined} aria-label={animateTitle ? title : undefined}>{titleParts}</h2>
      {intro && <p className="section-heading__intro">{intro}</p>}
    </div>
  );
}
