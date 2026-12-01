# Changelog

All notable changes to the TCN website. Dates are ISO-8601. The palette, the "no shadows,
no gradients" rule and the two-line copy cap are fixed constraints across every release.

## 2026-12-01 · The charter downloads as one file

The governance document can now leave the browser. A **Download PDF** control sits in the
topbar and again on the cover, and hands over the whole nine-page charter as a single A4
file.

### Added

- **`governance/TCN-Governance-Charter.pdf`.** Generated from the live page, twelve A4
  sheets: the cover fits on one, pages 6, 7 and 9 run to two. Each of the nine document
  pages starts on a fresh sheet, rows never split across a break, and the shell, tabs,
  pager and download buttons are suppressed. Nothing in the file is hand-edited; the
  regeneration command is in `docs/release-process.md`.
- **`governance/index.html`.** Gold **Download PDF** button in the topbar and a wider
  **Download the charter · PDF** control on the cover, both pointing at the same file with
  `download="TCN-Governance-Charter-v1.1.pdf"`.
- **Print stylesheet.** The old three-rule block became a real one: A4 at zero margin,
  background colours kept, cover type and tables sized to fit a single sheet, headings
  and their tables kept together.

## 2026-12-01 · Contact desk and governance v1.1

The contact page became the form, and the charter got a plain-language pass with three
named commitments.

### Changed

- **`contact.html`.** The page is the form now. Nine topic cards replace the select
  (Join, ELITE, Member wall, Partnership, Host an event, Social impact, Press,
  Governance, Something else), with a live character count, a per-topic writing prompt
  and a compact channel row. The "Honest state" box, the intro paragraph and the six-row
  aside are gone; the one-line promise sits beside the button.
- **`app.js` §11.** Topic handling rewritten for the radio group: `aria-invalid` lands on
  the fieldset, errors clear on change, the draft keeps the chosen card, and the composed
  note uses the visible card label (`Topic: Press`).
- **`governance/index.html`.** Version 1.1. Every page rewritten in shorter, plainer
  sentences. Section numbers now run 01–22 without duplicates. New "Three Commitments"
  section (clear communication, commitment, Stoicism) with Marcus Aurelius
  (*Meditations* 5.20 and 10.16, Gregory Hays translation), the refrain of Faiz Ahmad
  Faiz's "Hum Dekhenge" (1979, translation ours) and a named nod to Jaun Elia with no
  unverified quotation. The print-artifact spec boxes became "In plain words" summaries;
  the icon-spec and headshot placeholder columns are gone.

### Fixed

- **Gold on white.** Page indicators, section numbers and table numerals now use
  `--tcn-gold-ink` (`#8A6520`) on light surfaces. Axe reports zero contrast violations
  in both themes and all nine tabs.
- **Mobile tables.** Tighter cell padding below 720px; every table except the four-column
  tier matrix fits without horizontal scroll at 390px.
- **320px grids.** The Wall of Symbiosis and Wall of Partnerships grids used a fixed
  290px/220px track minimum, which pushed 13px past a 320px screen. Both now use
  `minmax(min(Npx, 100%), 1fr)`, and the sweep from 320 to 1920 reports no overflow.

### Search

- **`assets/search-index.json`.** Contact and governance entries rebuilt from the live
  headings, 143 entries.

## 2026-12-01 · Media system: gallery, slots and a drop-in studio

Photographs now have somewhere to land without a backend. Every page gained a shared slot
system, a new gallery page, and a browser tool that converts and registers media.

### Added

- **`gallery.html`.** A reel slider (scroll-snap, arrow keys, dots, off-slide video pauses)
  and twelve frames driven by `assets/media-manifest.json`.
- **`assets/media-manifest.json`.** One registry keyed by slot id (`gallery-01` … `hero-01`,
  `event-01` … `about-02`). `pending` renders the plate, `published` renders the file.
