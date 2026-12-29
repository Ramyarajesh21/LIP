import { useInView } from '../../hooks/useInView.js';

const variants = {
  stagger: 'stagger-reveal', // Preserve existing Learning and Global Vision sequences.
  group: 'stagger-reveal motion-group',
  content: 'reveal-content',
  body: 'reveal-content motion-body',
  image: 'reveal-image',
};

export function Reveal({ as: Tag = 'div', variant = 'stagger', className = '', ...props }) {
  const ref = useInView();
  return <Tag {...props} ref={ref} className={`${variants[variant]} ${className}`.trim()} />;
}

export function RevealImage(props) {
  return <Reveal {...props} as="img" variant="image" />;
}
