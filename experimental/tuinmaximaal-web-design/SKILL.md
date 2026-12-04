---
name: tuinmaximaal-web-design
description: Design Tuinmaximaal or Gumax web pages, sections and components in the house system. Use for new web designs and prototypes, feedback rounds, design audits of existing pages, hand-offs and new components; also emails, decks and bento sheets.
---

# Tuinmaximaal web design

Design for Tuinmaximaal and Gumax. Start each job at its entry below; every reference ends by naming the next one.

## Sources of truth

- **[DESIGN.md](DESIGN.md)** decides how things look: tokens in the front matter, rules in the prose. Read the prose before designing.
- **Sheets** (`components/*.html`, `pages/*.html`) hold the markup of every pattern, each block under its `COMPONENT` marker.
- **[PRODUCT.md](PRODUCT.md)** decides what exists: purchase path, catalogue, configurator, the proof the shop has.
- **Brand facts** (showrooms, USPs, guarantees, service hours) come from the `tuinmaximaal-copy` skill's `references/brand.md` when installed; otherwise ask in the grill.

Every fact on a design comes from one of these sources, the user or the live shop; a missing one is a visible `[PLACEHOLDER: …]`.

## Start here

- **A new design** (web, email, deck or bento): [grill.md](references/grill.md).
- **Feedback on a design:** [iterate.md](references/iterate.md), from the previous version's source. If only the built file survives, rebuild the source and say so.
- **Audit an existing page, screenshot or snippet:** [audit.md](references/audit.md).
- **The user accepts a design, or asks to add a component:** [promote.md](references/promote.md).

## Delivery

Deliver the self-contained HTML as an artifact or file, and as source where the environment renders it natively. Files, decisions and open questions come first; the last line is always `Not checked here: <skipped checks and fallbacks, or none>`.
