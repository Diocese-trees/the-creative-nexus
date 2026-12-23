<h1 align="center">The Creative Nexus (TCN) &amp; ELITE</h1>

<h3 align="center">Create together. Build identity. Connect people.</h3>

<p align="center">
  A creative, branding, and networking ecosystem in Karachi, Pakistan. A community site currently looking for care, built with zero build step and including the <strong>ELITE</strong> sub-brand and the full Policy &amp; Governance charter.
</p>

<p align="center">
  <a href="https://diocese-trees.github.io/the-creative-nexus/"><img src="https://img.shields.io/badge/Live%20Site-TCN%20%26%20ELITE-0f766e?style=flat-square&logo=githubpages&logoColor=white" alt="TCN Live Site"></a>
  <a href="https://diocese-trees.github.io/the-creative-nexus/elite.html"><img src="https://img.shields.io/badge/Sub--Brand-ELITE-115e59?style=flat-square" alt="ELITE Sub-Brand"></a>
  <a href="docs/README.md"><img src="https://img.shields.io/badge/Docs-Read-374151?style=flat-square&logo=readthedocs&logoColor=white" alt="TCN Docs"></a>
</p>

---

The public website for **The Creative Nexus (TCN)**: a creative, branding and networking
ecosystem in Karachi, Pakistan.

A hand-written static site: eleven public pages (nine indexable, two legal drafts), a
branded 404, one preserved governance charter, a light and a dark theme, one shared
design system and no build step. Media is registered in a single manifest; a browser
tool converts and labels photographs without a server. **Nothing to install, nothing to compile**: if you can open a file in a
browser, you can view and edit this site.

**Live:** https://diocese-trees.github.io/the-creative-nexus/
**Docs:** [docs/](docs/README.md) · **Changes:** [CHANGELOG.md](CHANGELOG.md)

> Create together. Build identity. Connect people.

![The Creative Nexus home page](assets/screens/home-hero.png)

---

## Contents

