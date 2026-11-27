# The Creative Nexus — Website

The public website for **The Creative Nexus (TCN)** — a creative, branding and
networking ecosystem in Karachi, Pakistan.

This is a plain, hand-written website: four pages, one shared stylesheet, one modern
enhancement layer and one small script. There is **nothing to install and nothing to
build**. If you can open a file in a browser, you can view and edit this site.

> Create together. Build identity. Connect people.

---

## 1. Open the site (the 10-second version)

1. Download or clone this folder.
2. Double-click **`index.html`**. It opens in your browser.

That's it. The other pages are linked from the menu bar at the top.

If you prefer a local server (useful for testing links exactly as they behave online):

```bash
cd the-creative-nexus
python3 -m http.server 8080
# then open http://localhost:8080
```

---

## 2. What each page is

| File | Page | What it shows |
| --- | --- | --- |
| `index.html` | **Home** | Hero, the operational matrix (what / who / where-when), membership tiers, resources hub, join call-to-action. |
| `synapse.html` | **Synapse** | The Wall of Symbiosis (6 spotlights), the 9 core philosophies with a sticky portrait and quotes, and a "why community" section. |
| `elite.html` | **Elite** | "Elite by TCN — transmorphing minds into self": four windows into the track and the partner wall. |
| `about.html` | **About** | Mission & vision, the 4-3-3 core lineup with filters, the escalation protocol, the roadmap and compliance summaries. |
| `governance/index.html` | **Governance** | The original 9-page Policy & Governance document, preserved in full. |
| `404.html` | **Not found** | Branded error page. GitHub Pages serves it automatically for bad URLs. |

---

## 3. What's in the folder

```
the-creative-nexus/
├── index.html          ← Home page
├── synapse.html        ← Synapse page
├── elite.html          ← Elite page
├── about.html          ← About page
├── 404.html            ← Branded "page not found"
├── styles.css          ← Base stylesheet shared by every page (wrapped in @layer legacy)
├── signal.css          ← 2026 enhancement layer (@layer signal): scroll, motion, contrast, plates
├── app.js              ← Small script: mobile menu, tabs, filters, footer year
├── assets/             ← Favicons, app icons, social share image
├── governance/
│   └── index.html      ← The full Policy & Governance document
├── robots.txt          ← Crawler instructions
├── sitemap.xml         ← Page list for search engines
├── site.webmanifest    ← Installable app name, icons, colours
├── .nojekyll           ← Tells GitHub Pages to serve files as-is (no Jekyll build)
├── documentation/      ← SEPARATE git repo: brand kit, logos, approved about copy
├── .backups/           ← Timestamped snapshots before big edits (not pushed)
├── .shadow/            ← A verified mirror used before publishing (not pushed)
├── .gitignore
└── README.md           ← You are here
```

Two folders are deliberately **not** committed to the website repo:

- `.backups/` — your safety copies.
- `.shadow/` — a clean copy used to double-check the live files.

`documentation/` is its own git repository (brand kit, logo files, about copy). See
`documentation/README.md` for that side.

---

## 4. How to change things

Everything is plain text. Open any `.html` file in a text editor (Notepad, VS Code,
TextEdit) and edit the words between the tags. Save, then refresh the browser.

- **Text on a page** lives in the `.html` file for that page.
- **Colours, spacing, fonts** live in `styles.css` at the very top, under `:root`.
- **Menu, tabs and filters** live in `app.js`.

### Finding and replacing "TBD"

Anything not yet approved is marked **TBD** on purpose — we do not invent names,
numbers, partners or images. To find every one:

```bash
grep -rn "TBD" --include="*.html" .
```

There are two kinds:

1. **Text placeholders** like `<span class="tbd">TBD</span>` — replace "TBD" with the
   real value. If you remove it, delete the whole `<span class="tbd">…</span>`.
2. **Image placeholders** like `[HEADSHOT — TBD]` inside a dashed box. See below.

### Art-directed plates (image placeholders)

Every image spot is now a **generative plate** — a navy tile with a gold halftone
pattern, crop marks and a reference code — instead of a grey dashed box. It is real
design, not a missing asset, and it keeps the site honest until a photo exists. Each
plate carries a caption naming the intended subject, e.g. `BUILD CLINIC · Awaiting
photo`, so the slot is self-documenting.

