# Changelog

All notable changes to the TCN website. Dates are ISO-8601. The palette, the "no shadows,
no gradients" rule and the two-line copy cap are fixed constraints across every release.

## 2026-11-27 — 2026 modernisation

Brought the site up to current web-platform standards and closed the gaps identified in
the gap analysis, without changing the approved brand design.

### Added

- `signal.css` — a cascade layer (`@layer signal`) on top of the untouched base design
  (`@layer legacy`). Adds scroll-driven reveals, cross-document view transitions,
  container queries, colour-contrast repairs, print styles, and reduced-motion /
  forced-colors / high-contrast support.
- Generative **plate** system (SVG `<symbol>`/`<use>` with a gold halftone pattern and
  crop marks) replacing every grey placeholder box: 16 member portraits, 8 partner
  slots, 6 spotlight plates and the home hero figure. Each is captioned with its
  intended subject and "Awaiting photo", so nothing is fabricated.
- Full head block on every page: `canonical`, Open Graph, Twitter card, `og:locale`,
  `theme-color`, `color-scheme`, favicon set, `site.webmanifest` and inline JSON-LD
  (`Organization`, `WebSite`, `WebPage`, `BreadcrumbList`).
- `assets/` — `favicon.svg`, `favicon.ico`, `icon-192.png`, `icon-512.png`,
  `apple-touch-icon.png` and a 1200×630 `og-image.png`.
- `404.html` — branded, `noindex`, root-absolute paths so it works from any bad URL.
- `robots.txt`, `sitemap.xml` (5 URLs), `site.webmanifest`, `.nojekyll`.
- `:has()`-based media handling (`.imgslot:has(> img)`), `@property` for the plate draw,
  and a scroll-progress bar under the menu.

### Changed

- `styles.css` — wrapped verbatim in `@layer legacy`; no rule was rewritten. The layer
  boundary lets the new layer override on purpose while keeping the original design
  intact and reversible.
- `app.js` — rewritten: menu closes on Escape / outside click and returns focus, tabs
  use roving focus, the position filter announces "Showing N of M positions" via a live
  region, smooth scroll only when motion is allowed, footer year auto-fills.
- Contrast: gold `#C59636` (2.70:1 on white) fails WCAG AA for small text, so a derived
  `--gold-ink: #8A6520` (5.30:1) is used for eyebrows, tags and captions. Faint
  ink and dark-surface text were lifted to meet AA.
- Footer column labels `h4` → `h3`; one stray `<aside>` → `<div>` for valid semantics.

### Fixed

- An "All XI" filter chip rendered navy-on-navy (invisible text) because the `signal`
  layer outranked the more specific `legacy` selector. Restated the pressed/hover/
  selected states inside `signal.css`.
- Corrected plate `viewBox` values that were two-number (invalid) and made the patterns
  render as blank grey tiles.

### Pending

- Contact form: no provider or inbox has been supplied, so none was built rather than
  ship a dead form. See README "Still pending".

## 2026-11-27 — Baseline

- Four-page frosted-glass site (`index`, `synapse`, `elite`, `about`) plus the preserved
  9-page governance document at `governance/`.
- Timestamped pre-change snapshot at `.backups/2026-11-27_22-23-14/` (git `4207e00`).