- **`assets/media.css` / `assets/media.js`.** Slot fill, slider, filter chips and studio
  layout. Slots reuse the existing `.imgslot` component instead of a second system.
- **`media-studio.html`.** An internal `noindex` workbench: multi-file drag and drop,
  Canvas resize to a 1600px long edge, WebP at 82, mandatory alt text, manifest merge,
  copy or download. `ENDPOINT` stays empty, so nothing leaves the browser.
- **Placeholders.** Three slots on the home page, three on Events, two on About and the
  home hero plate, all registered before the pictures exist.

### Changed

- **Navigation.** Gallery joined the primary nav and footer on every page except ELITE,
  which keeps its own bar.
- **Search.** `assets/search-index.json` rebuilt from the live headings, 142 entries.
- **Sitemap.** `gallery.html` added, ten URLs.
- **README.** Page table, repository map and asset list updated.

### Removed

- **`assets/screens/`.** Thirteen unreferenced screenshots, 1.6 MB, deleted.

### Not changed, and why

- **No upload server.** A static host cannot accept files. The studio spells out the
  two-file handoff rather than faking a backend; set `ENDPOINT` in `media-studio.js` if
  one is ever added.

## 2026-12-01 · Copy pass: no em dashes, written for the decision

Every em dash is gone from the pages and from the script that writes messages at runtime,
and the copy was edited against Advegen's advertising playbook: one message per block,
specific next steps, no hype, no proof invented to be persuasive.

### Changed

- **Punctuation.** The site now uses ` · ` for label and title separators, commas and
  semicolons for asides, and full stops where a dash was carrying a second sentence:
  `Tier 1 — Explorer` → `Tier 1 · Explorer`, `Contact — The Creative Nexus (TCN)` →
  `Contact · The Creative Nexus (TCN)`, `© The Creative Nexus — Karachi, Pakistan` →
  `© The Creative Nexus · Karachi, Pakistan`. Citation lines drop the leading dash and
  keep the source (`Will Durant, The Story of Philosophy (1926)`). En dashes stay only in
  numeric ranges (`places 1–3`, `Quarters 1–2`, `Sections 3–5`). No hyphen, en dash or
  ellipsis was substituted anywhere.
- **Actions name their destination.** `Explore Value` → `See how Value works`;
  `Enter Elite` → `Request an invitation`; `The three brackets` → `See the three
  brackets`; `Start a conversation` → `Pitch a partnership`; `Meet the people behind TCN`
  → `See the eleven seats`; `Stay connected to be promoted` → `Follow the network`.
- **Unsupported speed and scale claims removed.** `@tcncreativenexus — the fastest route`
  contradicted "no response time is promised" on the same page and now reads as a plain
  channel description. `industry-defying feats` is gone from the ELITE vision. `Zero
  fluff` is gone from the home rail.
- **One message per block.** The home hero now carries one claim and one proof line; the
  ELITE hero one sentence; the Value hero one offer. Split sentences replace the stacked
  clauses the dashes used to hold together.
- **Search index.** `assets/search-index.json` was resynced from the edited headings and
  descriptions (136 entries, curated synonyms kept), so search hits match the new copy.
- **Runtime strings.** The three user-facing messages in `app.js` and the mailto subject
  were rewritten the same way, so the form and share flows cannot print an em dash.

### Not changed, and why

- **Facts, names and caveats.** Every number, date, role title, `TBD`, "not a signed
  partner", consent rule and legal citation is untouched. `Honorable Wall of Symbiosis`
  keeps its published spelling as a name.
- **ELITE brand statements.** The pull quote and the `Empower / Longevity / Intention /
  Tether / Encourage` acronym are brand-kit text, not punctuation; they were left alone.
- **The join page** is still as it was, and the form still has no endpoint.

### Verified