To place a real photograph, put the file in an `images/` folder next to `index.html`
and replace the plate's artwork with a plain `<img>` inside the same wrapper. The
wrapper already reserves the correct aspect ratio:

```html
<!-- before: generative plate -->
<div class="imgslot imgslot--plate">
  <svg class="imgslot__art" role="img" aria-label="…"> … </svg>
  <span class="imgslot__cap">BUILD CLINIC · Awaiting photo</span>
</div>

<!-- after: real photo -->
<div class="imgslot imgslot--plate has-media">
  <img src="images/build-clinic.jpg" alt="The TCN core team at a build clinic" />
</div>
```

`.imgslot:has(> img)` removes the plate border automatically, so no extra class is
needed beyond `has-media` for older browsers. Always write a short `alt` description —
it helps screen readers and search engines.

The same rule applies to member portraits (`.player__photo--plate`), partners
(`.partner--slot`) and the home hero figure (`.hero__figure--plate`).

### Regenerating the icons and share image

All icons live in `assets/`. They were derived from `assets/favicon.svg` (the vector
master) and `assets/og-image.png` (the 1200×630 social card). To change the mark, edit
the SVG, then re-export the PNG set (512, 192, 180 and the `.ico`) with any image tool.
Keep the share image at exactly **1200×630** so link previews on X, LinkedIn and
WhatsApp crop correctly.

### Changing a colour

All colours are named once at the top of `styles.css`:

```css
:root {
  --navy: #13294B;      /* structure, headlines, dark sections */
  --gold: #C59636;      /* the one accent */
  ...
}
```

Change a value there and every page updates. Please keep to the brand palette below.

### The 2026 enhancement layer (`signal.css`)

The original design is preserved untouched inside `styles.css`; that entire file is
wrapped in a CSS cascade layer called `legacy`. Additional 2026-era behaviour lives in
`signal.css`, wrapped in a second layer called `signal`. Because **cascade layers
outrank selector specificity**, anything in `signal` overrides the base file regardless
of how specific the original selector is. If a state (hover, `[aria-selected]`,
`[aria-current]`) ever looks wrong, restate that state inside `signal.css` — do not
fight it in `styles.css`.

`signal.css` adds, all with graceful fallbacks:

- **Scroll-driven reveals** via `animation-timeline: view()` inside `@supports`.
- **Cross-document view transitions** (`@view-transition { navigation: auto }`) in
  browsers that support them.
- **Container queries** for the pitch and philosophy grids (they reflow by their own
  width, not the viewport).
- **Colour repair**: the literal gold `#C59636` fails WCAG AA as small text on light
  surfaces, so a darker `--gold-ink: #8A6520` is used for eyebrow labels, tags and
  captions. Small "TBD" and legal-disclosure text were lifted to `--ink-faint`.
- **Motion, contrast and print respect**: `prefers-reduced-motion`, `prefers-contrast`,
  `forced-colors`, and a print stylesheet that strips decoration.
- **Plates** and the scroll-progress bar under the menu.

Keep new decorative effects here, never as an unapproved shadow or gradient.

---

## 5. Brand cheat sheet

| Name | Hex | Used for |
| --- | --- | --- |
| Midnight Navy | `#13294B` | Dark sections, headlines, the logo |
| Nexus Gold | `#C59636` | The single accent: dots, rules, highlights |
| Pure White | `#FFFFFF` | Main background |
| Soft Slate Tint | `#F4F6F9` | Light panels, alternating sections |
| Warm Gold Tint | `#FAF6EC` | Highlight panels |
| Slate Charcoal | `#222B35` | Body text |
| Border Rule | `#D6DCE5` | Thin dividers |

**Type:** Bank Gothic (display, uppercase — falls back to Michroma), Plus Jakarta Sans
(body), JetBrains Mono (small labels and file-path text).

**House rules (please keep):**

- **No drop shadows. No gradients.** Ever.
- **Gold is an accent, not a background.** Let navy and white lead.
- **Logo clear space:** keep empty space around the mark equal to the height of the
  letters. Never stretch, recolour or outline it.
