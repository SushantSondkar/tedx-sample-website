# TEDxKKWIEER 2026 — Sankalp: The Flame of Resolution

Frontend-only, single-page React + Vite website for **TEDxKKWIEER 2026** (*Sankalp — संकल्प*), hosted at K. K. Wagh Institute of Engineering Education and Research, Nashik, India.

Built with an original **"stage spotlight"** design direction: deep stage black default (with light-mode toggle), TED red (`#EB0028`) accent, sweeping spotlights with desktop cursor pool, layered `SANKALP` gradient reveal, low-CPU canvas ember particles, distinct section backgrounds with diagonal dividers and a warm editorial paper archive section, marquee strip, scroll-driven theme progression, seeded SVG speaker artwork with animated category filtering and 3D hover tilt, WCAG AA contrast, `44×44px` touch targets, and accessible native `<dialog>` and `<details>` primitives.

## Quick Start

```bash
npm install
npm run dev
```

Open the local URL printed by Vite (typically `http://localhost:5173`).

## Build & Preview

```bash
npm run build
npm run preview
```

Production assets are emitted to `dist/` with a relative `base: './'` so subpath deployments (such as GitHub Pages) work cleanly. A branded `404.html` fallback is copied from `public/404.html` alongside the SVG flame favicon `public/favicon.svg`.

## Fields in `src/data/event.js` Still Needing Real Data

All content lives in one file: [`src/data/event.js`](src/data/event.js). Optional fields stay **hidden in the UI until populated**.

| Field Path | Current Value | What to Fill In |
| --- | --- | --- |
| `edition.number` | `'2026 Edition'` | Official edition label (e.g., `'2nd Edition'` or `'4th Edition'`) |
| `edition.targetDateIso` | `'2026-03-18T09:00:00+05:30'` | Next edition ISO date-time in IST to switch Countdown back to live ticking |
| `edition.confirmedAttendeeCount` | `null` | Verified integer attendee count (e.g., `1000`); leave `null` to hide |
| `edition.nextEditionLabel` / `nextEditionNote` | Coming soon copy | Replace once the next edition is announced |
| `venue.mapUrl` | `''` | Google Maps link for the venue (`Open in Maps` stays hidden while empty) |
| `hero.externalTicketUrl` | `''` | Live ticketing link when registrations reopen |
| `speakers[0].youtubeId` | `null` | YouTube ID for Captain Yogendra Singh Yadav once published |
| `speakers[4].youtubeId` | `null` | YouTube ID for Ashish Bharatvanshi once published |
| `timeline` | Sample 08:30–15:00 slots | Verify exact event-day slot timings before publishing a future edition |
| `contact.email` | `''` | Official organizing team email (row stays hidden while empty) |
| `contact.phones` | `[]` | Array of contact strings, e.g. `['Name: +91 ...']` (hidden while empty) |
| `contact.socials[0].href` | `''` | Official Instagram profile URL (icon hidden while empty) |
| `contact.socials[1].href` | `''` | Official LinkedIn page URL (icon hidden while empty) |
| `sponsorTiers` | Current partner text tiles | Swap in vector logos or updated tiers for future editions |
| `connectForm.interests` | Frontend-only handler | Connect `src/components/ConnectForm.jsx` to Formspree / Apps Script / API |
| Footer newsletter | Frontend-only handler | Connect `src/components/Footer.jsx` to your mailing list service |

## Deploy

### Netlify
1. Push this repo to GitHub/GitLab.
2. In Netlify, choose **Add new site → Import an existing project**.
3. Set Build command to `npm run build` and Publish directory to `dist`.

### Vercel
1. Push this repo to GitHub.
2. Import the repository in Vercel.
3. Framework preset is auto-detected as **Vite** (`npm run build` → `dist`). Click **Deploy**.

### GitHub Pages
1. Run `npm run build`.
2. Deploy the `dist/` folder using `gh-pages` or a GitHub Actions workflow (`actions/upload-pages-artifact` + `actions/deploy-pages`). Because `vite.config.js` sets `base: './'`, assets resolve properly under `https://<user>.github.io/<repo>/`.

## Accessibility & Performance
- Skip-to-content link targeting `<main id="main-content" tabindex="-1">`, clear `:focus-visible` outlines, active-section navbar indicator, scroll-progress bar, `>= 16px` body text, `>= 14px` secondary text, WCAG AA contrast (`>= 4.5:1`) in both dark and light modes, and `44×44px` minimum mobile touch targets.
- `prefers-reduced-motion` disables curtain reveal, spotlight sweeps, ember canvas loop, marquee scroll, tilt, and staggered reveal transitions.
- Native `<dialog>` speaker modal restores focus to the triggering card on close.
- YouTube iframes load **only on click** using `youtube-nocookie.com`.

## License Notice
This independent TEDx event is operated under license from TED.
