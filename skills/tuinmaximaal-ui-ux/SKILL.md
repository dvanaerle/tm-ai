---
name: tuinmaximaal-ui-ux
description: "Tuinmaximaal UI and UX: page, section and component prototypes from the shop's design system and component sheets, kept simple by a UX filter, and reviews of existing pages. Use for a new design or redesign (a moodboard first for a page or section), building on an accepted prototype, a feedback round, a UX decision, or reviewing or simplifying a page."
---

# Tuinmaximaal UI and UX

[DESIGN.md](DESIGN.md) decides the look: read its prose first, from the `# Tuinmaximaal design system` heading. The generated front matter above it is the token list: look a value up there when the prose and the blocks don't name it. Build every pattern a sheet covers from its block: `scripts/block.mjs` lists the blocks and prints the ones you name. `scripts/` and `assets/` paths are in this skill's folder.

[references/ux.md](references/ux.md) decides the behaviour: eight principles, each over the sub-principles that put it to work on a shop page. Read it in full before the first interview round of a new page or section and before a review; a feedback round or a quick check opens the sections it touches.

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

## Jobs

- **Prototype**, a new design, a redesign, a base or a feedback round: the sections below.
- **Review**, an existing page or prototype to audit or simplify: follow [references/review.md](references/review.md).
- **Quick check**, one element or UX decision: run it through the filter and the ux.md sections it touches; a decision with more than one reasonable answer gets its options, the principles pulling each way, and your choice. Done when you have answered in a few lines with its fate, your choice where there was one, and each finding in review.md's shape.

## Prototype

**Workspace:** `prototypes/<slug>/` in the working folder; run the scripts from there. In a git repo, list it in `.git/info/exclude`; on Claude Code web, commit it to the session branch, the only place a web session's files survive; the user cannot open files there, so screenshots in the chat are the review, with the branch named for the full file. When the working folder is the home folder, the Desktop or this skill's folder, ask where the workspace goes first.

**Interview** before anything new: numbered rounds, each question with your recommended answer (the brief itself needs none). Ask for screenshots or URLs the user likes and what they like in each: a reference lends structure, hierarchy and interaction; DESIGN.md gives the look. **Triage** the live page through the filter, each of its contents visible, one step away, on another page or out, and settle what a phone shows first. A new page or section gets a **moodboard**, reference boards the user picks from until the **plan** is settled: read [MOODBOARD.md](MOODBOARD.md) before the first round. When the user hands you an accepted prototype, it is a **base**: read [BASE.md](BASE.md), the iterate-or-explore question and the rebuild, before the first round. Done when the triage, the phone's first screen and any plan are settled, and you can predict the user's answer to your next question.

**Prototype** one variant unless the user asks for more; after a moodboard, the variants its plan sets ([MOODBOARD.md](MOODBOARD.md) step 5). Write the registry first: `name` the structure and its reference; `tradeoff` what it gives up and, for each UX decision with more than one reasonable answer (inline or in a dialog, visible or one step away), the choice and the principle that decided it. Build with `scripts/new-prototype.mjs`; for a brief with a campaign, `--notification "<text>"` adds the orange bar above the header. Without a mood in the brief, each variant is *calm*: one focal point per section, photography carrying the weight, a card's copy within two lines. Interaction is a small vanilla script; React (`<script type="text/babel">`) only for heavy state, such as a configurator, or a base already in React.

**Stand-ins** fill every `[PLACEHOLDER: …]` slot of a block, so the user judges a high-fidelity page: copy shaped like the real product (titles, prices, dimensions, delivery times, reviews), generated where the shop has none. Images are photographs: an image slot takes the live shop's own photo of the requested product; with none, lay the block out without the image. Facts come from the live shop, the user or `tuinmaximaal-copy`'s `brand.md`; a guarantee or legal claim appears only when sourced. [examples/pdp.html](examples/pdp.html) is the bar: a product page built from the blocks, every slot filled; screenshot it rather than read it.

**Icons:** the block's own where a block has one, else MingCute (`-line`; `-fill` for an active or selected state), else Remix. Write `{{mingcute:truck-line size-5}}` in the variants file and `new-prototype.mjs` inlines it; `scripts/icons.mjs <word>` lists names in that order.

**Check** every build: `scripts/check-prototype.mjs` reads the markup; `scripts/shoot.mjs` screenshots each variant and runs the browser checks (`--placement <selector>` for a repeated component). In a browser tool instead, inject `scripts/probe.js` and `scripts/placement.js` and call `probe()`. Click each primary action: each variant's focal point is the task, or the variant is rebuilt. Done when you have looked at every screenshot, every element on it has its fate, and each error is fixed or left for the hand-over.

**Next version:** feedback makes `-vN`: copy the last `.variants.html`, edit it and rebuild. The built file carries the whole theme and frame, so read and edit the variants file. When the user says the prototype has **drifted** from the moodboard, set each section beside its picked tile and rebuild the differences: done when every section has its tile's structure.

**Hand-over:** every check error left; every tension; each interactive element's states (empty, loading, error) or "none"; what you built outside the sheets; every invented stand-in value, label or navigation pattern; every Remix icon; picks you made for an absent user, with the reasons. Done when every one of these the run produced, and every item a reference you read sends to the hand-over, is named.
