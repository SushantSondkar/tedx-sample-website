import { useEffect, useRef, useState } from 'react';
import { Navbar } from './components/Navbar.jsx';
import { ScrollProgress } from './components/ScrollProgress.jsx';
import { Hero } from './components/Hero.jsx';
import { AboutBento } from './components/AboutBento.jsx';
import { Countdown } from './components/Countdown.jsx';
import { SpeakersSection } from './components/SpeakersSection.jsx';
import { SpeakerModal } from './components/SpeakerModal.jsx';
import { Timeline } from './components/Timeline.jsx';
import { VideoCarousel } from './components/VideoCarousel.jsx';
import { PastEditions } from './components/PastEditions.jsx';
import { Team } from './components/Team.jsx';
import { SpeakerMarquee } from './components/SpeakerMarquee.jsx';
import { Sponsors } from './components/Sponsors.jsx';
import { ConnectForm } from './components/ConnectForm.jsx';
import { Faq } from './components/Faq.jsx';
import { Footer } from './components/Footer.jsx';
import { MobileTicketBar } from './components/MobileTicketBar.jsx';

function LightDivider() {
  return <div className="light-divider" aria-hidden="true" />;
}

function DiagonalDivider({ flip = false, toPaper = false, fromPaper = false }) {
  const cls = [
    'diag-divider',
    flip ? 'diag-divider--flip' : '',
    toPaper ? 'diag-divider--to-paper' : '',
    fromPaper ? 'diag-divider--from-paper' : '',
  ]
    .filter(Boolean)
    .join(' ');
  return <div className={cls} aria-hidden="true" />;
}

export default function App() {
  const [activeSpeaker, setActiveSpeaker] = useState(null);
  const lastSpeakerTriggerRef = useRef(null);

  // Staggered reveal-on-scroll running ONCE per element across all cards & sections
  useEffect(() => {
    const targets = document.querySelectorAll('.reveal');
    if (!targets.length) return;

    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      targets.forEach((el) => el.classList.add('is-revealed'));
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          entry.target.classList.add('is-revealed');
          observer.unobserve(entry.target);
        });
      },
      { threshold: 0.12, rootMargin: '0px 0px -40px 0px' }
    );

    targets.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  function handleSelectSpeaker(speaker, triggerEl) {
    lastSpeakerTriggerRef.current = triggerEl || null;
    setActiveSpeaker(speaker);
  }

  return (
    <>
      <a href="#main-content" className="skip-link">
        Skip to main content
      </a>

      <ScrollProgress />
      <Navbar />

      <main id="main-content" tabIndex={-1}>
        <Hero />
        <LightDivider />

        <AboutBento />
        <LightDivider />

        <Countdown />
        <LightDivider />

        <SpeakersSection onSelectSpeaker={handleSelectSpeaker} />

        <SpeakerMarquee />

        <Timeline />
        <LightDivider />

        <VideoCarousel />
        <DiagonalDivider toPaper />

        <PastEditions />
        <DiagonalDivider fromPaper flip />

        <Team />
        <LightDivider />

        <Sponsors />
        <DiagonalDivider />

        <ConnectForm />
        <LightDivider />

        <Faq />
      </main>

      <Footer />
      <MobileTicketBar />

      <SpeakerModal
        speaker={activeSpeaker}
        onClose={() => setActiveSpeaker(null)}
        returnFocusRef={lastSpeakerTriggerRef}
      />
    </>
  );
}