- **Two-line cap:** body copy inside cards is trimmed to two lines so layouts stay
  tidy. Keep new copy short.
- **Dark glass** is for dark sections; **light glass** is for light sections.

---

## 6. Backup → check → publish

This is the safe routine used for every change.

**Step 1 — Make a backup** (a timestamped copy of the current files):

```bash
STAMP=$(date +%Y-%m-%d_%H-%M-%S)
mkdir -p ".backups/$STAMP"
cp *.html *.css *.js ".backups/$STAMP"/
```

**Step 2 — Edit** your files, then check them:

```bash
# Look for leftover problems before publishing
grep -rn "box-shadow\|linear-gradient\|radial-gradient" styles.css signal.css || echo "clean: no shadows/gradients"
grep -rn "TBD" --include="*.html" .        # placeholders still to fill (expected)
```

**Step 3 — Make a shadow copy** (a clean mirror to review):

```bash
rm -rf .shadow/latest
mkdir -p .shadow/latest
cp -R index.html synapse.html elite.html about.html 404.html \
      styles.css signal.css app.js assets \
      governance robots.txt sitemap.xml site.webmanifest .nojekyll .shadow/latest/
```

**Step 4 — Publish:**

```bash
git add index.html synapse.html elite.html about.html 404.html \
        styles.css signal.css app.js assets \
        governance robots.txt sitemap.xml site.webmanifest .nojekyll \
        README.md CHANGELOG.md
git commit -m "feat(site): 2026 modernisation — signal layer, plates, share assets"
git push origin main
```

The `.backups/` and `.shadow/` folders are ignored by git, so they never reach GitHub.

---

## 7. Publishing to the web

The site is static, so any host works. For **GitHub Pages**:

1. Push the repository to GitHub.
2. Go to **Settings → Pages**.
3. Source: **Deploy from a branch** → branch `main` → folder `/ (root)`.
4. Save. The site appears at `https://<account>.github.io/the-creative-nexus/`.

Because pages are linked with relative paths (`styles.css`, `synapse.html`,
`governance/`), the site works the same locally and on Pages. The `.nojekyll` file stops
GitHub Pages from running a Jekyll build, so every file is served exactly as committed.

### Search, sharing and installability

Every page now carries the same head block, so links look correct wherever they are
pasted:

- `canonical` — the one true URL for the page.
- Open Graph + Twitter tags — title, description and the **1200×630** `og-image.png`.
- Favicon set (`.ico`, `.svg`, `apple-touch-icon`) and an installable `webmanifest`.
- Inline **JSON-LD** (`Organization`, `WebSite`, `WebPage`, `BreadcrumbList`) so search
  engines understand who TCN is. The governance page carries its own breadcrumb.

`robots.txt` and `sitemap.xml` point crawlers at all five public URLs. If you add a new
page, add it to the sitemap with a `lastmod` date and a canonical/OG block copied from a
sibling.

### Still pending (not fabricated)

There is **no contact form** yet. The site has no form provider or inbox to post to, so
rather than ship a form that silently does nothing, the join call-to-action links to the
public Instagram and LinkedIn channels. When a form endpoint is chosen, add it and wire
the submit handler in `app.js`.

---

## 8. About TCN

The Synapse is activated at Creative Nexus.

Where others say, "Pay us for promos and ads," we say: *you don't need to pay us a
single cent of your hard-earned money. Just give us your brand.*

Built on one belief: **talented people don't lack talent — they lack visibility.**

- **Mission:** help talent get the recognition they need to become self-sufficient professionals.
- **Vision:** support budding startups, SMEs and other verticals to become self-independent.
- **Motto:** Say goodbye to gatekeepers. Stay connected to be promoted.

**Channels:** [Instagram](https://www.instagram.com/tcncreativenexus/) ·
[LinkedIn](https://www.linkedin.com/showcase/tcnthecreativenexus/)

Approved copy, mission and bio variants live in the separate `documentation`
repository (brand kit, logo files and community copy).

## 9. Credits & licence

© The Creative Nexus. All rights reserved.

Brand assets and standards are maintained in the `documentation` repository. Changes to
the logo, palette or type hierarchy should be signed off before they reach the website.