- 12 pages at 390 and 1280: element counts unchanged (index 355, value 502, elite 369,
  events 316, partners 333, members 432, about 602, contact 289, privacy 274, terms 271,
  404 133/144 with the search dialog, charter 932), zero rendered em dashes, zero console
  errors, zero 4xx, zero horizontal overflow.
- axe (`wcag2a`, `wcag2aa`, `wcag21a`, `wcag21aa`, `wcag22aa`): 0 violations on all
  twelve pages at both widths; the charter's nine tabs still switch and deep-link.
- Page copy is insertion-balanced: 346 changed lines in, 346 out. With the script and
  stylesheet comment edits the commit reads 435 in, 383 out. No class, id, href,
  `data-*` name, role or script logic was altered.

## 2026-12-01 — Quality of life, and Synapse becomes Value

No new claims about the organisation. Every change is either a faster route to something
already published or a rename applied consistently.

### Changed

- **Synapse → Value** — the second page is now `value.html`. Nav and footer labels,
  `<title>`, description, Open Graph and Twitter tags, the JSON-LD `WebPage` node, the
  breadcrumb, the `sr-only` `<h1>` and the "02 / Value" kicker all say **Value**; the
  hero line reads "Value is activated at Creative Nexus." Internal links across the site
  (`index.html`, `members.html`, the charter, README) point at the new file.
  `synapse.html` is kept as a **redirect stub** with a canonical to `value.html`, a
  `<meta http-equiv="refresh">`, a `location.replace()` that preserves the hash, and
  `noindex`, so old bookmarks and any indexed link still land on the page.
  `sitemap.xml` carries `value.html`.
- **Site search** — a client-side index (`assets/search-index.json`, 136 entries) and a
  `<dialog>` built by `app.js`. Open with the magnifier in the top bar or `/` or
  Ctrl/⌘ K; arrow keys move, Enter goes to the page, Escape clears then closes. Charter
  sections are searchable by heading and land on `governance/#page-N`. The index is
  fetched only on first open; there is no third-party search service.
- **Charter deep links** — the nine charter tabs stay in the URL as `#page-N` on both
  click and direct load, so a single page can be cited or bookmarked.
- **ELITE channels** — the three contact rows became full-width action tiles (Instagram,
  LinkedIn, email) with a 44px **Copy** button beside the address. Copy is announced
  through a live region and falls back to a selection when the clipboard API is absent.
  The same Copy button sits on `contact.html`.
- **Font preload** — the two most-used faces are `preload`ed on every page, removing the
  flash of fallback text without adding a request origin.

### Not changed, and why

- **The join page** is untouched, as agreed: its tiers still live on the index.
- **The form** still has no endpoint and no new promise was added.
- **Names** still do not appear in the XI.

### Verified

- 11 routes: 0 horizontal overflow, 0 page errors, 0 4xx at 390 and 1280.
- axe (`wcag2a`, `wcag2aa`, `wcag21a`, `wcag21aa`, `wcag22aa`): 0 violations on
  `value.html`, `elite.html`, `contact.html` and the charter.
- Search: "peca" → ArrowDown → Enter opens `governance/index.html#page-7` with page 7
  active; a direct `#page-6` load opens page 6. Copy writes `creativenexus688@gmail.com`
  and announces "copied to the clipboard".
- `synapse.html` redirects to `value.html` (hash preserved).

## 2026-11-28 — The XI, self-hosted type, and the safe answers

Three of the five open items closed without inventing anything.

### Changed

- **Leadership layout** — `about.html` and the charter (pages 3–4) now present the
  eleven seats as a **national cricket XI in batting order**, not a 4-3-3 football
  formation: places 01–11 with a captain at one-down, a wicketkeeper, an all-rounder
  and three bowlers, plus a squad beyond the XI for the discipline stewards and the
  advisory circle. The eleven role mandates are unchanged word for word; only the
  cricket logic is new. `#pitchGrid`, `.pitch*` and the `data-line` values were
  replaced with `.xi`, `.xi__row` and `top/middle/lower/bowlers/squad`; the "All XI"
  chip still means the eleven, with the squad behind its own chip.
