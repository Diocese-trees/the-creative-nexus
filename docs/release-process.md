# Release process

The routine used for every change to the site. It is deliberately boring: back up, check,
publish, verify. Nothing ships on "looks fine".

## 1. Back up

Timestamped copies stay local and are ignored by git.

```bash
STAMP=$(date +%Y-%m-%d_%H-%M-%S)
mkdir -p ".backups/$STAMP"
cp *.html *.css *.js ".backups/$STAMP"/
```

## 2. Check before committing

```bash
# House rules
grep -rn "box-shadow\|linear-gradient\|radial-gradient" styles.css signal.css \
  || echo "clean: no shadows or gradients"

# Placeholders (expected, but know what is still open)
grep -rn "TBD" --include="*.html" .

# Broken relative links (adjust to your shell)
python3 -m http.server 8080
```

Then in the browser, at **320, 390, 768, 1440 and 1920px**, in **both themes**:

- No horizontal scrollbar.
- The mobile menu opens, traps nothing, closes on Escape.
- Tab order reaches every control; focus is visible.
- Plates keep their composition at every crop in use.
- No text overflows a button or card.
- The theme toggle flips, persists across a reload, and the current-page link stays
  legible (the menu bar is night-coloured in both themes).
- The contact form rejects an empty submit, focuses the first invalid field, keeps a
  draft, and never claims to have sent when no endpoint is configured.

Accessibility: run **axe DevTools** (or axe-core) on each page at desktop and phone width,
once per theme (nine documents; the governance charter in light only). The release bar is
**0 violations**. Re-check any page whose copy or contrast changed.

## 3. Update the record

- Edit `CHANGELOG.md` with what changed and why.
- If a process rule changed, edit the matching file in `docs/`.
- If a token changed, update `styles.css` first, then `docs/design-system.md`.

## 4. Commit

Use a scoped message that explains the *why*:

```
feat(site): add the Wall of Symbiosis
fix(plates): stop registration marks cropping at 21:9
docs(readme): add screenshots and documentation index
```

Stage files by name. Do not commit `.backups/`, `.shadow/`, `documentation/` or secrets.

## 5. Publish

```bash
git add index.html synapse.html elite.html about.html 404.html \
        styles.css signal.css app.js assets docs \
        governance robots.txt sitemap.xml site.webmanifest .nojekyll \
        README.md CHANGELOG.md
git commit -m "type(scope): summary"
git push origin main
```

GitHub Pages serves `main` from the repository root; `.nojekyll` keeps the files exactly
as committed.

## 6. Verify the live site

Do not assume the push is live. Confirm it:

```bash
BASE=https://diocese-trees.github.io/the-creative-nexus

# The deployed stylesheet matches the local one
curl -s "$BASE/signal.css" | sha256sum
sha256sum signal.css

# Pages resolve
for p in "" index.html synapse.html elite.html events.html partners.html \
         members.html contact.html about.html governance/ nope-404; do
  printf "%s  /%s\n" "$(curl -s -o /dev/null -w '%{http_code}' "$BASE/$p")" "$p"
done
```

Then open the live site on a phone and check the page you changed. The last check is
always **the live URL**, not the local file.

## Wiring the contact form

The form ships in a deliberately honest state. To enable delivery, add one object to
`contact.html` (or a shared script), before `app.js`:

```html
<script>window.TCN_CONTACT = { endpoint: "https://formspree.io/f/…", email: "team@…" };</script>
```

- `endpoint` — the form is POSTed as `FormData` (name, email, organisation, topic,
  message, consent, `_gotcha`). The button label becomes **Send message**.
- `email` — an extra “Open in mail” button appears, pre-filled.
- Neither set — the button reads **Prepare message**: the message is copied to the
  clipboard and a handoff panel opens on Instagram/LinkedIn. This is the shipped state.

Regardless of configuration, validation, the honeypot (`_gotcha`), the live region and
the local draft (`tcn-draft-contact`) stay on. A draft never stores the consent tick.

## Replacing a plate with a real photo

1. Put the image in `images/` at the intended aspect ratio (4:5 or 1:1 for portraits,
   21:9 or 16:9 for wide figures).
2. Replace the `<svg class="imgslot__art">` inside the wrapper with an `<img>`.
3. Write a short, factual `alt`. If the person is unidentified, the slot stays `TBD`.
4. Delete the caption that said “Awaiting photo”.

`:has(> img)` removes the plate chrome automatically. Check the crop at 320px and 1440px.

## Adding a page

A new page is not done until it has:

- the shared `<head>` block (canonical, Open Graph, Twitter, icons, manifest, JSON-LD);
- the pre-paint theme script and both `theme-color` metas;
- the menu bar (with theme toggle) and four-column footer copied from a sibling page;
- an entry in `sitemap.xml` with a `lastmod` date;
- a link from an existing page (orphan pages are invisible);
- the accessibility and overflow checks above, in both themes.

## The charter PDF

`governance/TCN-Governance-Charter.pdf` is generated, never hand-edited. It is the same
nine pages the tabs show, printed one document page at a time. Regenerate it whenever
`governance/index.html` changes, or the download drifts behind the page.

```bash
python3 -m http.server 8161 &
python3 - <<'PY'
import asyncio
from playwright.async_api import async_playwright

async def main():
    async with async_playwright() as p:
        b = await p.chromium.launch(executable_path="/usr/bin/chromium", args=["--no-sandbox"])
        page = await (await b.new_context(viewport={"width": 1280, "height": 1000})).new_page()
        await page.goto("http://127.0.0.1:8161/governance/", wait_until="load")
        await page.wait_for_timeout(600)
        await page.pdf(
            path="governance/TCN-Governance-Charter.pdf",
            format="A4", print_background=True, prefer_css_page_size=True,
            margin={"top": "0", "right": "0", "bottom": "0", "left": "0"},
        )
        await b.close()

asyncio.run(main())
PY
```

Check it before committing:

```bash
pdfinfo governance/TCN-Governance-Charter.pdf | grep Pages   # expect 12
pdftotext -layout governance/TCN-Governance-Charter.pdf - | grep -c "Jaun Elia"
```

The print rules live in the `@media print` block at the end of `governance/index.html`.
They hide the shell, the tabs, the pager and the download buttons, start each of the nine
document pages on a fresh sheet, and keep tables from splitting mid-row. Bump the
version string in the file name the button offers (`download="…-v1.1.pdf"`) when the
document version changes.

## Rolling back

```bash
git log --oneline -5          # find the last good commit
git revert <commit>           # prefer revert over reset on a shared branch
git push origin main
```

For a local-only mistake, restore from `.backups/<stamp>/` before committing.

## Sign-off

Changes to the logo, palette, type hierarchy or approved brand copy need brand sign-off
before they reach the site. The brand kit lives in the separate `documentation/`
repository.