import { useEffect, useRef, useState } from 'react';
import { IconClose, IconPlay } from './Icons.jsx';
import { SpeakerArt } from './SpeakerArt.jsx';

export function SpeakerModal({ speaker, onClose, returnFocusRef }) {
  const dialogRef = useRef(null);
  const [loadVideo, setLoadVideo] = useState(false);

  // Sync React selection with native <dialog> showModal() / close()
  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (speaker) {
      setLoadVideo(false);
      if (!dialog.open) dialog.showModal();
    } else if (dialog.open) {
      dialog.close();
    }
  }, [speaker]);

  // Fallback light-dismiss for browsers lacking <dialog closedby="any">
  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    function isOutside(e) {
      const rect = dialog.getBoundingClientRect();
      return (
        e.clientX < rect.left ||
        e.clientX > rect.right ||
        e.clientY < rect.top ||
        e.clientY > rect.bottom
      );
    }

    let pressedOutside = false;
    function onPointerDown(e) {
      pressedOutside = isOutside(e);
    }
    function onPointerUp(e) {
      if (pressedOutside && isOutside(e)) dialog.close();
    }

    if (!('closedBy' in HTMLDialogElement.prototype)) {
      dialog.addEventListener('pointerdown', onPointerDown);
      dialog.addEventListener('pointerup', onPointerUp);
    }

    return () => {
      dialog.removeEventListener('pointerdown', onPointerDown);
      dialog.removeEventListener('pointerup', onPointerUp);
    };
  }, []);

  function handleClose() {
    setLoadVideo(false);
    onClose();
    // Explicitly restore focus to the card button that opened the modal
    requestAnimationFrame(() => {
      returnFocusRef?.current?.focus?.();
    });
  }

  return (
    <dialog
      ref={dialogRef}
      className="speaker-dialog"
      aria-labelledby="speaker-modal-title"
      closedby="any"
      onClose={handleClose}
    >
      {speaker && (
        <div className="dialog-inner">
          <div className="dialog-header">
            <div className="dialog-speaker-meta">
              <SpeakerArt name={speaker.name} size={76} />
              <div>
                <span className="speaker-cat-pill" style={{ marginBlockEnd: '0.35rem', display: 'inline-flex' }}>
                  {speaker.category}
                </span>
                <h1 id="speaker-modal-title" className="dialog-title">
                  {speaker.name}
                </h1>
                <p className="dialog-role">{speaker.role}</p>
              </div>
            </div>
            <button
              type="button"
              className="icon-btn"
              onClick={() => dialogRef.current?.close()}
              aria-label="Close speaker details"
              autoFocus
            >
              <IconClose />
            </button>
          </div>

          <p className="dialog-bio">{speaker.fullBio}</p>

          {speaker.youtubeId ? (
            <div className="video-embed-box">
              {loadVideo ? (
                <iframe
                  src={`https://www.youtube-nocookie.com/embed/${speaker.youtubeId}?autoplay=1&rel=0`}
                  title={`${speaker.name} — TEDxKKWIEER 2026 talk`}
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                  loading="lazy"
                />
              ) : (
                <button
                  type="button"
                  className="video-poster-btn"
                  onClick={() => setLoadVideo(true)}
                  aria-label={`Watch the talk by ${speaker.name}`}
                >
                  <img
                    src={`https://img.youtube.com/vi/${speaker.youtubeId}/hqdefault.jpg`}
                    alt={`${speaker.name} talk thumbnail`}
                    width="480"
                    height="360"
                    loading="lazy"
                  />
                  <span className="video-play-overlay" aria-hidden="true">
                    <span className="video-play-circle">
                      <IconPlay size={24} />
                    </span>
                  </span>
                </button>
              )}
            </div>
          ) : (
            <div className="video-unavailable">
              <strong>Talk not published yet.</strong> Check back later once the recording for{' '}
              {speaker.name} is released.
            </div>
          )}

          <div style={{ display: 'flex', justifyContent: 'flex-end' }}>
            <form method="dialog">
              <button type="submit" className="btn btn--secondary btn--sm">
                Close
              </button>
            </form>
          </div>
        </div>
      )}
    </dialog>
  );
}
