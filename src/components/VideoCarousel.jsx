import { useEffect, useRef, useState } from 'react';
import { eventConfig } from '../data/event.js';
import { IconArrowLeft, IconArrowRight, IconExternal, IconPlay } from './Icons.jsx';

export function VideoCarousel() {
  const talks = eventConfig.speakers.filter((s) => Boolean(s.youtubeId));
  const trackRef = useRef(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const [loadedIds, setLoadedIds] = useState({});
  const [announcement, setAnnouncement] = useState('');

  useEffect(() => {
    const track = trackRef.current;
    if (!track) return;

    let rafId = 0;
    function onScroll() {
      cancelAnimationFrame(rafId);
      rafId = requestAnimationFrame(() => {
        const children = Array.from(track.children);
        let bestIdx = 0;
        let bestDist = Infinity;
        children.forEach((child, idx) => {
          const dist = Math.abs(child.offsetLeft - track.offsetLeft - track.scrollLeft);
          if (dist < bestDist) {
            bestDist = dist;
            bestIdx = idx;
          }
        });
        setActiveIndex(bestIdx);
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
    const clamped = Math.max(0, Math.min(talks.length - 1, index));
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
    setAnnouncement(`Talk ${clamped + 1} of ${talks.length}: ${talks[clamped].name}`);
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
    <section id="talks" className="section section--glow-right" aria-labelledby="talks-heading">
      <div className="container">
        <div className="carousel-header-row">
          <div className="section-header section-header--numbered" style={{ marginBlockEnd: 0 }}>
            <span className="section-number" aria-hidden="true">04</span>
            <span className="section-eyebrow">Recorded Talks</span>
            <h2 id="talks-heading" className="section-title">
              Watch the <em>2026 talks</em>
            </h2>
            <p className="section-lead">
              Thumbnails load immediately; YouTube embeds load only when you press play.
            </p>
          </div>

          <div className="carousel-controls">
            <a
              href={eventConfig.links.playlistUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn--secondary btn--sm"
            >
              Full Playlist
              <IconExternal size={13} />
            </a>
            <button
              type="button"
              className="carousel-arrow"
              onClick={() => goToSlide(activeIndex - 1)}
              disabled={activeIndex === 0}
              aria-label="Previous talk video"
            >
              <IconArrowLeft />
            </button>
            <button
              type="button"
              className="carousel-arrow"
              onClick={() => goToSlide(activeIndex + 1)}
              disabled={activeIndex === talks.length - 1}
              aria-label="Next talk video"
            >
              <IconArrowRight />
            </button>
          </div>
        </div>

        <div
          ref={trackRef}
          className="video-track"
          role="region"
          aria-roledescription="carousel"
          aria-label="2026 TEDx talk videos"
          tabIndex={0}
          onKeyDown={handleKeyDown}
        >
          {talks.map((talk, idx) => {
            const isLoaded = Boolean(loadedIds[talk.youtubeId]);
            return (
              <article
                key={talk.id}
                className="video-slide"
                role="group"
                aria-roledescription="slide"
                aria-label={`${idx + 1} of ${talks.length}`}
              >
                <div className="video-embed-box" style={{ borderRadius: 0, border: 0 }}>
                  {isLoaded ? (
                    <iframe
                      src={`https://www.youtube-nocookie.com/embed/${talk.youtubeId}?autoplay=1&rel=0`}
                      title={`${talk.name} — TEDxKKWIEER 2026`}
                      allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                      allowFullScreen
                      loading="lazy"
                    />
                  ) : (
                    <button
                      type="button"
                      className="video-poster-btn"
                      onClick={() =>
                        setLoadedIds((prev) => ({ ...prev, [talk.youtubeId]: true }))
                      }
                      aria-label={`Play talk by ${talk.name}`}
                    >
                      <img
                        src={`https://img.youtube.com/vi/${talk.youtubeId}/hqdefault.jpg`}
                        alt={`Thumbnail for ${talk.name}'s TEDxKKWIEER talk`}
                        width="480"
                        height="360"
                        loading="lazy"
                      />
                      <span className="video-play-overlay" aria-hidden="true">
                        <span className="video-play-circle">
                          <IconPlay size={22} />
                        </span>
                      </span>
                    </button>
                  )}
                </div>

                <div className="video-slide__meta">
                  <h3 className="video-slide__speaker">{talk.name}</h3>
                  <p className="video-slide__role">{talk.role}</p>
                </div>
              </article>
            );
          })}
        </div>

        <div className="carousel-dots" aria-label="Talk video pagination">
          {talks.map((talk, idx) => (
            <button
              key={talk.id}
              type="button"
              className="carousel-dot"
              aria-current={idx === activeIndex ? 'true' : undefined}
              aria-label={`Go to talk by ${talk.name} (${idx + 1} of ${talks.length})`}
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
