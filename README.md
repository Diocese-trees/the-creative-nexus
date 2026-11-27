# The Creative Nexus — Website

The public web experience for **The Creative Nexus (TCN)**, a creative, branding, and networking
ecosystem based in Karachi, Pakistan.

This repository contains the TCN Policy & Governance site: a single, self-contained, print-ready
HTML document that presents the ecosystem's vision, mission, the WH questions framework, lineup,
mascots, the nine philosophies, rules and law, roadmap, tiers, hubs, and partners.

## About TCN

The Synapse is activated at Creative Nexus.

Where others say, "Pay us for promos and ads," we say: *you don't need to pay us a single cent of
your hard-earned money. Just give us your brand.*

Built on one belief: **talented people don't lack talent — they lack visibility.** The right
platform, the right people, and the right mentors.

- **Mission:** help talent get the recognition they need to become self-sufficient professionals.
- **Vision:** support budding startups, SMEs and other verticals to become self-independent.
- **For you:** become a personal brand, build your rapport, start meaningful conversations, find
  your social tribe.
- **Motto:** Say goodbye to gatekeepers. Stay connected to be promoted.

Full copy, plus short bio variants: [`documentation/community/about.md`](documentation/community/about.md).

| Platform | Link |
| --- | --- |
| Instagram | https://www.instagram.com/tcncreativenexus/ |
| LinkedIn | https://www.linkedin.com/showcase/tcnthecreativenexus/ |

```
the-creative-nexus/
├── index.html          # The Governance & Policy site (self-contained)
├── README.md
└── documentation/      # Separate repo — brand kit & standards (see below)
```

## Stack

Plain HTML, CSS, and a small amount of vanilla JavaScript in `index.html`. No build step, no
dependencies to install. Fonts are loaded from Google Fonts (Michroma, Plus Jakarta Sans,
JetBrains Mono) with system fallbacks.

## Run locally

```bash
open index.html          # macOS
xdg-open index.html      # Linux
# or serve it:
python3 -m http.server 8080
```

## Deploy

The site is static, so any static host works. For GitHub Pages:

1. Push this repository to GitHub.
2. Settings → Pages → Source: `Deploy from a branch` → `main` / `/ (root)`.
3. The site publishes at `https://<org>.github.io/the-creative-nexus/`.

## Brand

All colour, type, and logo usage follows the official **TCN Brand Kit**, which lives in the
sibling `documentation` repository (see [`documentation/README.md`](documentation/README.md)).

Core tokens used across the site:

| Token | Value | Role |
| --- | --- | --- |
| TCN Midnight Navy | `#13294B` | Primary ground, headlines, reverse surfaces |
| TCN Nexus Gold | `#C59636` | Focal dot, section numbers, rules, highlights |
| Pure White | `#FFFFFF` | Dominant canvas, reverse wordmark |
| Soft Slate Tint | `#F4F6F9` | Light panels, alternating rows |
| Warm Gold Tint | `#FAF6EC` | Accent panels |
| Slate Charcoal | `#222B35` | Body copy and footers |

> Create together. Build identity. Connect people.

## License

© The Creative Nexus. All rights reserved.
