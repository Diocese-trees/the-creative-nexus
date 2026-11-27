# Design system

The site is one design system applied to five pages plus a preserved governance
document. Tokens are declared once in `styles.css` under `:root`; everything else reads
from them. This page documents the rules so new work stays inside them.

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

## Accessibility baseline

The site is built to meet **WCAG 2.1 AA**. Non-negotiables:

- Text contrast is checked, including gold labels (use `--gold-ink` on light).
- Every interactive element is keyboard reachable and has a visible `:focus-visible`
  outline; scrollable regions that overflow are focusable.
- Motion respects `prefers-reduced-motion`; animation is decorative and removable.
- `forced-colors` mode keeps the wordmark and controls legible.
- Print styles strip decoration and keep content.
- Decorative SVG is `aria-hidden="true"` with `focusable="false"`.

Verified state: axe-core reports **0 violations** on all six documents at 1440px and
390px, and there is no horizontal overflow from 320px to 1920px.

## Do / don't

| Do | Don't |
| --- | --- |
| Derive spacing and colour from tokens | Hard-code a new hex value |
| Use 1px rules and tint for separation | Add a shadow or gradient |
| Keep card copy to two lines | Let cards grow unevenly |
| Caption a placeholder and keep it honest | Use a stock photo of someone else’s team |
| Test all four plate crops | Approve a plate from one screenshot |