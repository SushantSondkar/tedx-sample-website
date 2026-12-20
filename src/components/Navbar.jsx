import { useEffect, useRef, useState } from 'react';
import { eventConfig } from '../data/event.js';
import { IconChevronDown, IconClose, IconMenu, IconMoon, IconSun } from './Icons.jsx';

const ABOUT_LINKS = [
  { label: 'About TEDx', sub: 'The independent program', href: '#about-tedx' },
  { label: 'About the Event', sub: 'Highlights & venue', href: '#about' },
  { label: 'Theme: Sankalp', sub: 'The Flame of Resolution', href: '#theme' },
];

const PRIMARY_LINKS = [
  { label: 'Speakers', href: '#speakers', section: 'speakers' },
  { label: 'Timeline', href: '#timeline', section: 'timeline' },
  { label: 'Past Events', href: '#past-events', section: 'past-events' },
  { label: 'Committee', href: '#committee', section: 'committee' },
  { label: 'Contact', href: '#contact', section: 'contact' },
];

const OBSERVED_SECTIONS = [
  'home',
  'about',
  'speakers',
  'timeline',
  'past-events',
  'committee',
  'contact',
];

function applyScheme(next) {
  const meta = document.querySelector('meta[name="color-scheme"]');
  if (meta) meta.setAttribute('content', next);
  try {
    localStorage.setItem('tedx-color-scheme', next);
  } catch {
    // Ignore storage denial
  }
}

