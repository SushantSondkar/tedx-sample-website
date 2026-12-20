import { eventConfig } from '../data/event.js';

function EditionMotif({ motif }) {
  if (motif === 'wings') {
    return (
      <svg className="edition-card__motif" viewBox="0 0 120 120" fill="none" stroke="currentColor" strokeWidth="2.5" aria-hidden="true">
        <path d="M18 92 C42 40 72 22 106 16 C82 48 64 76 18 92 Z" />
        <path d="M36 96 C58 58 80 44 106 42" />
      </svg>
    );
  }
  if (motif === 'lens') {
    return (
      <svg className="edition-card__motif" viewBox="0 0 120 120" fill="none" stroke="currentColor" strokeWidth="2.5" aria-hidden="true">
        <circle cx="66" cy="54" r="36" />
        <circle cx="66" cy="54" r="18" />
        <circle cx="66" cy="54" r="5" fill="currentColor" />
      </svg>
    );
  }
  if (motif === 'sunrise') {
    return (
      <svg className="edition-card__motif" viewBox="0 0 120 120" fill="none" stroke="currentColor" strokeWidth="2.5" aria-hidden="true">
        <path d="M22 76 A40 40 0 0 1 102 76" />
        <line x1="12" y1="76" x2="112" y2="76" />
        <line x1="62" y1="18" x2="62" y2="30" />
        <line x1="28" y1="36" x2="36" y2="44" />
        <line x1="96" y1="36" x2="88" y2="44" />
      </svg>
    );
  }
  return (
    <svg className="edition-card__motif" viewBox="0 0 120 120" fill="currentColor" aria-hidden="true">
      <path d="M62 12 C76 38 96 54 96 80 C96 100 80 112 62 112 C44 112 28 100 28 80 C28 58 42 46 50 32 C52 44 56 48 60 50 C56 36 58 24 62 12 Z" />
    </svg>
  );
}

export function PastEditions() {
  return (
    <section id="past-events" className="section section--paper" aria-labelledby="past-heading">
      <div className="container">
        <div className="section-header section-header--numbered reveal">
          <span className="section-number" aria-hidden="true">05</span>
          <span className="section-eyebrow">The Archive</span>
          <h2 id="past-heading" className="section-title">
            Four chapters of <em>ideas in motion</em>
          </h2>
          <p className="section-lead">
            Each edition reflects a stage of growth—from taking flight to forging resolve.
          </p>
        </div>

        <div className="editions-grid">
          {eventConfig.pastEditions.map((ed) => (
            <article
              key={ed.year}
              className={`edition-card reveal${ed.current ? ' edition-card--current' : ''}`}
            >
              <EditionMotif motif={ed.motif} />
              <div>
                <span className="edition-year">
                  {ed.year}
                  {ed.current ? ' · Current' : ''}
                </span>
                <p className="edition-deva" lang="hi">
                  {ed.devanagari}
                </p>
              </div>
              <div>
                <h3 className="edition-title">{ed.theme}</h3>
                <p className="edition-subtitle">{ed.subtitle}</p>
              </div>
              <p className="edition-summary">{ed.summary}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
