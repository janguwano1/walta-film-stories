import { useEffect, useState, type ReactNode } from 'react';
import { Link } from '@tanstack/react-router';
import { ArrowUpRight } from 'lucide-react';
import { Button } from '@/components/ui/button';
import background from '@/assets/hero-background.jpg.asset.json';
import { filmArt } from './filmArt';

export type HeroSlideItem = {
  title: string;
  kicker: string;
  description: string;
  tone: string;
};

/** Must match the hero-slide-fill animation duration in portfolio.css. */
const DURATION = 6500;

/**
 * Auto-advancing hero slide. Slides cross-fade; hovering or focusing the
 * banner pauses the rotation, and reduced-motion settings stop it entirely.
 */
export function HeroSlide({ slides, onOpen, heading }: { slides: HeroSlideItem[]; onOpen: (index: number) => void; heading?: ReactNode }) {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const [reduced, setReduced] = useState(false);
  const count = slides.length;

  useEffect(() => {
    const media = window.matchMedia('(prefers-reduced-motion: reduce)');
    setReduced(media.matches);
    const onChange = () => setReduced(media.matches);
    media.addEventListener('change', onChange);
    return () => media.removeEventListener('change', onChange);
  }, []);

  useEffect(() => {
    if (paused || reduced || count < 2) return;
    const timer = window.setTimeout(() => setIndex(i => (i + 1) % count), DURATION);
    return () => window.clearTimeout(timer);
  }, [index, paused, reduced, count]);

  const go = (next: number) => { if (count > 0) setIndex(((next % count) + count) % count); };

  return (
    <section
      className="hero-slide"
      aria-label="Featured films"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)}
      onBlur={event => { if (!event.currentTarget.contains(event.relatedTarget)) setPaused(false); }}
      onKeyDown={event => { if (event.key === 'ArrowLeft' || event.key === 'ArrowRight') { event.preventDefault(); go(index + (event.key === 'ArrowRight' ? 1 : -1)); } }}
    >
      {heading}
      <div className="hero-slide-stage">
        {slides.map((slide, i) => (
          <article
            key={slide.title}
            className={`hero-slide-item tone-${slide.tone}${i === index ? ' is-active' : ''}`}
            aria-hidden={i !== index}
            inert={i !== index}
          >
            <div className="hero-slide-media" aria-hidden="true">
              <img src={filmArt[slide.tone] ?? background.url} alt="" loading={i === 0 ? 'eager' : 'lazy'} />
            </div>
            <div className="hero-slide-copy">
              <p className="portfolio-eyebrow hero-slide-kicker">{slide.kicker}</p>
              <h2 className="hero-slide-title">{slide.title}</h2>
              <p className="hero-slide-text">{slide.description}</p>
              <div className="hero-slide-actions">
                <Button className="portfolio-button hero-slide-btn" onClick={() => onOpen(i)}>
                  FILM DETAILS <ArrowUpRight />
                </Button>
                <Button asChild className="portfolio-button hero-slide-btn hero-slide-btn-ghost">
                  <Link to="/contact">SCREENING ENQUIRY</Link>
                </Button>
              </div>
            </div>
          </article>
        ))}
      </div>

      <div className="hero-slide-controls">
        <div className="hero-slide-dots">
          {slides.map((slide, i) => (
            <Button
              variant="ghost"
              key={slide.title}
              type="button"
              className={`hero-slide-dot${i === index ? ' is-active' : ''}`}
              aria-label={`Show ${slide.title}`}
              aria-current={i === index ? 'true' : undefined}
              onClick={() => go(i)}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
