import { useId, useState } from 'react';
import { eventConfig } from '../data/event.js';
import { IconCheck, IconExternal, SocialIcon } from './Icons.jsx';

export function Footer() {
  const emailId = useId();
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);
  const [error, setError] = useState('');

  const { contact, venue, footer, brand, edition } = eventConfig;
  const contactEmail = contact.email?.trim() || '';
  const contactPhones = (contact.phones || []).map((p) => p.trim()).filter(Boolean);
  const visibleSocials = (contact.socials || []).filter((s) => Boolean(s.href && s.href.trim()));
  const mapUrl = venue.mapUrl?.trim() || '';

  function handleSubscribe(e) {
    e.preventDefault();
    if (!email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setError('Please enter a valid email address.');
      return;
    }
    setError('');
    setSubscribed(true);
    setEmail('');
  }

  return (
    <footer id="contact" className="site-footer">
      <div className="container">
        <div className="footer-grid">
          <div className="footer-col">
            <a href="#home" className="brand-mark">
              <span className="brand-mark__tedx">{brand.prefix}</span>
              <span className="brand-mark__suffix">{brand.suffix}</span>
            </a>
            <p className="footer-text">
              {edition.themeTitle} ({edition.themeDevanagari}) — {edition.themeSubtitle}.{' '}
              {edition.dateLabel} · {edition.timeLabel}.
            </p>
            {visibleSocials.length > 0 && (
              <div className="social-row">
                {visibleSocials.map((soc) => (
                  <a
                    key={soc.id}
                    href={soc.href}
                    className="social-link"
                    aria-label={soc.label}
                    title={soc.label}
                    {...(soc.external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
                  >
                    <SocialIcon id={soc.id} />
                  </a>
                ))}
              </div>
            )}
          </div>

          <div className="footer-col">
            <h2 className="footer-heading">Quick Links</h2>
            <ul className="footer-links">
              {footer.quickLinks.map((link) => (
                <li key={link.href}>
                  <a href={link.href}>{link.label}</a>
                </li>
              ))}
            </ul>
          </div>

          <div className="footer-col">
            <h2 className="footer-heading">Venue &amp; Contact</h2>
            <address className="footer-text" style={{ fontStyle: 'normal' }}>
              <strong>{venue.name}</strong>
              <br />
              {venue.addressLines.map((line) => (
                <span key={line}>
                  {line}
                  <br />
                </span>
              ))}
            </address>
            {mapUrl && (
              <a
                href={mapUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="footer-map-link"
              >
                {venue.mapLabel} <IconExternal size={13} />
              </a>
            )}
            {contactEmail && (
              <p className="footer-text">
                <strong>Email:</strong>{' '}
                <a href={`mailto:${contactEmail}`}>{contactEmail}</a>
              </p>
            )}
            {contactPhones.length > 0 && (
              <p className="footer-text">
                {contactPhones.map((phone) => (
                  <span key={phone} style={{ display: 'block' }}>
                    {phone}
                  </span>
                ))}
              </p>
            )}
            {!contactEmail && contactPhones.length === 0 && (
              <p className="footer-text">
                Reach the organizing team via the{' '}
                <a
                  href="#connect"
                  style={{
                    color: 'var(--ted-red-bright)',
                    textDecoration: 'underline',
                    textUnderlineOffset: '3px',
                  }}
                >
                  inquiry &amp; nomination form
                </a>
                .
              </p>
            )}
          </div>

          <div className="footer-col">
            <h2 className="footer-heading">Stay Updated</h2>
            <p className="footer-text">
              Get notified when newly edited talks are released and the next edition opens.
            </p>
            {subscribed ? (
              <p
                role="status"
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '0.45rem',
                  color: 'var(--ted-red-bright)',
                  fontSize: '0.9rem',
                  fontWeight: 600,
                }}
              >
                <IconCheck size={16} />
                Thanks for subscribing!
              </p>
            ) : (
              <form className="newsletter-form" onSubmit={handleSubscribe} noValidate>
                <label htmlFor={emailId} className="sr-only">
                  Email address for updates
                </label>
                <input
                  id={emailId}
                  type="email"
                  autoComplete="email"
                  placeholder="Email address"
                  value={email}
                  onChange={(e) => {
                    setEmail(e.target.value);
                    if (error) setError('');
                  }}
                />
                <button type="submit" className="btn btn--primary btn--sm">
                  Subscribe
                </button>
              </form>
            )}
            {error && (
              <p className="field-error" role="alert">
                {error}
              </p>
            )}
          </div>
        </div>

        <div className="footer-bottom">
          <p>{footer.licenseLine}</p>
          <p>
            &copy; {edition.year} {brand.prefix}
            {brand.suffix}. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
