---
name: tuinmaximaal-web-design
description: Design Tuinmaximaal web pages, sections and components in the design system. Use for new web designs and prototypes, and feedback rounds on them.
---

# Tuinmaximaal web design

## Start here

- **A new page, section or component:** settle what to build with [the interview](references/interview.md), then build.
- **Feedback on a prototype:** build the next version from its variants file as `-vN`, the previous one untouched.

## Sources of truth

- **[DESIGN.md](DESIGN.md)** decides how things look: tokens in the front matter, rules in the prose. Read the prose before building.
- **Sheets** (`components/*.html`, `pages/*.html`) hold the markup of every pattern, each block under its `COMPONENT` marker, with its use rule.
- **[What the shop has](#what-the-shop-has)**, below, decides what a design can show.
- **Brand facts** (showrooms, USPs, guarantees, service hours) come from the `tuinmaximaal-copy` skill's `references/brand.md` when installed; otherwise ask.

Every fact on a design comes from one of these sources, the user or the live shop; a missing one is a visible `[PLACEHOLDER: …]`.

## What the shop has

- **Proof:** the shop score from Klantenvertellen, specs, guarantee, manuals, information and assembly videos, the samplepakket (no colour samples) and the showrooms. There are no reviews per product: review cards show shop reviews.
- **The shell:** the header carries the shop score; the footer carries the showrooms, payment and service. A block that repeats them is redundant.
- **Facts are never invented.** An idea that needs implementation (new Akeneo attributes, a configurable product, a block filled by hand per product, theme work) is allowed in a design; the delivery flags it as Akeneo, CMS or theme work.

## Build

- **Three directions by default, five at most**, each a distinct take inside the design system: a different layout, hierarchy or place for the action, not a recolour. Each starts from the plan, never from today's page plus the change. One direction asked for: one version. A flow question (a configurator step, filter logic) gets one interactive page that shows its state after every action; React 18 is fine there.
- **Blocks from the sheets.** `node scripts/block.mjs` lists every block with its use; `node scripts/block.mjs <marker>…` prints the ones you need. Paste a block whole, marker included, and change its content, placement and the spacing around it. Every other value is a DESIGN.md token or theme class.
- **Content:** optional choices start empty and paid extras unselected. Product photos at up to 1600 px on the long side and about 300 KB; without a photo, a labelled `.image-placeholder` that keeps the crop.
- **The file:** `<name>-v1.variants.html` holds the confirmed plan in a `<!-- PLAN: … -->` comment, the registry (each variant's `name` is its direction in one line, `tradeoff` what it gives up) and one section per variant, starting at `<main>`; the header of `scripts/new-prototype.mjs` shows the format. Run `node scripts/new-prototype.mjs <name>-v1.variants.html` to inline the theme, the logo bar and the switcher; change the variants file and rebuild, never the output. `--shell <breadcrumb>` adds the full header and footer, for a question about the shell only. Without Node, fill `assets/prototype-skeleton.html` by hand.
- **Where:** the feature's scratch folder (`.scratch/<feature>/` where the repo has one), the workspace's `tmp/prototypes/`, or the environment's output folder. In a Git checkout, confirm with `git check-ignore -q <path>`; when the path is tracked, use `tuinmaximaal-prototypes/` in the system temp folder.

## Delivery

Deliver the built HTML as an artifact or file. Name each variant with its trade-off, list the placeholders, and name the work beyond the design: Akeneo or CMS work, and theme work (the prototype-only classes each used sheet's header lists, and values DESIGN.md → Layout → Missing values flags). Then stop: the user picks or combines, and that starts the next version.
