# Prototype: throwaway HTML that answers the brief's question

<!-- Adapted from mattpocock/skills (prototype, UI branch); the switcher keys follow emilkowalski/skills (prototype). See ../NOTICE.md. -->

The question decides the shape:

- **"What should this look like?"** Several variants on one page, with the switcher.
- **"Does this flow feel right?"** (a configurator step, filter logic, a checkout choice) One interactive page that shows its state after every action, with a few guided scenarios in the user's words. React 18 is fine here.
- **One direction asked for:** one version; the switcher stays hidden.

## Variants

- **Three by default, five at most**, each a distinct named direction inside the design system, different in structure: layout, hierarchy, where the action sits. Each starts from the brief, never from today's page plus the change. Colour and copy changes stay inside a variant; when two variants come out alike, rebuild one on a different structure.
- **The registry's `name`** is the direction's one-line name; the switcher and the hand-over show it.
- **In context.** Build inside the real shell (the build adds it) and, for a new section, the page it sits in. A populated page shows the problems an empty one hides.
- **The brief's Fixed items hold in every variant.**

## Design-system constraints

- Every value comes from [DESIGN.md](../DESIGN.md), and every pattern with a sheet comes from that sheet, `COMPONENT` marker included. List the blocks with `node scripts/block.mjs` and print the ones you need with `node scripts/block.mjs <marker>…`, or read `components/*.html` and `pages/*.html` directly; change content, placement and surrounding spacing.
- Optional choices start empty and paid extras unselected; the primary action follows the sheets.
- Product photos at up to 1600 px on the long side and about 300 KB each; without a photo, a labelled placeholder that keeps the crop. A live photo replaces `.image-placeholder` with an `<img>`.

## Build

Build from `BRIEF.md`; what the build needs and the brief lacks goes back to the user as a question.

Write `<name>-v1.variants.html`: the registry and one section per variant (the header of `scripts/new-prototype.mjs` shows the format), then `node scripts/new-prototype.mjs <name>-v1.variants.html`. It inlines the theme, the logo bar and the switcher; every change goes into the variants file, then rebuild. Your sections start at `<main>`; `--shell <breadcrumb>` swaps in the full header and footer, for a question about the shell only.

Without Node, fill `assets/prototype-skeleton.html` by hand: the theme from `assets/theme.css`, the logo from `assets/logo.svg`, the registry and the sections.

The switcher shows from two variants up: ←/→ or the number keys, and `?variant=B` keeps the choice across reloads.

## Files

Work in the feature's scratch folder (`.scratch/<feature>/` where the repo has one), the workspace's `tmp/prototypes/`, or the environment's output folder. In a Git checkout, confirm with `git check-ignore -q <path>`; when the path is tracked, use `tuinmaximaal-prototypes/` in the system temp folder. Next to the build: `BRIEF.md`, the variants source and, from the first feedback round on, the ledger ([iterate.md](iterate.md)).

## Hand over

Run [review.md](review.md) first. Then give the file or URL, each variant by its name in one line with its trade-off, the placeholders, and stop: the user picks or combines. "The header from B with the buy box from C" is the usual answer, and it starts the next round in [iterate.md](iterate.md).
