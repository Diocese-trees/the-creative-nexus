# Design system

The site is one design system applied to eight public pages, a branded 404 and a
preserved governance document — in light and dark. Tokens are declared once in
`styles.css` under `:root`; `signal.css` re-points them for dark mode and adds the 2026
components. Everything else reads from the tokens. This page documents the rules so new
work stays inside them.

## Palette

| Token | Hex | Role |
| --- | --- | --- |
| `--navy` | `#13294B` | Structure, headlines, dark sections, logo |
| `--gold` | `#C59636` | The single accent: dots, rules, plate marks |
| `--white` | `#FFFFFF` | Main surface |
| `--slate-tint` | `#F4F6F9` | Alternating light panels |
| `--gold-tint` | `#FAF6EC` | Highlight panels |
| `--charcoal` | `#222B35` | Body text |
| `--rule` | `#D6DCE5` | Thin dividers |

Derived, for text contrast only:

| Token | Value | Why |
| --- | --- | --- |
| `--gold-ink` | `#8A6520` | Gold at 2.70:1 on white fails WCAG AA; this is 5.30:1 |
| `--ink-body` | charcoal at 82% | Body copy on light surfaces |
| `--ink-muted` | charcoal at 72% | Secondary copy |

Do not introduce a new colour. If a colour is needed, derive it from these tokens and
check contrast before use.

## Themes

`data-theme="light|dark"` on `<html>`, written before first paint by an inline script.
No stored value means `prefers-color-scheme` decides. The choice persists under
`localStorage['tcn-theme']`.

Dark mode re-points tokens rather than tinting the page:

| Token | Light | Dark |
| --- | --- | --- |
| `--white` (main surface) | `#FFFFFF` | `#0B1622` |
| `--slate-tint` | `#F4F6F9` | `#111F2F` |
| `--charcoal` (body ink) | `#222B35` | `#E7EDF6` |
| `--navy` (ink **and** surface) | `#13294B` | `#EAF0F8` (ink only) |
| `--rule` | `#D6DCE5` | `#23364B` |
| `--gold-ink` | `#8A6520` | `#EBC87E` |
| `--surface-deep` | — | `#070F1A` |

Two traps worth naming:

- **`--navy` is overloaded** — it is both ink and dark surface. In dark mode it becomes
  light ink, so every rule that used it as a *background* (hero, dark bands, footer,
  spotlight slots) is explicitly re-pointed to `--surface-deep`.
- **The menu bar is night-coloured in both themes.** Its ink must therefore be literal
  white, not `--white`, which would vanish on the dark bar.

Plates keep a night ground in both themes (`#08121F`), because their halftones are drawn
for it. Gold fills always keep a dark ink. Both themes are audited separately.

## Type

| Role | Stack | Notes |
| --- | --- | --- |
| Display | `Bank Gothic`, `BankGothic Md BT`, `Michroma` | Uppercase, wide tracking. Used for headings and labels. |
| Body | `Plus Jakarta Sans`, `Inter`, system sans | Sentence case, 16px base, 1.5 line height. |
| Mono | `JetBrains Mono`, system mono | Reference codes, captions, file paths. |

Michroma is loaded as a display fallback with metric overrides (`size-adjust`,
`ascent-override`, `descent-override`) so the swap does not shift layout. Uppercase is a
**typographic treatment**, not a reason to write sentences in capitals: the underlying
copy stays in normal sentence case.

## Layout and surfaces

- Content width is capped at `--wrap` (1240px) with a 24px gutter.
- Glass surfaces are either **dark** (`--glass-dark`) over navy or **light**
  (`--glass-light`) over white/tinted panels. Never the wrong polarity.
- Radii are `12px` for cards and `6px` for controls.
- **No drop shadows. No gradients.** Depth comes from 1px rules, tint and spacing.
- The menu bar is 64px tall; the scroll-progress bar sits beneath it.

## The plate system

Every image slot is a generative **plate** until a real photograph exists. Plates are SVG
symbols defined once per page and referenced with `<use>`, so there is no image request
and no missing-asset state.

| Symbol | Composition | Used for |
| --- | --- | --- |
| `plate-field` | Network of nodes and lines on navy | Clinic / hero figures (21:9, 16:9) |
| `plate-portrait` | Halftone field, focus rings, ground rule, plumb axis, datum bar | Member portraits and the home figure (4:5, 1:1) |
| `plate-dots` | Halftone with concentric rings and crosshair | Wall of Symbiosis spotlights (1:1) |
| `plate-arc` | Nested arcs over a gold baseline with survey rules | Elite build room (16:9) |
| `plate-mark` | Navy crosshair on white | Partner lockups (light tiles) |
| `plate-lost` | Broken concentric arcs with leader lines | 404 only (4:5) |

