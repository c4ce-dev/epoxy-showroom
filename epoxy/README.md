# Generic Epoxy Flooring — Standalone Website

Extracted from `c4ce-dev/tempo-studio`, `app/epoxy/page.tsx` on main, commit ff039eab5f5f98f6946944953884b7f7d0f0cb6c.
This is the generic [Your Company] demo, not the Holy City Epoxy Floors route.

## Open it

Double-click `index.html` in any modern browser. No installation, npm, build step, server, database, or internet connection is required. You can also upload this folder directly to any static website host.

## Files

- `index.html` — complete initial landing-page HTML.
- `styles.css` — locally compiled CSS, including responsive utility styles.
- `app.js` — plain JavaScript interactions and a small native DOM renderer; no React, Next.js, Framer Motion, Tailwind runtime, or external JavaScript dependencies.
- `assets/img/epoxy-demo/` — all 23 original generic-demo images.
- `LICENSES.txt` — attribution for inline Lucide icons.

## Included

Original landing-page layout, 20-finish visualizer (8 recovered close-up swatches plus 12 room designs), estimate wizard with add-ons, two draggable before/after comparisons, sample reviews, project gallery, and demo admin/client portals. Framework motion effects have been simplified to CSS/native DOM behavior.

Demo logins: `admin` / `123` and `client` / `123`.

## Demo behavior

Quote submission creates an in-memory preview only. Portal records, notifications, SMS actions, and login are demonstrations, not connected services or secure authentication. Data resets when you reload. The JSON export downloads current demo CRM data. Reviews are bundled samples; no Google API request is made. Warranty/contract controls inherited from the source have no real documents attached.

Replace the company, owner, city, phone, email, Google profile, service-area, warranty, pricing, and marketing placeholders before using this for a real business. Phone/email links currently contain placeholders. Backend form delivery, live reviews, real SMS, authentication, and persistent records require separate integration.

## Editing

Landing-page markup is in index.html; the interactive view markup and state are in app.js. When changing copy/layout, update matching content in both files, since JavaScript refreshes the initial markup on load. Search app.js for `function EpoxyDemoPage` for the page implementation and `colorOptions` for design names/images. Styling is fully local in styles.css.

The original repository has not been modified.

## Recovered original swatches

The 8 original close-up panel choices were recovered from commit 8cee49890bbabda816ddea97a646b83000fe001e. They appear first in the picker, with their original names and matching close-up previews. The 12 newer room designs remain available. No material swatch has been arbitrarily assigned to a differently named room design.
