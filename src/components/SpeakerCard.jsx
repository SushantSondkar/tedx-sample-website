import { useRef } from 'react';
import { IconArrowRight, IconPlay } from './Icons.jsx';
import { SpeakerArt } from './SpeakerArt.jsx';

export function SpeakerCard({ speaker, onSelect, featured = false }) {
  const cardRef = useRef(null);

  // Subtle 3D tilt on hover for desktop fine pointers only
  function handlePointerMove(e) {
    if (e.pointerType !== 'mouse') return;
    if (!window.matchMedia('(hover: hover) and (pointer: fine)').matches) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const card = cardRef.current;
    if (!card) return;
    const rect = card.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width - 0.5;
    const py = (e.clientY - rect.top) / rect.height - 0.5;
    card.style.setProperty('--ry', `${(px * 7).toFixed(2)}deg`);
    card.style.setProperty('--rx', `${(-py * 7).toFixed(2)}deg`);
  }

  function handlePointerLeave() {
    const card = cardRef.current;
    if (!card) return;
    card.style.setProperty('--ry', '0deg');
    card.style.setProperty('--rx', '0deg');
  }

  const hasVideo = Boolean(speaker.youtubeId);

  return (
    <button
      ref={cardRef}
      type="button"
      className={`speaker-card speaker-card--tilt${featured ? ' speaker-card--featured' : ''}`}
      onClick={(e) => onSelect(speaker, e.currentTarget)}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
    >
      <div className="speaker-card__top">
        <div className="speaker-art-wrap">
          <SpeakerArt name={speaker.name} size={featured ? 82 : 66} />
          {hasVideo && (
            <span className="speaker-play-pin" aria-hidden="true">
              <IconPlay size={11} />
            </span>
          )}
        </div>

        <div className="speaker-badges">
          {featured && <span className="speaker-featured-pill">Opening Keynote</span>}
          <span className="speaker-cat-pill">{speaker.category}</span>
        </div>
      </div>

      <div>
        <h3 className="speaker-card__name">{speaker.name}</h3>
        <p className="speaker-card__role">{speaker.role}</p>
      </div>

      <p className="speaker-card__bio">{speaker.shortBio}</p>

      <div className="speaker-card__footer">
        {hasVideo ? (
          <span className="speaker-status speaker-status--ready">
            <IconPlay size={12} />
            Watch talk
          </span>
        ) : (
          <span className="speaker-status speaker-status--pending">
            Talk not published yet
          </span>
        )}
        <span className="speaker-card__cta">
          Full bio
          <IconArrowRight size={15} />
        </span>
      </div>
    </button>
  );
}
