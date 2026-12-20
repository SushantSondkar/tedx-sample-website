import { useEffect, useRef, useState } from 'react';
import { eventConfig } from '../data/event.js';
import { IconFlame } from './Icons.jsx';
import { ThemeMoment } from './ThemeMoment.jsx';

function AnimatedCounter({ target, suffix = '' }) {
  const [display, setDisplay] = useState(target);
  const ref = useRef(null);
  const hasAnimated = useRef(false);

  useEffect(() => {
    setDisplay(target);
    const node = ref.current;
    if (!node) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      return;
    }

    let rafId = 0;
    const observer = new IntersectionObserver(
      (entries) => {
        if (!entries[0]?.isIntersecting || hasAnimated.current) return;
        hasAnimated.current = true;
        // Quick count-up for large numbers; keep small single-digit stats exact immediately
        if (target <= 10) {
          setDisplay(target);
          observer.disconnect();
          return;
        }
        const duration = 650;
        const start = performance.now();

        function tick(now) {
          const progress = Math.min((now - start) / duration, 1);
          const eased = 1 - Math.pow(1 - progress, 3);
          setDisplay(Math.round(eased * target));
          if (progress < 1) {
            rafId = requestAnimationFrame(tick);
          } else {
            setDisplay(target);
          }
        }
        rafId = requestAnimationFrame(tick);
        observer.disconnect();
      },
      { threshold: 0.35 }
    );

    observer.observe(node);
    return () => {
      cancelAnimationFrame(rafId);
      observer.disconnect();
    };
  }, [target]);

  return (
    <span ref={ref} className="stat-value">
      {display}
      {suffix}
    </span>
  );
}

/* Original geometric SVG stage-flame emblem (not copied from reference) */
function StageFlameArt() {
  return (
    <svg
      className="stage-flame-svg"
      viewBox="0 0 220 220"
      role="img"
      aria-label="Geometric stage spotlight converging on a rising flame"
    >
      <defs>
        <linearGradient id="flameCore" x1="50%" y1="100%" x2="50%" y2="0%">
          <stop offset="0%" stopColor="#EB0028" />
          <stop offset="58%" stopColor="#FF3B4E" />
          <stop offset="100%" stopColor="#FFE4BE" />
        </linearGradient>
        <linearGradient id="spotCone" x1="50%" y1="0%" x2="50%" y2="100%">
          <stop offset="0%" stopColor="#FFE4BE" stopOpacity="0.28" />
          <stop offset="100%" stopColor="#EB0028" stopOpacity="0" />
        </linearGradient>
      </defs>

      {/* Spotlight cone & orbital rings */}
      <polygon points="110,8 26,204 194,204" fill="url(#spotCone)" />
      <circle cx="110" cy="112" r="82" fill="none" stroke="currentColor" strokeOpacity="0.16" strokeWidth="1" />
      <circle cx="110" cy="112" r="58" fill="none" stroke="#EB0028" strokeOpacity="0.4" strokeDasharray="4 6" strokeWidth="1.2" />

      {/* Outer stylized flame */}
      <path
        d="M110 38 C128 74 156 96 156 136 C156 164 136 184 110 184 C84 184 64 164 64 136 C64 106 82 88 94 70 C96 86 102 92 106 94 C102 74 104 54 110 38 Z"
        fill="url(#flameCore)"
      />
      {/* Inner luminous core */}
      <path
        d="M110 108 C121 125 130 136 130 152 C130 165 121 174 110 174 C99 174 90 165 90 152 C90 138 100 124 110 108 Z"
        fill="#FFE4BE"
        fillOpacity="0.92"
      />
      {/* Stage horizon line */}
      <line x1="36" y1="194" x2="184" y2="194" stroke="#EB0028" strokeWidth="2" strokeLinecap="round" />
    </svg>
  );
}

export function AboutBento() {
  const { edition, about, speakers } = eventConfig;
  const speakerCount = speakers.length;

  // Derive speaker count directly from the speakers array so it can never disagree
  const stats = [
    {
      value: speakerCount,
      suffix: '',
      label: speakerCount === 1 ? 'Curated Speaker' : 'Curated Speakers',
      note: 'Across ideas, art & service',
    },
    ...about.staticStats,
  ];

  // Show verified attendance count only once populated in event.js
  if (typeof edition.confirmedAttendeeCount === 'number' && edition.confirmedAttendeeCount > 0) {
    stats.push({
      value: edition.confirmedAttendeeCount,
      suffix: edition.attendeeSuffix || '',
      label: 'Attendees & Guests',
      note: 'Joined us at KKWIEER Nashik',
    });
  }

  const highlights = [
    ...about.highlights,
    `${speakerCount} inspiring speakers from diverse walks of life`,
  ];

  return (
    <section id="about" className="section section--grid" aria-labelledby="about-heading">
      <div className="container">
        <div className="section-header section-header--numbered reveal">
          <span className="section-number" aria-hidden="true">01</span>
          <span className="section-eyebrow">About &amp; Theme</span>
          <h2 id="about-heading" className="section-title">
            Turning quiet conviction into <em>stage-worthy</em> action
          </h2>
          <p className="section-lead">
            Hosted at {eventConfig.venue.name}, the {edition.year} edition brought together thinkers,
            artists, changemakers, and students under one spotlight.
          </p>
        </div>

        <ThemeMoment />

        <div className="bento-grid">
          <article id="theme" className="bento-card bento-card--theme reveal">
            <span className="bento-label">
              {edition.themeTitle} ({edition.themeDevanagari}) — {edition.themeSubtitle}
            </span>
            <blockquote className="theme-quote">{about.themeQuote}</blockquote>
            <p className="bento-body">{about.themeDescription}</p>
          </article>

          <div className="bento-card bento-card--emblem reveal">
            <StageFlameArt />
            <div className="emblem-caption">
              <span className="emblem-caption__deva" lang="hi">
                {edition.themeDevanagari}
              </span>
              <span className="emblem-caption__en">{edition.themeSubtitle}</span>
            </div>
          </div>

          <div className="bento-card bento-card--stats reveal" aria-label="Event statistics">
            <div className="stats-grid">
              {stats.map((stat) => (
                <div key={stat.label} className="stat-item">
                  <AnimatedCounter target={stat.value} suffix={stat.suffix} />
                  <span className="stat-label">{stat.label}</span>
                  <span className="stat-note">{stat.note}</span>
                </div>
              ))}
            </div>
          </div>

          <article id="about-tedx" className="bento-card bento-card--tedx reveal">
            <span className="bento-label">Global Spirit, Local Stage</span>
            <div className="tedx-badge" aria-hidden="true">
              <span>TED</span>
              <span className="tedx-badge__x">x</span>
            </div>
            <h3 className="bento-card__title">{about.whatIsTedx.title}</h3>
            <p className="bento-body">{about.whatIsTedx.body}</p>
          </article>

          <article className="bento-card bento-card--highlights reveal">
            <span className="bento-label">2026 Edition Highlights</span>
            <h3 className="bento-card__title">What filled the auditorium</h3>
            <ul className="highlights-list">
              {highlights.map((item) => (
                <li key={item}>
                  <IconFlame size={16} />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </article>
        </div>
      </div>
    </section>
  );
}
