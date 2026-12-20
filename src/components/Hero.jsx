import { useEffect, useRef } from 'react';
import { eventConfig } from '../data/event.js';
import { EmberCanvas } from './EmberCanvas.jsx';
import { IconCalendar, IconChevronDown, IconExternal, IconPin, IconPlay, IconUsers } from './Icons.jsx';

export function Hero() {
  const { brand, edition, venue, hero, links } = eventConfig;
  const heroRef = useRef(null);

  // Subtle mouse-following spotlight on desktop pointers only
  useEffect(() => {
    const heroEl = heroRef.current;
    if (!heroEl) return;
    if (!window.matchMedia('(hover: hover) and (pointer: fine)').matches) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    let rafId = 0;
    let nextX = 50;
    let nextY = 38;

    function updateSpot() {
      heroEl.style.setProperty('--mx', `${nextX.toFixed(2)}%`);
      heroEl.style.setProperty('--my', `${nextY.toFixed(2)}%`);
      rafId = 0;
    }

    function onPointerMove(e) {
      if (e.pointerType !== 'mouse') return;
      const rect = heroEl.getBoundingClientRect();
      nextX = ((e.clientX - rect.left) / rect.width) * 100;
      nextY = ((e.clientY - rect.top) / rect.height) * 100;
      if (!rafId) rafId = requestAnimationFrame(updateSpot);
    }

    function onPointerLeave() {
      nextX = 50;
      nextY = 38;
      if (!rafId) rafId = requestAnimationFrame(updateSpot);
    }

    heroEl.addEventListener('pointermove', onPointerMove, { passive: true });
    heroEl.addEventListener('pointerleave', onPointerLeave);
    return () => {
      cancelAnimationFrame(rafId);
      heroEl.removeEventListener('pointermove', onPointerMove);
      heroEl.removeEventListener('pointerleave', onPointerLeave);
    };
  }, []);

  return (
    <section id="home" ref={heroRef} className="hero" aria-labelledby="hero-title">
      {/* Split stage curtain reveal panels */}
      <div className="hero-curtain hero-curtain--left" aria-hidden="true" />
      <div className="hero-curtain hero-curtain--right" aria-hidden="true" />

      {/* Clearly visible sweeping stage spotlight beams + mouse-following pool */}
      <div className="hero-spotlights" aria-hidden="true">
        <div className="spotlight-beam spotlight-beam--left" />
        <div className="spotlight-beam spotlight-beam--right" />
        <div className="spotlight-beam spotlight-beam--center" />
        <div className="spotlight-cursor" />
      </div>

      {/* Low-CPU floating ember particles (pauses when tab hidden) */}
      <EmberCanvas />

      {/* Soft floor light pool directly under the title */}
      <div className="hero-stage-floor" aria-hidden="true" />

      <div className="container hero-content">
        <p className="hero-kicker">
          <span className="hero-kicker-dot" aria-hidden="true" />
          <span>{brand.fullName}</span>
          <span aria-hidden="true">·</span>
          <span>{edition.eventType}</span>
        </p>

        <div className="hero-title-group">
          <span className="hero-devanagari" lang="hi">
            {edition.themeDevanagari}
          </span>
          <h1 id="hero-title" className="hero-outlined-word" data-text={edition.themeWord}>
            {edition.themeWord}
          </h1>
          <p className="hero-subtitle">{edition.themeSubtitle}</p>
        </div>

        <div className="hero-pill" role="group" aria-label="Event summary">
          <span className="hero-pill__item">{edition.number}</span>
          <span className="hero-pill__sep" aria-hidden="true" />
          <span className="hero-pill__item">
            <IconCalendar size={15} />
            {edition.shortDate}
          </span>
          <span className="hero-pill__sep" aria-hidden="true" />
          <span className="hero-pill__item">
            <IconPin size={15} />
            {venue.short}
          </span>
          {typeof edition.confirmedAttendeeCount === 'number' &&
            edition.confirmedAttendeeCount > 0 && (
              <>
                <span className="hero-pill__sep" aria-hidden="true" />
                <span className="hero-pill__item">
                  <IconUsers size={15} />
                  {edition.confirmedAttendeeCount}
                  {edition.attendeeSuffix || ''} Attendees
                </span>
              </>
            )}
        </div>

        <div className="hero-actions">
          <a href={hero.primaryCta.href} className="btn btn--primary">
            <IconPlay size={14} />
            {hero.primaryCta.label}
          </a>
          <a href={hero.secondaryCta.href} className="btn btn--secondary">
            {hero.secondaryCta.label}
          </a>
        </div>

        <p className="hero-note">
          Listed on{' '}
          <a href={links.officialTedUrl} target="_blank" rel="noopener noreferrer">
            ted.com/tedx/events/67197 <IconExternal size={13} />
          </a>
        </p>
      </div>

      <a href="#about" className="hero-scroll-cue" aria-label="Scroll to About section">
        <span>Scroll</span>
        <IconChevronDown size={18} className="hero-scroll-cue__icon" />
      </a>
    </section>
  );
}
