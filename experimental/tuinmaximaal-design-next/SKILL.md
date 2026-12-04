---
name: tuinmaximaal-design-next
description: Experimental rework of tuinmaximaal-design. Use only when the user names tuinmaximaal-design-next, for Tuinmaximaal or Gumax designs - web prototypes, emails, print, decks, bento sheets, reviews and new components.
---

# Tuinmaximaal design

Design for Tuinmaximaal and Gumax in four phases: **grill** until the brief is shared, **prototype** what answers its question, **review** the screenshots before delivering, and **promote** what the user accepts into the design system.

## Sources of truth

- **[DESIGN.md](DESIGN.md)** decides how things look: tokens in the front matter, rules in the prose. Read the prose before designing.
- **Sheets** (`components/*.html`, `pages/*.html`) hold the markup of every pattern, each block under its `COMPONENT` marker.
- **[PRODUCT.md](PRODUCT.md)** decides what exists: purchase path, catalogue, configurator, the proof the shop has.
- **Brand facts** (showrooms, USPs, guarantees) come from the `tuinmaximaal-copy` skill when installed; otherwise ask in the grill.

Every fact on a design has one of these sources, the user, or the live shop; a missing one is a visible `[PLACEHOLDER: …]`. Each page has one focal point, and each block answers one buyer question.

## A new design

1. **Grill** with [grill.md](references/grill.md). Done when the user confirms `BRIEF.md`.
2. **Build** the output:
   - web: [prototype.md](references/prototype.md); a product page adds [pdp.md](references/pdp.md);
   - [email](references/email.md), [print](references/print.md), [deck](references/deck.md) or [bento](references/bento/bento.md): that reference.
3. **Review** with [review.md](references/review.md) for web, or the output's own check, before every delivery.

## Other jobs

- **Feedback on a design:** [iterate.md](references/iterate.md), from the previous version's source. If only the built file survives, rebuild the source and say so.
- **Add a component, or a block was accepted as reusable:** [promote.md](references/promote.md); also when Figma changes a component.
- **Audit an existing page, screenshot or snippet:** [audit.md](references/audit.md).

## Delivery

Deliver the self-contained HTML as an artifact or file; where the output is native to the environment, include the HTML as source. Put files, decisions, open questions and the invitation for feedback before the final line. Close with `Not checked here: <skipped checks and fallbacks, or none>`.