- **Fonts** — JetBrains Mono, Michroma and Plus Jakarta Sans (plus ELITE's Cormorant
  Garamond) are self-hosted in `assets/fonts/` as the same woff2 files Google served,
  with the OFL 1.1 text in `assets/fonts/OFL.txt`. The two `preconnect` hints and the
  `fonts.googleapis.com` stylesheet are gone from all twelve pages; the site now makes
  **zero third-party requests**. `privacy.html` says so instead of promising it later.
- **Promotion copy** — "midfield review" on `index.html` and the charter's promotion
  table now read "middle-order", matching the new metaphor.

### Not changed, and why

- **Channel names** stay unpublished. The five programme names are still internal
  until someone rules them public.
- **The join page** stays as it is: the tiers already live on the index, and a second
  copy would drift until the thresholds are ratified.
- **The form** still has no endpoint. GitHub Pages cannot run MongoDB or hold a
  credential, so the clipboard handoff and the email link remain the honest path.
- **Named seats** are still open. Every card reads "Seat open · steward to be
  confirmed", because `members.html` publishes the standard that a name appears only
  with that person's own line of consent. Roles changed layout; names did not appear.

### Verified

- axe (`wcag2a`, `wcag2aa`, `wcag21a`, `wcag21aa`, `wcag22aa`): 0 violations on
  `about.html` and the charter after the rebuild; 0 horizontal overflow at 390 and 1280.
- Fonts: 0 requests to `fonts.googleapis.com` or `fonts.gstatic.com` on all twelve
  routes; `document.fonts` confirms Michroma, Plus Jakarta Sans, JetBrains Mono and
  Cormorant Garamond loading from `assets/fonts/`.

## 2026-11-28 — Owner decisions executed: contact, partners, legal drafts

The six decisions the audit was waiting on, applied to the site.

### Changed

- **Contact** — `creativenexus688@gmail.com` is published: a channels row on `contact.html`,
  the ELITE desk (marked "ELITE" in the subject), the charter footer, and an Email link in every
  site footer. The form now configures `window.TCN_CONTACT`, so the handoff offers a prefilled
  `mailto:` beside Instagram and LinkedIn. No endpoint is set: the page still has no server.
- **Partners** — a "Working relationships" section names the six organisations the operating
  record lists (Lincoln Corner PACC, FUUAST DBA, NLC, Optisphere Network, Emplowise, Advegen),
  each marked *not a signed partner*, with no logo and a removal-on-request line. The signed wall
  stays empty. Section numbering renumbered 01–04.
- **Legal** — `privacy.html` and `terms.html` published as `[DRAFT FOR LEGAL COUNSEL REVIEW]`
  with `noindex, follow`, plus `documentation/legal/` holding MOU, speaker-agreement and mutual-NDA
  drafts with bracketed placeholders. No clause is invented; entity, retention, liability and
  jurisdiction stay `[TO CONFIRM]`.
- **Footers** — Privacy and Terms added to the Network column on all eight pages that use
  `.sitefoot`, including 404.

### Not changed, and why

- **Instagram** stays `@tcncreativenexus`, as the owner confirmed; the knowledge base entry that
  said otherwise is the stale one.
- **Mission and vision** on `about.html` were already the knowledge-base verbatim pair. The
  charter's longer mission is the formal wording the knowledge base's own provenance note points
  to, so it stays.
- **Events** — the three dates are withdrawn from publication; `events.html` already publishes
  none and keeps its "dates TBD" stance.

## 2026-11-28 — Accessibility pass: targets and anchor clearance

Code-only changes; no copy, no colour, no layout rework.

### Changed

