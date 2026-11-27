# The Creative Nexus — Website

The public website for **The Creative Nexus (TCN)** — a creative, branding and
networking ecosystem in Karachi, Pakistan.

This is a plain, hand-written website: four pages, one shared stylesheet and one small
script. There is **nothing to install and nothing to build**. If you can open a file in
a browser, you can view and edit this site.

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

---

## 3. What's in the folder

```
the-creative-nexus/
├── index.html          ← Home page
├── synapse.html        ← Synapse page
├── elite.html          ← Elite page
├── about.html          ← About page
├── styles.css          ← One stylesheet shared by every page
├── app.js              ← Small script: mobile menu, tabs, filters, footer year
├── governance/
│   └── index.html      ← The full Policy & Governance document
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

### Adding a real image

Every dashed box is a placeholder waiting for a picture. To fill one:

1. Put your image (`.jpg` or `.png`) in a new `images/` folder next to `index.html`.
2. Find the box, e.g.:

   ```html
   <div class="imgslot ratio-16-9">[WIDE IMAGE: … — TBD]</div>
   ```

3. Add the class `has-media`, delete the bracketed text and drop an `<img>` inside:

   ```html
   <div class="imgslot ratio-16-9 has-media">
     <img src="images/team-photo.jpg" alt="The TCN core team at a build clinic" />
   </div>
   ```

The box keeps its shape and the image fills it neatly. Always write a short `alt`
description — it helps screen readers and search engines.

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
grep -rn "box-shadow\|linear-gradient\|radial-gradient" styles.css || echo "clean: no shadows/gradients"
grep -rn "TBD" --include="*.html" .        # placeholders still to fill (expected)
```

**Step 3 — Make a shadow copy** (a clean mirror to review):

```bash
rm -rf .shadow/latest
mkdir -p .shadow/latest
cp -R index.html synapse.html elite.html about.html styles.css app.js governance .shadow/latest/
```

**Step 4 — Publish:**

```bash
git add index.html synapse.html elite.html about.html styles.css app.js governance README.md
git commit -m "feat(site): build the four-page TCN website"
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
`governance/`), the site works the same locally and on Pages.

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