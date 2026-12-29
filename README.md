# WordPress Christmas Tractor Snippet

Seasonal front-end overlay for WordPress sites that animates a Christmas tractor across the bottom of the viewport using an inline SVG (`<clipPath>`, `<animateTransform>`, and radial glow lights) plus optional golden sparkles.

## Features
- Automatic annual window: **December 1 to January 6** (`Europe/Lisbon` via `Intl.DateTimeFormat`).
- Respects `prefers-reduced-motion` and pauses/cleans up on tab visibility changes.
- Guards against duplicate initialization (`window.__oliv8ChristmasInitialized`).
- Responsive sizing for desktop, tablet, and mobile.

## Files
- `src/christmas-tractor.css` — fixed non-blocking overlay, keyframes, breakpoints, and reduced-motion rule.
- `src/christmas-tractor.js` — preloader, season check, SVG builder, wheel/light animations, and sparkle cleanup.

## Usage (WordPress / WPCode)
1. Replace `imageURL` in `src/christmas-tractor.js` with your own PNG asset URL (the client upload URL in the snippet is only a reference).
2. Load `src/christmas-tractor.css` and `src/christmas-tractor.js` site-wide (or wrap them in `<style>` / `<script>` tags inside a snippet manager like WPCode).

## Notes & Gotchas
- The inline SVG uses `viewBox="0 0 1672 860"` with a `941px`-tall source image, which trims vertical edges slightly to keep the tractor grounded at `bottom: 0`.
- Prototyped with AI assistance, then adjusted for wheel coordinates, responsive widths, and tab cleanup.
