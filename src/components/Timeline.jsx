import { useEffect, useRef, useState } from 'react';
import { eventConfig } from '../data/event.js';
import { IconArrowLeft, IconArrowRight } from './Icons.jsx';

export function Timeline() {
  const items = eventConfig.timeline;
  const trackRef = useRef(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const [announcement, setAnnouncement] = useState('');

  // Keep active dot synced with native horizontal scroll position
  useEffect(() => {
    const track = trackRef.current;
    if (!track) return;

    let rafId = 0;
    function getNearestIndex() {
      const children = Array.from(track.children);
      if (!children.length) return 0;
      const targetLeft = track.scrollLeft;
      let bestIdx = 0;
      let bestDist = Infinity;
      children.forEach((child, idx) => {
        const dist = Math.abs(child.offsetLeft - track.offsetLeft - targetLeft);
        if (dist < bestDist) {
          bestDist = dist;
          bestIdx = idx;
        }
      });
      return bestIdx;
    }

    function onScroll() {
      cancelAnimationFrame(rafId);
      rafId = requestAnimationFrame(() => {
        const idx = getNearestIndex();
        setActiveIndex(idx);
      });
    }

    track.addEventListener('scroll', onScroll, { passive: true });
    return () => {
      cancelAnimationFrame(rafId);
      track.removeEventListener('scroll', onScroll);
    };
  }, []);

  function goToSlide(index) {
    const track = trackRef.current;
    if (!track) return;
    const clamped = Math.max(0, Math.min(items.length - 1, index));
    const slide = track.children[clamped];
    if (!slide) return;

    const behavior = window.matchMedia('(prefers-reduced-motion: reduce)').matches
      ? 'auto'
      : 'smooth';
    track.scrollTo({
      left: slide.offsetLeft - track.offsetLeft,
      behavior,
    });
    setActiveIndex(clamped);
    setAnnouncement(`Item ${clamped + 1} of ${items.length}: ${items[clamped].title}`);
  }

  function handleKeyDown(e) {
    if (e.key === 'ArrowRight') {
      e.preventDefault();
      goToSlide(activeIndex + 1);
    } else if (e.key === 'ArrowLeft') {
      e.preventDefault();
      goToSlide(activeIndex - 1);
    }
  }

  return (
    <section
      id="timeline"
      className="section section--grid-soft"
      aria-labelledby="timeline-heading"
    >
      <div className="container">
        <div className="carousel-header-row">
          <div className="section-header section-header--numbered" style={{ marginBlockEnd: 0 }}>
            <span className="section-number" aria-hidden="true">03</span>
            <span className="section-eyebrow">Event Day Schedule</span>
            <h2 id="timeline-heading" className="section-title">
              From stage doors to <em>final curtain</em>
            </h2>
            <p className="section-lead">
              Swipe, use arrows, or press left/right keys to follow the day from check-in to the
              closing curtain.
            </p>
          </div>

          <div className="carousel-controls">
            <button
              type="button"
              className="carousel-arrow"
              onClick={() => goToSlide(activeIndex - 1)}
              disabled={activeIndex === 0}
              aria-label="Previous schedule item"
            >
              <IconArrowLeft />
            </button>
            <button
              type="button"
              className="carousel-arrow"
              onClick={() => goToSlide(activeIndex + 1)}
              disabled={activeIndex === items.length - 1}
              aria-label="Next schedule item"
            >
              <IconArrowRight />
            </button>
          </div>
        </div>

        <div
          ref={trackRef}
          className="timeline-track"
          role="region"
          aria-roledescription="carousel"
          aria-label="Event day timeline"
          tabIndex={0}
          onKeyDown={handleKeyDown}
        >
          {items.map((item, idx) => (
            <article
              key={item.id}
              className="timeline-card"
              role="group"
              aria-roledescription="slide"
              aria-label={`${idx + 1} of ${items.length}`}
            >
              <div className="timeline-card__top">
                <span className="timeline-time">{item.time}</span>
                <span className="timeline-phase">{item.phase}</span>
              </div>
              <h3 className="timeline-card__title">{item.title}</h3>
              <p className="timeline-card__desc">{item.description}</p>
            </article>
          ))}
        </div>

        <div className="carousel-dots" aria-label="Timeline slide pagination">
          {items.map((item, idx) => (
            <button
              key={item.id}
              type="button"
              className="carousel-dot"
              aria-current={idx === activeIndex ? 'true' : undefined}
              aria-label={`Go to ${item.title} (${idx + 1} of ${items.length})`}
              onClick={() => goToSlide(idx)}
            />
          ))}
        </div>

        <div className="sr-only" aria-live="polite" aria-atomic="true">
          {announcement}
        </div>
      </div>
    </section>
  );
}
