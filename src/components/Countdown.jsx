import { useEffect, useState } from 'react';
import { eventConfig } from '../data/event.js';
import { IconPlay } from './Icons.jsx';

function computeTimeLeft(targetIso) {
  const diff = new Date(targetIso).getTime() - Date.now();
  if (Number.isNaN(diff) || diff <= 0) {
    return { completed: true, days: 0, hours: 0, minutes: 0, seconds: 0 };
  }
  return {
    completed: false,
    days: Math.floor(diff / (1000 * 60 * 60 * 24)),
    hours: Math.floor((diff / (1000 * 60 * 60)) % 24),
    minutes: Math.floor((diff / (1000 * 60)) % 60),
    seconds: Math.floor((diff / 1000) % 60),
  };
}

function pad(n) {
  return String(n).padStart(2, '0');
}

export function Countdown() {
  const { edition } = eventConfig;
  const [timeLeft, setTimeLeft] = useState(() => computeTimeLeft(edition.targetDateIso));

  useEffect(() => {
    if (timeLeft.completed) return;
    const timer = window.setInterval(() => {
      setTimeLeft(computeTimeLeft(edition.targetDateIso));
    }, 1000);
    return () => window.clearInterval(timer);
  }, [edition.targetDateIso, timeLeft.completed]);

  return (
    <section className="section section--glow-right" aria-labelledby="countdown-heading">
      <div className="container">
        <div className="countdown-panel reveal">
          {timeLeft.completed ? (
            <div className="countdown-completed">
              <span className="status-pill">Event Completed · {edition.dateLabel}</span>
              <h2 id="countdown-heading" className="section-title">
                The curtain has closed on <em>{edition.themeTitle}</em>
              </h2>
              <p className="section-lead">
                Thank you to our speakers, performers, partners, and audience at KKWIEER Nashik
                for keeping the flame alive. Relive the recorded talks anytime below.
              </p>
              <a href="#talks" className="btn btn--primary">
                <IconPlay size={14} />
                Watch the talks
              </a>
              <div className="next-edition-box">
                <strong>{edition.nextEditionLabel}</strong>
                <p>{edition.nextEditionNote}</p>
              </div>
            </div>
          ) : (
            <>
              <span className="status-pill">Countdown to Stage Doors</span>
              <h2 id="countdown-heading" className="section-title">
                {edition.dateLabel} · <em>{edition.timeLabel}</em>
              </h2>
              <div className="countdown-grid" role="timer" aria-live="off">
                <div className="countdown-unit">
                  <span className="countdown-num">{pad(timeLeft.days)}</span>
                  <span className="countdown-label">Days</span>
                </div>
                <div className="countdown-unit">
                  <span className="countdown-num">{pad(timeLeft.hours)}</span>
                  <span className="countdown-label">Hours</span>
                </div>
                <div className="countdown-unit">
                  <span className="countdown-num">{pad(timeLeft.minutes)}</span>
                  <span className="countdown-label">Minutes</span>
                </div>
                <div className="countdown-unit">
                  <span className="countdown-num">{pad(timeLeft.seconds)}</span>
                  <span className="countdown-label">Seconds</span>
                </div>
              </div>
              <p className="hero-note">
                Doors open at {edition.timeLabel} at {eventConfig.venue.short}.
              </p>
            </>
          )}
        </div>
      </div>
    </section>
  );
}
