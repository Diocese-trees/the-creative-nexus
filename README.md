# The Creative Nexus — website

The public website for **The Creative Nexus (TCN)** — a creative, branding and networking
ecosystem in Karachi, Pakistan.

A hand-written static site: five public pages, one preserved governance charter, one
shared design system and no build step. **Nothing to install, nothing to compile** — if
you can open a file in a browser, you can view and edit this site.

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
- [Art-directed plates](#art-directed-plates)
- [Documentation](#documentation)
- [Accessibility and performance](#accessibility-and-performance)
- [Search, sharing, installability](#search-sharing-installability)
- [Publishing](#publishing)
- [Placeholders (not fabricated)](#placeholders-not-fabricated)
- [About TCN](#about-tcn)

---

## What this is

TCN's site does two jobs. It presents the network — the Synapse community, the Elite
track, the people and the philosophies — and it publishes the full **Policy & Governance**
charter without alteration. It is designed to stay honest: every unknown name, photograph,
partner and metric is marked `TBD`, and every image slot is a real, captioned design
object rather than a grey box.

Under the hood it is plain HTML, CSS and a small amount of JavaScript. The original
design lives untouched in `styles.css` (wrapped in a CSS cascade layer called `legacy`);
2026-era behaviour — scroll reveals, container queries, contrast repairs, print and
motion support — lives in `signal.css` (layer `signal`). Cascade layers mean the newer
layer wins on purpose, so the base design stays intact and reversible.

---

## Screenshots

*Captured from the live site at 1440×900 (desktop) and 390×844 (phone).*

| Synapse | Elite |
| --- | --- |
| ![Synapse](assets/screens/synapse-hero.png) | ![Elite](assets/screens/elite-hero.png) |
| **About** | **Governance** |
| ![About](assets/screens/about-hero.png) | ![Governance](assets/screens/governance.png) |

**Phone layout** — the hero reflows to rail card → plate → statement → action:

<img src="assets/screens/mobile-home.png" alt="Home page on a 390px phone" width="330">

---

## Pages

| File | Page | What it shows |
| --- | --- | --- |
| `index.html` | **Home** | Hero, the operational matrix (what / who / where-when), membership tiers, resources, join call-to-action. |
| `synapse.html` | **Synapse** | The Wall of Symbiosis (six spotlights), the Nine Philosophies with a sticky portrait, and “why community”. |
| `elite.html` | **Elite** | “Transmorphing minds into self”: four windows into the track and the partner wall. |
| `about.html` | **About** | Mission and vision, the 4-3-3 core lineup with filters, the escalation protocol, roadmap and compliance summaries. |
| `governance/index.html` | **Governance** | The original nine-page Policy & Governance document, preserved in full. |
| `404.html` | **Not found** | Branded error page, served by GitHub Pages for bad URLs. |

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
├── synapse.html          Synapse
├── elite.html            Elite
├── about.html            About
├── 404.html              Branded “page not found”
├── styles.css            Base design system, wrapped in @layer legacy
├── signal.css            2026 enhancement layer, wrapped in @layer signal
├── app.js                Menu, tabs, filters, footer year
├── assets/
│   ├── screens/          README screenshots
│   └── …                 Favicons, app icons, 1200×630 share image
├── docs/                 Process documentation (see below)
├── governance/
│   └── index.html        The full Policy & Governance document
├── robots.txt            Crawler instructions
├── sitemap.xml           Five public URLs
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

**Type:** Bank Gothic (display, uppercase — falls back to Michroma), Plus Jakarta Sans
(body), JetBrains Mono (labels). Gold text on white uses the derived `--gold-ink`
(`#8A6520`, 5.30:1) to pass WCAG AA.

**House rules, every page:**

- **No drop shadows. No gradients.** Depth comes from 1px rules, tint and spacing.
- **Gold is an accent, not a background.** Navy and white lead.
- **Two-line cap** for body copy inside cards.
- **Logo clear space** equal to the cap height; never stretch, recolour or outline.

Full detail: [docs/design-system.md](docs/design-system.md).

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
and replace the plate's `<svg>` with an `<img>` in the same wrapper — `:has(> img)`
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

**How the team playbooks are applied.** The Advegen *Method* and *Advertising
Copywriting* playbooks were written for paid social and search. Their transferable parts
are implemented here as process, not pasted in:

- the Method's decision pipeline is the **content playbook** — format is chosen after the
  idea, angle and evidence, never first;
- the Copywriting Playbook's **evidence rule** is the site's no-fabrication rule:
  unsupported claims become `TBD`, not plausible fiction;
- its **intent → relevance → value → action** framework is the page structure, and
  **hook → relevance → value + evidence → CTA** is the social structure;
- its weighted rubric becomes the **pre-launch copy QA** score, and its checklists become
  the review gate in [docs/release-process.md](docs/release-process.md).

---

## Accessibility and performance

- Built to **WCAG 2.1 AA**. axe-core reports **0 violations** on all six documents at
  1440px and 390px.
- No horizontal overflow from **320px to 1920px**.
- Fonts use a metric-matched fallback (`size-adjust`, `ascent-override`,
  `descent-override`) so the swap does not shift layout.
- `prefers-reduced-motion`, `prefers-contrast`, `forced-colors` and print are all handled.
- Keyboard focus is visible; the mobile menu closes on Escape and returns focus; the
  position filter announces results in a live region.
- No trackers, no cookies, no third-party scripts beyond the web-font stylesheet.

---

## Search, sharing, installability

Every page carries the same head block:

- `canonical` — the one true URL for the page.
- Open Graph and Twitter tags with the **1200×630** `assets/og-image.png`, so link
  previews crop correctly on X, LinkedIn and WhatsApp.
- Favicon set (`.ico`, `.svg`, `apple-touch-icon`) and an installable `webmanifest`.
- Inline **JSON-LD** (`Organization`, `WebSite`, `WebPage`, `BreadcrumbList`).

`robots.txt` and `sitemap.xml` point crawlers at all five public URLs. When adding a page,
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

There is **no contact form** yet. No form provider or inbox has been supplied, so rather
than ship a form that silently does nothing, the join call-to-action links to the public
Instagram and LinkedIn channels. When an endpoint exists, add the form and wire its
submit handler in `app.js`.

---

## About TCN

The Synapse is activated at Creative Nexus.

Where others say, “Pay us for promos and ads,” we say: *you don't need to pay us a single
cent of your hard-earned money. Just give us your brand.*

Built on one belief: **talented people don't lack talent — they lack visibility.**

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