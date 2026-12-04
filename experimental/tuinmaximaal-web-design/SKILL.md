---
name: tuinmaximaal-web-design
description: Design Tuinmaximaal web pages, sections and components in the design system. Use for new web designs and prototypes, feedback rounds and hand-offs.
---

# Tuinmaximaal web design

## Sources of truth

- **[DESIGN.md](DESIGN.md)** decides how things look: tokens in the front matter, rules in the prose. Read the prose before designing.
- **Sheets** (`components/*.html`, `pages/*.html`) hold the markup of every pattern, each block under its `COMPONENT` marker, with its use rule.
- **[What the shop has](#what-the-shop-has)**, below, decides what a design can show.
- **Brand facts** (showrooms, USPs, guarantees, service hours) come from the `tuinmaximaal-copy` skill's `references/brand.md` when installed; otherwise ask in the grill.

Every fact on a design comes from one of these sources, the user or the live shop; a missing one is a visible `[PLACEHOLDER: …]`.

## What the shop has

- **Proof:** the shop score from Klantenvertellen, specs, guarantee, manuals, information and assembly videos, the samplepakket (no colour samples) and the showrooms. There are no reviews per product: review cards show shop reviews.
- **The shell:** the header carries the shop score; the footer carries the showrooms, payment and service. A block that repeats them is redundant.
- **Facts are never invented.** An idea that needs implementation (new Akeneo attributes, a configurable product, a block filled by hand per product, theme work) is allowed in a design; the hand-off flags it as Akeneo, CMS or theme work.

## Start here

- **A new page, section or component:** [grill.md](references/grill.md).
- **Feedback on a design:** [iterate.md](references/iterate.md), from the previous version's source. If only the built file survives, rebuild the source and say so.
- **The user accepts a design:** [iterate.md → Hand-off](references/iterate.md#hand-off).

## Delivery

Deliver the self-contained HTML as an artifact or file, and as source where the environment renders it natively. The hand-over gives the files, what the step reports ([prototype.md → Hand over](references/prototype.md#hand-over), [iterate.md → Each round](references/iterate.md#each-round)), the placeholders, what the review found and fixed, and the open questions; the last line is always `Not checked here: <skipped checks and fallbacks, or none>`.
