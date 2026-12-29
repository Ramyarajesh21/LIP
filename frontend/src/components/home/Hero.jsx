import { useEffect, useState } from 'react';
import { LocaleAnchor } from '../../locale.jsx';
import { ArrowDownRight, ArrowRight } from 'lucide-react';
import { homeContent } from '../../data/homeContent.js';
import { FeatureStrip } from './FeatureStrip.jsx';

const heroSlides = [
  { image: 'hero-family', position: 'center 42%' },
  { image: 'hero', position: 'center 50%' },
];

export function Hero() {
  const { hero } = homeContent;
  const [activeSlide, setActiveSlide] = useState(0);

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return undefined;
    const timer = window.setInterval(() => setActiveSlide((current) => (current + 1) % heroSlides.length), 6500);
    return () => window.clearInterval(timer);
  }, []);

  return (
    <section id="home" className="hero" aria-labelledby="hero-title">
      <div className="hero__slides" aria-hidden="true">
        {heroSlides.map((slide, index) => <div className={`hero__slide${index === activeSlide ? ' is-active' : ''}`} key={slide.image} style={{ backgroundImage: `image-set(url("/assets/images/home/hero-slides/${slide.image}-1920.webp") 1x, url("/assets/images/home/hero-slides/${slide.image}-4k.webp") 2x)`, backgroundPosition: slide.position }} />)}
      </div>
      <div className="hero__inner page-container">
        <div className="hero__copy hero-entrance">
          <p className="eyebrow eyebrow--gold">{hero.eyebrow}</p>
          <h1 id="hero-title">{<><span>Building a Better</span><span>Humanity Begins</span><em>With Us.</em></>}</h1>
          <p className="hero__lead">{hero.subheading}</p>
          <p className="hero__description">{hero.description}</p>
          <div className="hero__actions">
            <LocaleAnchor className="button button--gold" href="/join-membership">{hero.primaryCta}<ArrowRight size={17} aria-hidden="true" /></LocaleAnchor>
            <a className="button button--outline-light" href="#vision">{hero.secondaryCta}<ArrowDownRight size={16} aria-hidden="true" /></a>
          </div>
        </div>
      </div>
      <div className="hero__pagination" role="group" aria-label="Choose hero image">
        {heroSlides.map((slide, index) => <button key={slide.image} type="button" className={index === activeSlide ? 'is-active' : ''} aria-label={`Show hero image ${index + 1}`} aria-pressed={index === activeSlide} onClick={() => setActiveSlide(index)} />)}
      </div>
      <div className="hero__scroll" aria-hidden="true"><span />Scroll to explore</div>
      <FeatureStrip />
    </section>
  );
}
