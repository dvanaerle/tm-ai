# Moodboard

The moodboard finds a page's structure with the user: whole pages first, for the **idea** and the order, then the **slots** that idea leaves open, one section at a time. DESIGN.md fixes the look, so every board is about structure, hierarchy and interaction.

**Depth follows the scope:** a whole page runs both stages; one section runs only its section board; a component, or the next version of a base, runs none. Exploring with a base puts the base on the page board as one of the pages.

## 1. Jobs

For a whole page, one interview round settles its **jobs**: what the page must get done for the visitor. Come prepared: list what the live page holds now, each item with keep, move (to the menu or another page) or drop; propose three to five jobs it could take on, drawn from the brief and from what pages in other sectors do; ask which job leads and what a phone shows first. Done when the user has ranked the jobs. They head the page board, and every page on it answers at least one.

## 2. References

Find references per job, fresh each run: ask which other sector has the same job (choosing by situation: travel, furniture, cars), name candidate pages from what you know and from web search, and capture each live to see that it still does the job. A famous brand earns its place only by being the best at the job; at least half of every board comes from less obvious sites: smaller shops, other countries, award winners. The user's own references come first and always stay. Every board spans at least three sectors, holds at most one page from garden and outdoor-living retail (a home store's garden page counts as home retail), and at least one **wildcard**: an award-winning or experimental site, from the user, a gallery that responds (Awwwards refuses headless visits), or a winner you know. The live shop supplies content only.

The skill's `scripts/capture-ref.mjs <url> …`, run from the workspace, writes each page at 390 and 1440 into `refs/`, one slice per section, the section sequence in `refs/index.json`, and numbered contact sheets: judge the slices from the sheets. A page it reports as a bot wall gets replaced by another. Done when every job has pages captured and the mix holds.

## 3. Page board (v0)

Copy the skill's `assets/moodboard.html` as `<slug>-v0-pages.html` and keep its pages stage: the jobs on the cover, then 6–9 pages, each the phone capture, its desktop capture (`data-desktop`), its source, its sequence from the index, and its idea in one line as the caption. Open it in the user's browser (`start`, `open` or `xdg-open`). The user may answer with an idea and an order ("P1's order, P2's line-up after the hero") or only with what appeals; both are a pick. Done when the user has picked; when nothing appeals, build a new page board with other ideas.

## 4. Slot list and section boards (v0b), in the same turn

Write the pick as the **slot list** on the cover of `<slug>-v0-sections.html` (the template's sections stage): the idea and the pages it comes from, then every slot in page order, named by its job ("Choose by situation"), each **open**, **block** (a sheet covers it; name the block) or **fixed** (header, footer). Build one board for each open slot, three at most (more open slots: board the three that carry the idea, and let the rest follow their page): two or three bullets on what the slot has to do, photography among them where it carries the slot, and 6 tiles, mostly slices you already have, with the same mix as the page board, its wildcard included. Open it.

The user answers per slot, "A2 · B5 with B3's tabs · C: 1 or 4?", and may change the list in the same reply: add, merge or question a slot. Answer a question with your recommendation, update the list, and board a new open slot in the next round. Done when every open slot has a tile or a "?": that is the plan. With the user absent, pick yourself and give the reasons in the hand-over.

`shoot.mjs` and `check-prototype.mjs` are for prototypes; a moodboard gets a look at its own screenshot.