export function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [aboutOpen, setAboutOpen] = useState(false);
  const [mobileAboutOpen, setMobileAboutOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('home');
  const dropdownRef = useRef(null);
  const hoverPreviewRef = useRef(false);

  // Scroll-position spy reliably highlights tall sections (including #about)
  useEffect(() => {
    const els = OBSERVED_SECTIONS.map((id) => document.getElementById(id)).filter(Boolean);
    if (!els.length) return;

    let rafId = 0;
    function updateActive() {
      const scrollMarker = window.scrollY + 180;
      let current = els[0].id;
      for (const el of els) {
        if (el.offsetTop <= scrollMarker) current = el.id;
      }
      setActiveSection(current);
      rafId = 0;
    }

    function onScroll() {
      if (!rafId) rafId = requestAnimationFrame(updateActive);
    }

    updateActive();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });
    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, []);

  // Close desktop dropdown on outside click or Escape key
  useEffect(() => {
    if (!aboutOpen) return;
    function onPointerDown(e) {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target)) {
        setAboutOpen(false);
      }
    }
    function onKeyDown(e) {
      if (e.key === 'Escape') setAboutOpen(false);
    }
    document.addEventListener('pointerdown', onPointerDown);
    document.addEventListener('keydown', onKeyDown);
    return () => {
      document.removeEventListener('pointerdown', onPointerDown);
      document.removeEventListener('keydown', onKeyDown);
    };
  }, [aboutOpen]);

  // Close mobile menu on Escape
  useEffect(() => {
    if (!menuOpen) return;
    function onKeyDown(e) {
      if (e.key === 'Escape') setMenuOpen(false);
    }
    document.addEventListener('keydown', onKeyDown);
    return () => document.removeEventListener('keydown', onKeyDown);
  }, [menuOpen]);

  // Sync color-scheme toggle across tabs
  useEffect(() => {
    function onStorage(e) {
      if (e.key === 'tedx-color-scheme' && e.newValue) {
        const meta = document.querySelector('meta[name="color-scheme"]');
        if (meta) meta.setAttribute('content', e.newValue);
      }
    }
    window.addEventListener('storage', onStorage);
    return () => window.removeEventListener('storage', onStorage);
  }, []);

  function handleToggleTheme() {
    const meta = document.querySelector('meta[name="color-scheme"]');
    const current = meta?.getAttribute('content') || 'dark';
    const isCurrentlyLight =
      current === 'light' ||
      (current === 'light dark' && window.matchMedia('(prefers-color-scheme: light)').matches);
    applyScheme(isCurrentlyLight ? 'dark' : 'light');
  }

  return (
    <header className="site-header">
      <div className="container header-inner">
        <a href="#home" className="brand-mark">
          <span className="brand-mark__tedx">{eventConfig.brand.prefix}</span>
          <span className="brand-mark__suffix">{eventConfig.brand.suffix}</span>
          <span className="brand-mark__year">{eventConfig.edition.year}</span>
          <span className="sr-only"> home</span>
        </a>

        <nav className="header-desktop-nav" aria-label="Primary navigation">
          <ul className="nav-list">
            <li>
              <a
                className={`nav-link${activeSection === 'home' ? ' is-active' : ''}`}
                href="#home"
                aria-current={activeSection === 'home' ? 'true' : undefined}
              >
                Home
              </a>
            </li>
            <li
              className="nav-dropdown"
              ref={dropdownRef}
              onPointerEnter={(e) => {
                if (e.pointerType !== 'touch' && window.matchMedia('(hover: hover)').matches) {
                  if (!aboutOpen) {
                    hoverPreviewRef.current = true;
                    setAboutOpen(true);
                  }
                }
              }}
              onPointerLeave={(e) => {
                if (e.pointerType !== 'touch' && hoverPreviewRef.current) {
                  hoverPreviewRef.current = false;
                  setAboutOpen(false);
                }
              }}
              onBlur={(e) => {
                if (!e.currentTarget.contains(e.relatedTarget)) {
                  hoverPreviewRef.current = false;
                  setAboutOpen(false);
                }
              }}
            >
              <button
                type="button"
                className={`nav-dropdown-trigger${activeSection === 'about' ? ' is-active' : ''}`}
                aria-current={activeSection === 'about' ? 'true' : undefined}
                aria-expanded={aboutOpen}
                aria-controls="desktop-about-menu"
                onClick={() => {
                  // Clicking while hover-previewing (even in the same tick as pointerenter) pins the menu open
                  if (hoverPreviewRef.current) {
                    hoverPreviewRef.current = false;
                    setAboutOpen(true);
                    return;
                  }
                  setAboutOpen((prev) => !prev);
                }}
              >
                About
                <IconChevronDown size={14} className="nav-dropdown-chevron" />
              </button>
              {aboutOpen && (
                <ul id="desktop-about-menu" className="nav-dropdown-menu">
                  {ABOUT_LINKS.map((item) => (
                    <li key={item.href}>
                      <a
                        className="nav-dropdown-item"
                        href={item.href}
                        onClick={() => setAboutOpen(false)}
                      >
                        <span>{item.label}</span>
                        <span className="nav-dropdown-sub">{item.sub}</span>
                      </a>
                    </li>
                  ))}
                </ul>
              )}
            </li>
            {PRIMARY_LINKS.map((link) => (
              <li key={link.href}>
                <a
                  className={`nav-link${activeSection === link.section ? ' is-active' : ''}`}
                  href={link.href}
                  aria-current={activeSection === link.section ? 'true' : undefined}
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="header-actions">
          <button
            type="button"
            className="icon-btn"
            onClick={handleToggleTheme}
            aria-label="Toggle light and dark theme"
            title="Switch theme"
          >
            <span className="theme-icon-moon" aria-hidden="true">
              <IconMoon size={17} />
            </span>
            <span className="theme-icon-sun" aria-hidden="true">
              <IconSun size={17} />
            </span>
          </button>

          <a href="#connect" className="btn btn--primary btn--sm header-cta">
            Stay Updated
          </a>

          <button
            type="button"
            className="icon-btn mobile-menu-toggle"
            aria-expanded={menuOpen}
            aria-controls="mobile-nav-panel"
            aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            onClick={() => setMenuOpen((prev) => !prev)}
          >
            {menuOpen ? <IconClose /> : <IconMenu />}
          </button>
        </div>
      </div>

      {menuOpen && (
        <nav id="mobile-nav-panel" className="mobile-menu-panel" aria-label="Mobile navigation">
          <ul className="mobile-menu-list">
            <li>
              <a className="mobile-menu-link" href="#home" onClick={() => setMenuOpen(false)}>
                Home
              </a>
            </li>
            <li>
              <button
                type="button"
                className="mobile-menu-link"
                style={{ width: '100%', background: 'none', border: 0, cursor: 'pointer' }}
                aria-expanded={mobileAboutOpen}
                aria-controls="mobile-about-submenu"
                onClick={() => setMobileAboutOpen((prev) => !prev)}
              >
                <span>About</span>
                <IconChevronDown
                  size={16}
                  className="nav-dropdown-chevron"
                  style={{ transform: mobileAboutOpen ? 'rotate(180deg)' : 'rotate(0deg)' }}
                />
              </button>
              {mobileAboutOpen && (
                <ul id="mobile-about-submenu" className="mobile-submenu">
                  {ABOUT_LINKS.map((item) => (
                    <li key={item.href}>
                      <a href={item.href} onClick={() => setMenuOpen(false)}>
                        {item.label}
                      </a>
                    </li>
                  ))}
                </ul>
              )}
            </li>
            {PRIMARY_LINKS.map((link) => (
              <li key={link.href}>
                <a className="mobile-menu-link" href={link.href} onClick={() => setMenuOpen(false)}>
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
          <div style={{ marginTop: '1.25rem' }}>
            <a
              href="#connect"
              className="btn btn--primary"
              style={{ width: '100%' }}
              onClick={() => setMenuOpen(false)}
            >
              Stay Updated
            </a>
          </div>
        </nav>
      )}
    </header>
  );
}