- [What this is](#what-this-is)
- [Screenshots](#screenshots)
- [Pages](#pages)
- [Run it locally](#run-it-locally)
- [Repository map](#repository-map)
- [Design system](#design-system)
- [Themes](#themes)
- [The ELITE sub-brand](#the-elite-sub-brand)
- [Art-directed plates](#art-directed-plates)
- [Documentation](#documentation)
- [Accessibility and performance](#accessibility-and-performance)
- [Search, sharing, installability](#search-sharing-installability)
- [Publishing](#publishing)
- [Placeholders (not fabricated)](#placeholders-not-fabricated)
- [About TCN](#about-tcn)

---

## What this is

TCN's site does two jobs. It presents the network: the Value page, the Elite
track, the people and the philosophies: and it publishes the full **Policy & Governance**
charter without alteration. It is designed to stay honest: every unknown name, photograph,
partner and metric is marked `TBD`, and every image slot is a real, captioned design
object rather than a grey box.

Under the hood it is plain HTML, CSS and a small amount of JavaScript. The original
design lives untouched in `styles.css` (wrapped in a CSS cascade layer called `legacy`);
2026-era behaviour: scroll reveals, container queries, contrast repairs, print and
motion support: lives in `signal.css` (layer `signal`). Cascade layers mean the newer
layer wins on purpose, so the base design stays intact and reversible.

---

## Screenshots

*Captured from the live site at 1280×800 (desktop) and 390×844 (phone).*

| Value | Elite |
| --- | --- |
| ![Value](assets/screens/synapse-hero.png) | ![Elite](assets/screens/elite-hero.png) |
| **Events** | **Partners** |
| ![Events](assets/screens/events.png) | ![Partners](assets/screens/partners.png) |
| **Members** | **Contact** |
| ![Members](assets/screens/members.png) | ![Contact](assets/screens/contact.png) |
| **About** | **Governance** |
| ![About](assets/screens/about-hero.png) | ![Governance](assets/screens/governance.png) |

**Dark theme**: the same pages with the palette re-pointed, not inverted:

![Home in dark mode](assets/screens/home-dark.png)

**ELITE in dark mode**: the sub-brand's own Teal Tether field is kept in both themes:

![ELITE in dark mode](assets/screens/elite-dark.png)

**Phone layout**: the hero reflows to rail card → plate → statement → action:

<img src="assets/screens/mobile-home.png" alt="Home page on a 390px phone" width="330">

---

## Pages

| File | Page | What it shows |
| --- | --- | --- |
| `index.html` | **Home** | Hero, the operational matrix (what / who / where-when), membership tiers, resources, join call-to-action. |
| `value.html` | **Value** | What the network returns: the Wall of Symbiosis (six spotlights), a Social Impact section with audited-only counters, the Nine Philosophies with a sticky portrait, and “why community”. |
| `elite.html` | **Elite** | A sub-site on the ELITE brand kit, in executive order: the wordmark cover, the five letters, the essence, the three brackets (what / when / who), seven virtues and five prohibitions, and the contact desk. |
| `events.html` | **Events** | Four programme formats, a calendar that stays empty until dates are locked, the “host a room” terms, and three waiting room photographs. |
| `gallery.html` | **Gallery** | A reel slider and twelve frames, each registered in `assets/media-manifest.json` and empty until a file and its alt text exist. Filters by events, community, ELITE and partners. |
| `partners.html` | **Partners** | Eight confirmed-partner slots (all pending signature), six named working relationships, five future-partner categories, and what a partnership does and does not buy. |
| `members.html` | **Members** | “Made possible by”: a consent-first wall of 24 numbered portrait seats, empty until a photo and a consent line arrive. |
| `contact.html` | **Contact** | One form for joining, partnering, hosting, press and governance. It validates, keeps a local draft, and hands the message to a real channel. |
| `about.html` | **About** | Mission and vision, the eleven-seat core XI (a cricket batting order) with filters, the escalation protocol, roadmap and compliance summaries. |
| `privacy.html` | **Privacy** | Draft notice: what the browser stores, which third parties a page contacts, and what is not collected. Marked `[DRAFT FOR LEGAL COUNSEL REVIEW]`, `noindex`. |
| `terms.html` | **Terms** | Draft terms: what the site is and is not, dates and registration, ownership of work. Marked `[DRAFT FOR LEGAL COUNSEL REVIEW]`, `noindex`. |
| `governance/index.html` | **Governance** | The original nine-page Policy & Governance document, preserved in full. |
| `404.html` | **Not found** | Branded error page, served by GitHub Pages for bad URLs. |
| `media-studio.html` | **Media studio** | Internal `noindex` tool. Drop images or video, resize to 1600px, encode WebP, write alt text and captions, then download the files and the merged manifest. Nothing is uploaded. |

---

## Run it locally

**Simplest:** download or clone the folder and open `index.html` in a browser.

**With a local server** (so links behave exactly as they do online):

```bash
cd the-creative-nexus
python3 -m http.server 8080
# open http://localhost:8080
```

There is no dependency install, no bundler and no environment file.

---

## Repository map

```
the-creative-nexus/
├── index.html            Home
├── value.html            Value: what the network returns
├── synapse.html          Redirect stub to value.html (old links)
├── elite.html            Elite: an executive sub-site on the ELITE kit
├── events.html           Events: formats and an honest empty calendar
├── gallery.html          Gallery: reel slider and twelve manifest-driven frames
├── media-studio.html     Internal tool: drop, convert, label and register media (noindex)
├── partners.html         Partners and future partners
├── members.html          “Made possible by”: consented member wall
├── contact.html          Contact form with local draft and handoff
├── privacy.html          Draft privacy notice (noindex until signed off)
├── terms.html            Draft terms of use (noindex until signed off)
├── about.html            About
├── 404.html              Branded “page not found”
├── styles.css            Base design system, wrapped in @layer legacy
├── signal.css            2026 layer: tokens, dark theme, components
├── elite.css             ELITE sub-brand, scoped to body.elite
├── app.js                Menu, tabs, filters, theme, form, back-to-top
├── assets/
│   ├── fonts/            Self-hosted woff2 + fonts.css + OFL.txt
│   ├── media.css         Slot, slider, grid and studio styles
│   ├── media.js          Manifest hydration, slider and filters
│   ├── media-studio.js   Drop zone, Canvas/WebP conversion, manifest output
│   ├── media-manifest.json  Slot registry read by every page with media
│   └── …                 Favicons, app icons, 1200×630 share image
├── docs/                 Process documentation (see below)
├── docs/legal/           MOU, speaker and NDA drafts, bracketed placeholders
├── governance/
│   └── index.html        The full Policy & Governance document
├── robots.txt            Crawler instructions
├── sitemap.xml           Ten public URLs
├── site.webmanifest      Installable app name, icons, colours
├── .nojekyll             Serve files as-is on GitHub Pages
├── CHANGELOG.md          What changed, and why
└── README.md             You are here
```

Two folders are deliberately **not** committed: `.backups/` (local snapshots) and
`.shadow/` (a verification mirror). The `documentation/` folder is a **separate git
repository** for brand assets and approved copy; it is ignored here.

---

## Design system

| Name | Hex | Used for |
| --- | --- | --- |
| Midnight Navy | `#13294B` | Dark sections, headlines, logo |
| Nexus Gold | `#C59636` | The single accent: dots, rules, highlights |
| Pure White | `#FFFFFF` | Main surface |
| Soft Slate Tint | `#F4F6F9` | Light panels |
| Warm Gold Tint | `#FAF6EC` | Highlight panels |
| Slate Charcoal | `#222B35` | Body text |
| Border Rule | `#D6DCE5` | Thin dividers |

**Type:** Bank Gothic (display, uppercase: falls back to Michroma), Plus Jakarta Sans
(body), JetBrains Mono (labels). Gold text on white uses the derived `--gold-ink`
(`#8A6520`, 5.30:1) to pass WCAG AA.

**House rules, every page:**

- **No drop shadows. No gradients.** Depth comes from 1px rules, tint and spacing.
- **Gold is an accent, not a background.** Navy and white lead.
- **Two-line cap** for body copy inside cards.
- **Logo clear space** equal to the cap height; never stretch, recolour or outline.

Full detail: [docs/design-system.md](docs/design-system.md).

---

## Themes

Light is the default and dark is a deliberate second palette, not an inversion filter.
`data-theme="light|dark"` sits on `<html>` and is written before first paint by a small
inline script, so there is no flash. The choice is stored in `localStorage`
(`tcn-theme`); with no stored choice the page follows `prefers-color-scheme`. The menu
bar carries a 40×36px toggle with sun/moon icons, an `aria-pressed` state and a label
that names the action. Both `theme-color` metas swap so the phone status bar matches.
Because every legacy rule was tokenised first, dark mode is a re-pointing of
`--white`, `--navy`, `--charcoal` and the glass surfaces: the ~seven places that used
navy as a *background* are explicitly re-mapped to `--surface-deep`.

The state is re-checked with axe in both themes, not just in light.

---

## The ELITE sub-brand

`elite.html` is the one page that does not use the TCN palette, and it runs as a
**separate site embedded in this one**: its own bar (wordmark, section nav, theme
toggle) and its own footer, with a single `TCN ↗` link back to the network. It follows
the **ELITE brand kit**: Teal Tether `#1E4E5F`, Sovereign Gold `#C89B3C`, Alabaster
`#F6F4EF`, Obsidian `#111318`, Slate Resolve `#4A5568`, plus Cormorant Garamond for
display and Plus Jakarta Sans for body (the kit's Option F1 pairing). All of it lives
in `elite.css`, scoped to `body.elite` behind `--e-*` tokens, so no other page inherits
the sub-brand.

The page is ordered like a board paper, not a campaign: cover, the five letters
(Empower / Longevity / Intention / Tether / Encourage), the essence with the kit's
Bulleh Shah line, **the three brackets: what, when, who: in that order**, the pull
quote, the standard (seven virtues plus the kit's five prohibitions) and a contact desk
that closes the page. The brackets carry detail rows instead of slogans; the contact
desk lists real channels only, leaves the inbox as `TBD`, says what to send, and hands
off to the main form with `contact.html?topic=elite`.

Gold stays under 5% of the surface and never sets small text on a light ground: on
alabaster the page uses the derived `--e-gold-ink` (`#7A5E22`), and the teal fields use
alabaster ink. The wordmark and the E monogram on the page are the kit's own artwork,
keyed off its teal ground so they sit on the brand field at any width
(`assets/elite/`), with Obsidian single-ink variants for light surfaces and gold
variants for dark: not letterforms retyped in a web font. The kit's clear-space rule
(X = cap height) and its 62% circular-avatar safe zone are applied in CSS.

---

## Art-directed plates

Every missing photograph is a **plate**: a navy tile with a gold halftone field, crop
marks, a reference caption and its intended subject (`Awaiting photo`). Plates are SVG
symbols referenced with `<use>`, so they cost no image request and never render as a
broken box. Six compositions cover the site: network field, portrait, spotlight, arc,
partner mark and the 404 composition.

![Portrait plates on the roster](assets/screens/plates-roster.png)

Registration brackets are drawn in CSS, not inside the SVG, because `slice` cropping
would cut SVG marks at some aspect ratios. To place a real photo, drop it in `images/`
and replace the plate's `<svg>` with an `<img>` in the same wrapper: `:has(> img)`
removes the plate chrome automatically.

---

## Documentation

The `docs/` folder is the process counterpart to the code.

| Document | Covers |
| --- | --- |
| [docs/README.md](docs/README.md) | How the docs fit together; the two rules above everything. |
| [docs/design-system.md](docs/design-system.md) | Palette, type, glass surfaces, plates, accessibility baseline. |
| [docs/content-playbook.md](docs/content-playbook.md) | Idea → classify → research → angle → hook → story → format → review → learn. |
| [docs/copy-standards.md](docs/copy-standards.md) | Decision-first copy, the evidence rule, page and social frameworks, scoring rubric. |
| [docs/release-process.md](docs/release-process.md) | Back up → check → publish → verify the live site. |
| [docs/plan-2026-expansion.md](docs/plan-2026-expansion.md) | The approved scope for themes, new pages, the form and the walls: plan first, then execution. |
| [docs/legal/](docs/legal/README.md) | MOU, speaker and mutual-NDA drafts. Every one is `[DRAFT FOR LEGAL COUNSEL REVIEW]` with bracketed placeholders. |

**How the team playbooks are applied.** The Advegen *Method* and *Advertising
Copywriting* playbooks were written for paid social and search. Their transferable parts
are implemented here as process, not pasted in:

- the Method's decision pipeline is the **content playbook**: format is chosen after the
  idea, angle and evidence, never first;
- the Copywriting Playbook's **evidence rule** is the site's no-fabrication rule:
  unsupported claims become `TBD`, not plausible fiction;
- its **intent → relevance → value → action** framework is the page structure, and
  **hook → relevance → value + evidence → CTA** is the social structure;
- its weighted rubric becomes the **pre-launch copy QA** score, and its checklists become
  the review gate in [docs/release-process.md](docs/release-process.md).

---

## Accessibility and performance

- Built to **WCAG 2.1 AA**. axe-core reports **0 violations** on all nine documents at
  1440px and 390px, **in both light and dark**. The governance charter is audited in
  light, its own styling untouched.
- No horizontal overflow from **320px to 1920px**.
- Fonts use a metric-matched fallback (`size-adjust`, `ascent-override`,
  `descent-override`) so the swap does not shift layout.
- `prefers-reduced-motion`, `prefers-contrast`, `forced-colors` and print are all handled.
- Keyboard focus is visible; the mobile menu closes on Escape and returns focus; the
  position filter announces results in a live region.
- The contact form marks errors with `aria-invalid` and `aria-describedby`, moves focus
  to the first invalid field and announces the result in a live region.
- No trackers, no cookies, no third-party scripts beyond the web-font stylesheet.

---

## Search, sharing, installability

Every page carries the same head block:

- `canonical`: the one true URL for the page.
- Open Graph and Twitter tags with the **1200×630** `assets/og-image.png`, so link
  previews crop correctly on X, LinkedIn and WhatsApp.
- Favicon set (`.ico`, `.svg`, `apple-touch-icon`) and an installable `webmanifest`.
- Inline **JSON-LD** (`Organization`, `WebSite`, `WebPage`, `BreadcrumbList`).

`robots.txt` and `sitemap.xml` point crawlers at all nine public URLs. When adding a page,
add it to the sitemap with a `lastmod` date and copy the canonical/OG block from a
sibling.

---

## Publishing

The site is static, so any host works. On **GitHub Pages**: push to `main`, then
*Settings → Pages → Deploy from a branch → `main` → `/ (root)`*.

Because every page uses relative paths, it behaves the same locally and on Pages.
`.nojekyll` stops Jekyll from rewriting anything.

After pushing, verify the deployment rather than assuming it:

```bash
BASE=https://diocese-trees.github.io/the-creative-nexus
curl -s "$BASE/signal.css" | sha256sum   # must match your local signal.css
```

Full routine, including the rollback path: [docs/release-process.md](docs/release-process.md).

---

## Placeholders (not fabricated)

Unknown names, photographs, partners and metrics are deliberately `TBD`. To find them:

```bash
grep -rn "TBD" --include="*.html" .
```

There is **no inbox wired to the contact form** yet. No form provider or email address has
been supplied, so the form never claims to send. It validates, keeps a draft in the
visitor's browser, composes the message, copies it to the clipboard and offers the
public Instagram and LinkedIn channels for the actual send. To turn on delivery, set one
value: no code change:

```html
<script>window.TCN_CONTACT = { endpoint: "https://…", email: "optional@…" };</script>
```

With `endpoint` set, the same form POSTs as `FormData` and shows a sent state; with
`email` set, an additional mailto button appears. Until then, the button honestly reads
*Prepare message*, not *Send*.

---

## About TCN

Value is activated at Creative Nexus.

Where others say, “Pay us for promos and ads,” we say: *you don't need to pay us a single
cent of your hard-earned money. Just give us your brand.*

Built on one belief: **talented people don't lack talent: they lack visibility.**

- **Mission:** help talent get the recognition they need to become self-sufficient professionals.
- **Vision:** support budding startups, SMEs and other verticals to become self-independent.
- **Motto:** say goodbye to gatekeepers. Stay connected to be promoted.

**Channels:** [Instagram](https://www.instagram.com/tcncreativenexus/) ·
[LinkedIn](https://www.linkedin.com/showcase/tcnthecreativenexus/)

---

## Credits and licence

© The Creative Nexus. All rights reserved.

The brand kit, logo files and approved copy live in the separate `documentation`
repository. Changes to the logo, palette or type hierarchy need sign-off before they
reach the site.