import { useState, useEffect, useCallback } from 'react';

// Shared slide images — professional business/tech photos
const slides = [
  {
    image: 'https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=1600&auto=format&fit=crop&q=80',
    label: 'Team Collaboration',
  },
  {
    image: 'https://images.unsplash.com/photo-1573164713988-8665fc963095?w=1600&auto=format&fit=crop&q=80',
    label: 'Software Development',
  },
  {
    image: 'https://images.unsplash.com/photo-1551434678-e076c223a692?w=1600&auto=format&fit=crop&q=80',
    label: 'Modern Workspace',
  },
  {
    image: 'https://images.unsplash.com/photo-1504384308090-c894fdcc538d?w=1600&auto=format&fit=crop&q=80',
    label: 'Enterprise Solutions',
  },
  {
    image: 'https://images.unsplash.com/photo-1461749280684-dccba630e2f6?w=1600&auto=format&fit=crop&q=80',
    label: 'Code & Build',
  },
  {
    image: 'https://images.unsplash.com/photo-1498050108023-c5249f4df085?w=1600&auto=format&fit=crop&q=80',
    label: 'Developer Focus',
  },
];

/**
 * HeroSlider — reusable auto-advancing background image slider.
 * Renders absolutely inside the nearest `position: relative` container.
 * Shows prev/next arrows and dot indicators.
 */
export default function HeroSlider() {
  const [current, setCurrent] = useState(0);

  const next = useCallback(() => setCurrent(c => (c + 1) % slides.length), []);
  const prev = useCallback(() => setCurrent(c => (c - 1 + slides.length) % slides.length), []);

  useEffect(() => {
    const timer = setInterval(next, 5000);
    return () => clearInterval(timer);
  }, [next]);

  return (
    <div className="hero-slides">
      {slides.map((slide, i) => (
        <div
          key={slide.label}
          className={`hero-slide${i === current ? ' active' : ''}`}
          style={{ backgroundImage: `url(${slide.image})` }}
          aria-label={slide.label}
        />
      ))}

      {/* Arrows */}
      {/* <button className="hero-arrow prev" onClick={prev} aria-label="Previous slide">&#8249;</button>
      <button className="hero-arrow next" onClick={next} aria-label="Next slide">&#8250;</button> */}

      {/* Dots */}
      <div className="hero-dots">
        {slides.map((_, i) => (
          <button
            key={i}
            className={`hero-dot${i === current ? ' active' : ''}`}
            onClick={() => setCurrent(i)}
            aria-label={`Slide ${i + 1}`}
          />
        ))}
      </div>
    </div>
  );
}
