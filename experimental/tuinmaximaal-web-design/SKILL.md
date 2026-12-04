---
name: tuinmaximaal-web-design
description: Prototype Tuinmaximaal web pages, sections and components in the design system, and iterate on feedback.
---

# Tuinmaximaal web design

[DESIGN.md](DESIGN.md) is the design system: read it first. Build every pattern that has a sheet from its block, pasted whole: `node scripts/block.mjs` lists the blocks, `node scripts/block.mjs <marker>…` prints them.

**Interview** before anything new. Open with your reading in one sentence, then ask numbered rounds, each question with your recommended answer, until you can predict the user's next answer. Settle the question the prototype answers, for whom, what stays from the live page, examples, the directions, what a phone shows first and the longest German string. The confirmed plan goes in the variants file's `PLAN` comment.

**Prototype** three structurally distinct directions, each named with its trade-off; one only when the user asks for one. Build with `node scripts/new-prototype.mjs` in a git-ignored scratch folder. Feedback makes the next version, `-vN`, from the variants file.

**Sourced facts only:** from the user, the live shop or `tuinmaximaal-copy`'s `brand.md`; a gap is a visible `[PLACEHOLDER: …]`. The shop has the Klantenvertellen shop score (no reviews per product), specs, guarantee, manuals, videos, the samplepakket (no colour samples) and showrooms. The header carries the score and the footer the showrooms, payment and service, so a block repeating them is redundant. Optional choices start empty and paid extras unselected.

**Flag** in the hand-over the placeholders and the work beyond the design: Akeneo, CMS, or theme (each used sheet's prototype-only classes, and values DESIGN.md flags as missing).