- **Anchor clearance (2.4.11)** — `html { scroll-padding-top: calc(var(--menu-h) + 16px) }`
  on the main site and `80px` on ELITE, so a fragment target or a focused element no
  longer lands under the fixed bar or the sticky `.ebar`.
- **Target size (2.5.8)** — footer list links, breadcrumb links, ELITE footer links and
  the charter's `.tcn-social-row` links now carry a 24px minimum target. Links inside
  running prose are unchanged; the standard's inline exception covers them.
- **Footer base** — 60px right padding so the strapline never sits under the fixed
  back-to-top control.

### Verified

- axe (`wcag2a`, `wcag2aa`, `wcag21a`, `wcag21aa`, `wcag22aa`): 0 violations on nine
  routes at 390px and 1280px; 0 horizontal overflow at either width.
- `#what`, `#when`, `#who`, `#contact` all settle 162px from the top, clear of the
  72px ELITE bar.

## 2026-11-28 — ELITE rebuilt as an executive sub-site

`elite.html` now runs as a separate site embedded in this one: its own bar and footer,
one link back to TCN, and a page ordered like a board paper instead of a campaign.

### Changed

- **Chrome** — a real ELITE bar (`.ebar`) replaces the borrowed TCN menu bar: the kit's
  wordmark (Obsidian on light, gold in dark), section nav (What / When / Who / Contact),
  theme toggle and a single `TCN ↗` link. New footer (`.efoot`) with the network and
  page indexes, and the monogram plus the sub-brand line. Both scoped to `body.elite`.
- **Executive order** — cover (wordmark, tagline, lede, two actions, at-a-glance rows)
  → the five letters → essence (kit paragraph, Bulleh Shah quote, mission/vision) → the
  three brackets → the pull quote → the standard → the contact desk → footer.
- **The three brackets** — `#what`, `#when`, `#who` with detail rows instead of slogans:
  inside / method / not, apply / review / dates, profile / evidence / conduct. Shared
  grid on desktop, stacked below 980px.
- **The standard** — retitled “Seven virtues, five prohibitions” to match the kit's own
  word; the never list now says outright that it is the kit's rule set for anything
  published under the name.
- **The ELITE desk** — channels only (Instagram, LinkedIn), inbox left `TBD`, no reply
  time promised, a “what to send” brief, and a handoff to `contact.html?topic=elite`.
- **UX fixes** — the at-a-glance block is a labelled group, not a nested `aside` (one
  `landmark-complementary-is-top-level` violation); wrapped button labels are centred;
  the contact watermark is hidden once the desk stacks; the footer base drops its
  tagline on phones so it never sits under the back-to-top control; the glance list no
  longer inherits a default `<dl>` margin; `07 Purpose` spans the virtue grid.
- **Section nav** — a small `IntersectionObserver` marks the link for the section in
  view, and only when exactly one is in view, so the side-by-side brackets never claim
  the highlight on desktop.
- Documentation updated (`README.md`, `docs/design-system.md`), token names corrected to
  `--e-*`, and both ELITE screenshots refreshed.

## 2026-11-28 — ELITE page uses the kit's own artwork

Replaced the typographic stand-ins on `elite.html` with the marks supplied in the
ELITE Brand Kit 2026, and set the kit's copy verbatim.

### Changed

- `assets/elite/wordmark-gold.png` — the primary wordmark from the kit (gold E/L/T/E,
  off-white I, tailored silhouettes in the L, I and T stems), keyed off its Teal Tether
  ground so it sits on the brand field without a visible rectangle. Never retyped,
  recoloured or shadowed.
- `assets/elite/monogram-gold.png` — the kit's E monogram, held inside the 62% circular
  avatar safe zone on the hero figure; clear space X equals the cap height.
- `elite.css` — wordmark and monogram are sized as images (no web-font substitute);
  the five-letters band now uses the kit's letterform split (gold E/L/T/E, off-white I);
  the hero grid uses `minmax(0, 1fr)` so the hero keeps its gutter at 320–390px.
