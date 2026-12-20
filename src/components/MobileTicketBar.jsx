import { eventConfig } from '../data/event.js';

export function MobileTicketBar() {
  return (
    <div className="mobile-ticket-bar" role="region" aria-label="Stay updated for the next edition">
      <div className="mobile-ticket-bar__info">
        <span className="mobile-ticket-bar__title">
          {eventConfig.edition.themeTitle} · {eventConfig.edition.year}
        </span>
        <span className="mobile-ticket-bar__sub">
          {eventConfig.edition.shortDate} · {eventConfig.venue.short}
        </span>
      </div>
      <a href="#connect" className="btn btn--primary btn--sm">
        Stay Updated
      </a>
    </div>
  );
}
