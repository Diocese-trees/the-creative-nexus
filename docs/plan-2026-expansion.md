# 2026 expansion plan — themes, pages, forms, wall

Scope agreed on 2026-11-27. Everything below respects the standing rules: no
fabrication, no gradients, no drop shadows, exact palette, two-line copy cap,
static files, no build step, governance charter untouched.

## 1. Colour themes

- Light stays the default; dark is a full second palette, not an inversion filter.
- `data-theme="light|dark"` on `<html>`, set before first paint by an inline
  script so there is no flash. Stored in `localStorage` (`tcn-theme`).
- No stored choice → follow `prefers-color-scheme`.
- Toggle in the menu bar: 40px target, labelled, `aria-pressed`, sun/moon.
- `theme-color` meta swaps between navy and near-black; `color-scheme` updates.
- Dark tokens are derived from the same palette: navy base blackened, ink lifted
  to `#E7EDF6`, gold text lightened to `#EBC87E` for AA on dark.
- Both themes are audited with axe before release.

## 2. ELITE page on the ELITE brand kit

- Palette: Teal Tether `#1E4E5F`, Sovereign Gold `#C89B3C`, Alabaster Self
  `#F6F4EF`, Obsidian Ego `#111318`, Slate Resolve `#4A5568`, Pure White.
- Type: Cormorant Garamond (display) + Plus Jakarta Sans (body) — Option F1, the
  kit's lead pairing. Labels keep the mono face.
- Content taken from the kit only: the five letters (Empower, Longevity,
  Intention, Tether, Encourage), mission, vision, philosophy, the seven virtues,
  personality and the "never" list, the Bulleh Shah line.
- Gold under 5% of surface; alabaster leads; teal and obsidian anchor panels.
- Scoped in `elite.css` so no other page inherits the sub-brand.
- Delivered as an embedded sub-site: its own bar and footer, one `TCN ↗` link back,
  and a landing order of cover → five letters → essence → **the three brackets
  (what / when / who) with detail rows** → pull quote → standard → contact desk.
- The kit's own wordmark and E monogram are used as supplied (keyed off their
  Teal Tether ground), never retyped or recoloured; clear space and the 62%
  avatar safe zone are enforced in CSS.

## 3. Synapse becomes Wall of Symbiosis + Social Impact

- Keep the existing Wall of Symbiosis and the nine philosophies.
- Add a Social Impact section: three pillars drawn from published copy
  (visibility as access, service over gatekeeping, craft over hype) and four
  outcome counters that stay `TBD` until they are audited.

## 4. Events (`events.html`)

- Formats in the programme: Studio Session, Build Clinic, Showcase, Field Day.
- No invented dates, venues or past events. The calendar is an explicit empty
  state with a register-interest route.
- Host/sponsor criteria, conduct link, "how a room runs".

## 5. Contact (`contact.html`)

- Real form: name, email, organisation, topic, message, consent, honeypot.
- Inline validation, focus to first error, live region, draft autosave.
- One configurable endpoint. Until an inbox is supplied, the site never pretends
  to send: it composes the message, copies it, and hands off to Instagram DM.
- Documented in README and `docs/release-process.md`.

## 6. Members — "Made possible by" (`members.html`)

- A wall of consented headshots. Until photo + consent arrive, every seat is a
  numbered portrait plate (`M-001`…), never a stock face.
- Three steps to be added, photo spec, privacy note, track-neutral ordering.

## 7. Partners and future partners (`partners.html`)

- Confirmed partners: eight slots, all "pending signature".
- Future partners: five categories, each "conversations: none confirmed".
- What a partnership covers, what it does not, and the CTA.

## 8. Quality-of-life

- Theme toggle, back-to-top, share/copy-link, form draft autosave, current-page
  state across nine links, footer site map, 404 quick links, print styles,
  responsive nav that tightens before it collapses.

## Order of work

1. Shared chrome (head, nav, footer, back-to-top) across existing pages.
2. Theme tokens and toggle.
3. ELITE rebuild.
4. Synapse impact section.
5. Four new pages.
6. Sitemap, robots, README, CHANGELOG.
7. QA: axe in both themes, overflow 320–1920, keyboard pass, screenshots.