- `elite.html` — philosophy, mission, vision and the "money is secondary" line now match
  the kit word for word (no paraphrase, no added clause). The hero figure caption names
  the safe zone instead of apologising for a redrawn mark.
- `README.md`, `docs/design-system.md`, `docs/plan-2026-expansion.md` — document that the
  supplied artwork is used as-is.
- `assets/screens/elite-hero.png` refreshed; `assets/screens/elite-dark.png` added.

## 2026-11-27 — Dark mode, four new pages, ELITE kit & contact form

Executed the approved [2026 expansion plan](docs/plan-2026-expansion.md): a full dark
theme, an ELITE page built on the supplied brand kit, Synapse social-impact copy, an
events page, a partners wall, a consent-first members wall, a working contact form and
quality-of-life features across the site.

### Added

- **Dark theme** — `data-theme` on `<html>`, pre-paint inline script, `localStorage`
  (`tcn-theme`), `prefers-color-scheme` fallback, dual `theme-color` metas, and a
  labelled sun/moon toggle in the menu bar. Dark tokens live in `signal.css`; the ~seven
  legacy rules that used `--navy` as a background are re-pointed to `--surface-deep`.
- `events.html` — four programme formats, a calendar that stays `TBD` until dates are
  locked, room rules, and a host-a-room section with sharing.
- `partners.html` — eight pending partner slots, five future-partner categories, and
  explicit terms for what a partnership does and does not buy.
- `members.html` — “Made possible by”: 24 numbered portrait plates, the three steps to
  be added, photo spec and privacy note.
- `contact.html` — one form for nine topics with inline validation, `aria-invalid`,
  `aria-describedby`, a live region, a honeypot, and a local draft. With no inbox
  supplied it composes the message, copies it and hands off to Instagram/LinkedIn; a
  single `window.TCN_CONTACT` object switches on a real endpoint or mailto.
- `elite.css` + rebuilt `elite.html` — the ELITE brand kit as a scoped sub-brand: Teal
  Tether, Sovereign Gold, Alabaster, Obsidian, Slate Resolve; Cormorant Garamond +
  Plus Jakarta Sans; the E monogram, five letters, mission/vision, seven virtues,
  personality and the “never” list, four track windows, apply band.
- Synapse — a Social Impact section with three pillars and four `TBD` counters that
  publish only after an audit.
- Quality of life: back-to-top, share/copy-link, footer site map, current-page state
  across nine links, tighter desktop nav before it collapses, mobile menu fixes, print
  styles, and a 404 that links into the network.

### Changed

- `app.js` — theme controller, `aria-current` fixed to compare absolute paths (it never
  matched before), back-to-top visibility, share helper and the contact-form module.
- `signal.css` — dark tokens, theme toggle, nav tightening, footer grid, new page
  components (pills, metrics, formats, calendar, seats, future cards, steps, form).
- `sitemap.xml` — nine URLs. `404.html` — new chrome, corrected door count.
- `README.md`, `docs/design-system.md`, `docs/release-process.md`, `docs/README.md` —
  themes, ELITE sub-brand, form wiring and a two-theme QA step.
- Screenshot gallery expanded: events, partners, members, contact and a dark home page.

### Fixed

- Dark-mode menu bar: hover and current links were painted with `--white`, which becomes
  near-black in dark mode. The bar is night-coloured in both themes, so its ink is now
  literal white.
- Contrast: the teal ELITE apply band keeps alabaster eyebrows in dark mode (gold at
  9px was 3.55:1); decorative band watermarks are hidden below 720px.
- `404.html` regained its hamburger toggle after the header rebuild.

## 2026-11-27 — Docs, screenshots & playbook implementation

Rewrote the README as a product-quality document, added real screenshots, and
turned the two team playbooks into working project documentation.

### Added

