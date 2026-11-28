# Documentation

This folder explains **how TCN decides, writes, designs and ships** the website and the
content around it. It is the process counterpart to the code: if `styles.css` and
`signal.css` are the source of truth for *what the site is*, these documents are the
source of truth for *how we change it*.

The brand assets themselves (logos, the 4-page brand kit, approved about copy) live in
the separate `documentation/` repository. This folder does not duplicate them.

## Read this first

| Document | Answers |
| --- | --- |
| [Design system](design-system.md) | Palette, type, plates, layout rules, accessibility baselines. |
| [Content playbook](content-playbook.md) | How an idea becomes a published piece — classify, research, angle, hook, format, review, learn. |
| [Copy standards](copy-standards.md) | How we write and score copy: decision-first, evidence rule, page and social frameworks, rubric. |
| [Release process](release-process.md) | The check → publish → verify routine used for every change. |
| [2026 expansion plan](plan-2026-expansion.md) | The agreed scope for themes, the new pages, the form and the walls. |
| [Legal drafts](legal/README.md) | MOU, speaker agreement and mutual NDA. `[DRAFT FOR LEGAL COUNSEL REVIEW]`; placeholders stay bracketed. |

## The two rules that sit above everything

1. **Nothing is invented.** No names, photographs, partners, metrics, testimonials,
   discounts or results are made up to make a page look finished. Unknowns stay `TBD`
   and the UI is designed to make `TBD` look deliberate, not broken.
2. **The constraints are not negotiable.** The fixed palette, “no shadows, no
   gradients”, the two-line card cap and the logo clear-space rule apply to every page
   and every new component.

## How the playbooks are used

The team's **Advegen Method** and **Advertising Copywriting** playbooks were written for
paid social and search work. This site is not an ad campaign, so the playbooks are
adapted rather than copied:

- the Method's decision pipeline becomes the **content playbook** for social posts,
  spotlights and page copy;
- the Copywriting Playbook's evidence rule, decision-first principle and page-level
  frameworks become the **copy standards**;
- both feed the **review checklist** that every page passes before release.

Where a playbook rule assumes ad-platform mechanics (headline character limits, CTR
observation tables), it is mapped to the website equivalent and labelled as such. The
original playbooks remain the reference for paid campaigns.

## Keeping docs honest

- Process changes: edit the relevant file here in the same commit as the change.
- Design token changes: update `styles.css` first, then [design-system.md](design-system.md).
- Copy changes: check [copy-standards.md](copy-standards.md) and the `TBD` rule.
- Anything unverified is described as unverified. No placeholder numbers.