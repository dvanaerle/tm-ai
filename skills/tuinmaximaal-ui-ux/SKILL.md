---
name: tuinmaximaal-ui-ux
description: "Tuinmaximaal web UI and UX: prototypes of pages, sections and components from the shop's design system, and UX reviews. Use for a new design or redesign of a page, section or block, building on an accepted prototype, a feedback round, a UX decision, or reviewing, auditing or simplifying a page, screenshot or block."
---

# Tuinmaximaal UI and UX

[DESIGN.md](DESIGN.md) decides the look: read its prose first, from the `# Tuinmaximaal design system` heading. The generated front matter above it is the token list: look a value up there when the prose and the blocks don't name it. Build every pattern a component sheet (`components/*.html`, `pages/*.html`) covers from its block: `scripts/block.mjs` lists the blocks and prints the ones you name. `scripts/` and `assets/` paths are in this skill's folder.

[references/ux.md](references/ux.md) decides the behaviour. Read it in full before the first interview round of a new page or section and before a review; a feedback round or a quick check opens the sections it touches.

## The simplicity filter

Every element (section, block, control, label, line of copy) earns its place. Run each through the filter at triage, in each variant you build and on each screenshot you check. Simplicity isn't minimalism: what matters stays close by, the rest falls away.

**Fate**, whether and where it appears:

1. *Keep focused*: an element serving neither the page's job nor a visitor's need on this page is **out**.
2. *Include just what's necessary*: frequent and important is **visible** beside its content; occasional is **one step away** (a disclosure, tab, drawer or the menu); rare moves to another page. A need placed further away than its frequency is a finding, as clutter is. When you can't tell how often visitors need it, ask the user.

**Form**, for what stays; each "no" is a finding with its fix:

3. *Be concise*: exactly the words it needs, worded by `tuinmaximaal-copy`.
4. *Establish hierarchy*: one primary thing per section, the rest clearly secondary.
5. *Keep it consistent*: it looks and behaves as its kind does across the shop, from its block where a sheet covers it.

**Floors** hold under every choice: text contrast 4.5:1 (3:1 for large text), targets 24 px at least and 44 px on touch, text that survives 200 % zoom, a keyboard path to every action. Where a DESIGN.md brand rule sits below a floor (the lighter-green primary button, the orange highlight), the brand rule stands and the hand-over or report records it as a **tension**.

A **UX decision** has more than one reasonable answer (inline or in a dialog, visible or one step away): name the principles pulling each way, then choose.

## Jobs

- **Prototype**, a new design, a redesign, an accepted prototype to build on or a feedback round: follow [references/prototype.md](references/prototype.md).
- **Review**, an existing page, prototype or block to audit or simplify: follow [references/review.md](references/review.md).
- **Quick check**, one element or UX decision: run it through the filter and the ux.md sections it touches. Done when you have answered in a few lines with its fate, the decision's options and your choice where there was one, and each finding in [review.md's shape](references/review.md#findings).