- `assets/screens/` — seven images captured from the running site at desktop
  (1280px) and phone (780px / 390px CSS): home hero, Synapse, Elite, About,
  governance, the plate roster and the mobile home page. Embedded in the README.
- `docs/README.md` — index and the two non-negotiable rules.
- `docs/design-system.md` — palette (with derived AA inks), type stacks, layout,
  the plate system, copy rules and the verified accessibility state.
- `docs/content-playbook.md` — the Advegen Method adapted to TCN: the 12-stage
  IDEA → LEARN pipeline, idea-card fields, classification, objective, research
  lenses with the evidence gate, angle/hook/story, format decision, brief,
  design, review, publish and learn.
- `docs/copy-standards.md` — the Advegen Copywriting Playbook adapted to TCN:
  search vs social frameworks, the evidence rule, lengths, the weighted 100-point
  rubric and bands, the pre-launch checklist, and observation → diagnosis.
- `docs/release-process.md` — the actual release loop: back up, check (no
  shadows/gradients, no stray `TBD`, local server), widths 320–1920, axe, docs,
  commit conventions, Pages, live-hash verification, plate replacement, rollback.

### Changed

- `README.md` — rebuilt end to end: the one-line pitch, live/docs links, hero
  image, a Contents list, what the site is, a screenshot gallery (desktop pair +
  phone), the page table, local run steps, a repository map, the design system,
  the art-directed plates, the documentation index, accessibility and
  performance, search/sharing/installability, publishing, an explicit
  "placeholders, not fabricated" section, About TCN and credits.
- `signal.css` — the hero positioning statement is unclamped at ≤560px; it is
  not card body copy, and the two-line clamp was hiding the tagline on phones.

Verified: every README image and doc path resolves; axe-core reports 0
violations on all six documents at 1440 and 390; no horizontal overflow from
320–1920px.

## 2026-11-27 — Placeholder plate & graphic audit

Treated the generative plates and the surrounding hero graphics as drawings and
audited them at every aspect ratio they are cropped into (21:9, 16:9, 4:5, 1:1,
3:4). Each defect was reproduced, cured and re-rendered.

### Fixed

- **Double registration marks on the 404 plate.** The CSS frame draws corner
  brackets on every plate; `plate-lost` also carried its own in-SVG ticks, so two
  bracket sets appeared. Removed the in-SVG pair.
- **Dead headroom in the Elite "Build Room" plate.** The concentric arcs were
  centred below the frame, leaving a fifth of the plate empty above them, and the
  scale markers floated with nothing to anchor them. Raised the arc centre, added
  faint vertical survey rules that run from each marker to the top edge, dropped
  the near-parallel dashed rule that doubled the gold baseline, and seated the gold
  focal dot on that baseline.
- **Portrait plates sat high with a dead lower third** at 1:1 (phone) and 4:5
  (roster). Recentred the focus rings, enlarged them so they hold the frame,
  replaced the floating crosshair with a ground rule + ticks, a plumb axis and a
  gold datum bar, and removed two 45° guide lines that read as scratches at large
  sizes.
- **Dangling line end in the network plate.** One branch terminated at a bare
  coordinate with no node; added the missing node at (700,95).
- **404 ghost headline read as "N8".** Both ghost lines were the same word, so the
  stacked "O"s fused into an 8. The second line is now "ERROR 404".
- **404 actions broke mid-label** ("RETURN / HOME") on phones. The action row now
  stacks and stretches full-width at ≤560px.
- **Page-hero ghost text clipped at the viewport edge** on narrow screens, leaving
  letter fragments ("TR…M", "G…F"). Ghost type now scales with `vw` so the longest
  line always fits inside the viewport.
- **Governance scroll tables had no keyboard access** (WCAG 2.1.1). Added
  `tabindex="0"` to all ten `.tcn-table-wrap` regions.

Verified: axe-core reports 0 violations on all six documents at 1440 and 390, and
there is no horizontal overflow from 320–1920px.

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