import { useEffect, useRef, useState } from 'react';
import { eventConfig } from '../data/event.js';

const STEPS = [
  { key: 'what-if', line: 'What if?', note: 'Where curiosity sparks the first question.' },
  { key: 'how', line: 'How?', note: 'Where conviction demands a concrete plan.' },
  {
    key: 'sankalp',
    line: 'Sankalp.',
    deva: eventConfig.edition.themeDevanagari,
    note: 'The quiet promise to act—and finish what you begin.',
  },
];

/**
 * Scroll-driven manifesto moment highlighting three lines sequentially
 * as the reader moves through the Theme section.
 */
export function ThemeMoment() {
  const containerRef = useRef(null);
  const [activeStep, setActiveStep] = useState(0);

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;

    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setActiveStep(2);
      return;
    }

    let rafId = 0;
    function updateStep() {
      const rect = el.getBoundingClientRect();
      const vh = window.innerHeight || 800;
      // Progress from when top hits 82% of viewport to when center passes 36%
      const start = vh * 0.82;
      const end = vh * 0.18;
      const progress = Math.max(0, Math.min(1, (start - rect.top) / (start - end)));
      if (progress < 0.34) setActiveStep(0);
      else if (progress < 0.68) setActiveStep(1);
      else setActiveStep(2);
      rafId = 0;
    }

    function onScroll() {
      if (!rafId) rafId = requestAnimationFrame(updateStep);
    }

    updateStep();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });
    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, []);

  return (
    <div ref={containerRef} className="theme-moment" aria-label="Theme progression">
      <p className="theme-moment__eyebrow">The Shift Behind the Flame</p>
      <div className="theme-moment__lines">
        {STEPS.map((step, idx) => {
          const isActive = idx <= activeStep;
          const isCurrent = idx === activeStep;
          return (
            <div
              key={step.key}
              className={`theme-moment__item${isActive ? ' is-lit' : ''}${
                isCurrent ? ' is-current' : ''
              }`}
            >
              <span className="theme-moment__index" aria-hidden="true">
                0{idx + 1}
              </span>
              <span className="theme-moment__word">
                {step.line}
                {step.deva && (
                  <span className="theme-moment__deva" lang="hi">
                    {step.deva}
                  </span>
                )}
              </span>
              <span className="theme-moment__note">{step.note}</span>
            </div>
          );
        })}
      </div>
    </div>
  );
}
