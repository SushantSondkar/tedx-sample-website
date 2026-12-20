import { useMemo, useState } from 'react';
import { eventConfig } from '../data/event.js';
import { SpeakerCard } from './SpeakerCard.jsx';

const CATEGORIES = [
  'All',
  'Armed Forces',
  'Entrepreneurship',
  'Civil Services',
  'Sports',
  'Arts',
  'History',
];

export function SpeakersSection({ onSelectSpeaker }) {
  const [activeCategory, setActiveCategory] = useState('All');

  const filteredSpeakers = useMemo(() => {
    if (activeCategory === 'All') return eventConfig.speakers;
    return eventConfig.speakers.filter((s) => s.category === activeCategory);
  }, [activeCategory]);

  return (
    <section
      id="speakers"
      className="section section--glow-left"
      aria-labelledby="speakers-heading"
    >
      <div className="container">
        <div className="section-header section-header--numbered reveal">
          <span className="section-number" aria-hidden="true">02</span>
          <span className="section-eyebrow">2026 Speaker Lineup</span>
          <h2 id="speakers-heading" className="section-title">
            {eventConfig.speakers.length} voices carrying the <em>flame</em>
          </h2>
          <p className="section-lead">
            Filter by discipline or select any speaker to read their full bio and watch their talk
            when published.
          </p>
        </div>

        <div
          className="speaker-filters"
          role="group"
          aria-label="Filter speakers by category"
        >
          {CATEGORIES.map((cat) => {
            const count =
              cat === 'All'
                ? eventConfig.speakers.length
                : eventConfig.speakers.filter((s) => s.category === cat).length;
            const isActive = activeCategory === cat;
            return (
              <button
                key={cat}
                type="button"
                className={`filter-chip${isActive ? ' is-active' : ''}`}
                aria-pressed={isActive}
                onClick={() => setActiveCategory(cat)}
              >
                <span>{cat}</span>
                <span className="filter-chip__count" aria-hidden="true">
                  {count}
                </span>
              </button>
            );
          })}
        </div>

        <div className="sr-only" aria-live="polite" aria-atomic="true">
          Showing {filteredSpeakers.length} speaker{filteredSpeakers.length === 1 ? '' : 's'}
          {activeCategory === 'All' ? '' : ` in ${activeCategory}`}
        </div>

        <div key={activeCategory} className="speakers-grid speakers-grid--animated">
          {filteredSpeakers.map((speaker) => (
            <SpeakerCard
              key={speaker.id}
              speaker={speaker}
              featured={Boolean(speaker.featured) && activeCategory === 'All'}
              onSelect={onSelectSpeaker}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