Rules:

- **Registration brackets are CSS, not SVG.** `signal.css` draws gold corner brackets on
  the plate wrapper. `preserveAspectRatio="slice"` would crop SVG-drawn marks at some
  aspect ratios, so marks never live inside the artwork.
- **Compose inside the safe zone.** Artwork is cropped differently at 21:9, 16:9, 4:5 and
  1:1. Keep nodes and focal points away from the edges; test every ratio you will ship.
- **Every plate is captioned** with its intended subject and `Awaiting photo`. The slot
  documents itself and the site never pretends an image exists.
- **Replacing a plate:** drop the photo in an `images/` folder and put an `<img>` inside
  the same wrapper. `:has(> img)` removes the plate chrome automatically.

## Copy in the design

- **Two-line cap** for body copy inside cards (`.clamp-2`). If a sentence needs more
  room, it belongs outside a card.
- Hero positioning statements and page ledes are allowed to run full length on phones;
  the clamp is a card rule, not a page rule.
- Gold is an accent. Never set a paragraph in gold on white, and never use gold as a
  large background.

## The ELITE sub-brand

`elite.html` is the exception, and it is deliberately isolated. It runs as a sub-site
with its own bar (`.ebar`) and footer (`.efoot`) — wordmark, section nav, theme toggle,
one `TCN ↗` link home — so its chrome never reads as the network's. Its palette, type
and components live in `elite.css`, every rule scoped to `body.elite` behind `--e-*`
tokens:

| Token | Hex | Role |
| --- | --- | --- |
| `--e-teal` | `#1E4E5F` | Teal Tether — cover, contact desk |
| `--e-teal-deep` | `#173F4D` | Hover / deeper panels |
| `--e-gold` | `#C89B3C` | Sovereign Gold — rules, monogram, large display |
| `--e-gold-ink` | `#7A5E22` | Gold **text on light**, 5.3:1 (dark: `#E9C77E`) |
| `--e-alabaster` | `#F6F4EF` | Light surface |
| `--e-obsidian` | `#111318` | The five-letters strip and the standard section |
| `--e-muted` | `#4A5568` | Slate Resolve — body copy |

Type: Cormorant Garamond 600 for display, Plus Jakarta Sans for body (the kit's Option
F1). Labels stay in the site mono face so the sub-brand still reads as part of TCN.

The page is ordered as `.e-cover` → `.e-letters` → `.e-essence` → `.e-brackets`
(`#what`, `#when`, `#who`) → `.e-pull` → `.e-standard` → `.e-contact` → `.efoot`. The
three brackets share one grid on wide screens and stack below 980px; the section nav
only marks a link current when exactly one target is in view, so side-by-side brackets
never claim the highlight.

Rules: gold under 5% of surface; never small gold text on a light ground. The
wordmark and E monogram are the kit's own artwork (`assets/elite/`), keyed off the Teal
Tether ground so they can sit on the brand field without a visible rectangle — never
retyped in a web font, never recoloured, never given a shadow. Two single-ink variants
exist for chrome: Obsidian for light surfaces, gold for dark (`wordmark-obsidian.png`,
`monogram-obsidian.png`). Clear space X equals the cap height; the monogram sits inside
the 62% circular-avatar safe zone. Buttons are scoped (`.btn--elite`,
`.btn--elite-outline`, `.btn--elite-ink`) so no other page can inherit them.

## Accessibility baseline

The site is built to meet **WCAG 2.1 AA**. Non-negotiables:

- Text contrast is checked, including gold labels (use `--gold-ink` on light).
- Every interactive element is keyboard reachable and has a visible `:focus-visible`
  outline; scrollable regions that overflow are focusable.
- Motion respects `prefers-reduced-motion`; animation is decorative and removable.
- `forced-colors` mode keeps the wordmark and controls legible.
- Print styles strip decoration and keep content.
- Decorative SVG is `aria-hidden="true"` with `focusable="false"`.

Verified state: axe-core reports **0 violations** on all nine documents at 1440px and
390px in both themes (governance is audited in light, unchanged), and there is no
horizontal overflow from 320px to 1920px. Watermark band text is hidden below 720px,
where it would otherwise become small, low-contrast type.

## Do / don't

| Do | Don't |
| --- | --- |
| Derive spacing and colour from tokens | Hard-code a new hex value |
| Use 1px rules and tint for separation | Add a shadow or gradient |
| Keep card copy to two lines | Let cards grow unevenly |
| Caption a placeholder and keep it honest | Use a stock photo of someone else’s team |
| Test all four plate crops | Approve a plate from one screenshot |