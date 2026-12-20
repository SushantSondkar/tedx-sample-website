import { eventConfig } from '../data/event.js';

/**
 * Thin editorial marquee strip between Speakers and Timeline.
 * Pauses on hover/focus and stays static under prefers-reduced-motion.
 */
export function SpeakerMarquee() {
  const tokens = [];
  eventConfig.speakers.forEach((s) => {
    tokens.push({ text: s.name, accent: false });
    tokens.push({ text: `${eventConfig.edition.themeTitle} · ${eventConfig.edition.themeDevanagari}`, accent: true });
  });

  return (
    <div className="marquee-strip" aria-label="Featured speakers marquee">
      <div className="marquee-track">
        {[0, 1].map((dup) => (
          <div key={dup} className="marquee-group" aria-hidden={dup === 1 ? 'true' : undefined}>
            {tokens.map((tok, i) => (
              <span
                key={`${dup}-${i}`}
                className={`marquee-item${tok.accent ? ' marquee-item--accent' : ''}`}
              >
                {tok.text}
                <span className="marquee-dot" aria-hidden="true" />
              </span>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}
