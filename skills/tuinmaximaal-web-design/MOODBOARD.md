# Moodboard

The moodboard finds a page's structure with the user: whole pages first, for the **idea** and the order, then the **slots** that idea leaves open, one section at a time.

**Depth follows the scope:** a whole page runs every step; one section skips steps 1 and 3, its job is the brief's and its slot list that one slot. A moodboard's check is a look at its own screenshot; `shoot.mjs` and `check-prototype.mjs` are for prototypes.

**Opening a board:** a chat's file viewer (claude.ai, ChatGPT) shows the HTML file alone, without its `refs/`, so in a chat run `scripts/pack-board.mjs <board>` before you hand it over: it puts the images inside the file. Edit a board before you pack it.

## 1. Jobs

For a whole page, one interview round settles its **jobs**: what the page must get done for the visitor. Bring the live page's contents with your triage of each, and three to five jobs it could take on, drawn from the brief and from pages in other sectors; ask which job leads. Done when the user has ranked the jobs.

## 2. References

Find references per job, fresh each run: ask which other sector has the same job (choosing by situation: travel, furniture, cars), name candidate pages from what you know and from web search, and capture each live to see that it still does the job. The user's own references, screenshots included and whenever they arrive, come first and always stay: a page on the page board, a section on its slot's board. The live shop supplies content only.

Every board keeps the **mix**: at least three sectors; at most one page from garden and outdoor-living retail (a home store's garden page counts as home retail); at least half from less obvious sites (smaller shops, other countries, award winners), a famous brand earning its place only by being the best at the job; and at least one **wildcard**, an award-winning or experimental site, from the user, a gallery that responds, or a winner you know.

`scripts/capture-ref.mjs <url> …` captures each page into `refs/`, sliced per section, with its section sequence in `index.json` and contact sheets of the slices: judge the slices from the sheets. Replace a page it reports as a bot wall. Done when every job has pages captured, every page answers a job, and the mix holds.

## 3. Page board (v0)

Copy `assets/moodboard.html` as `<slug>-v0-pages.html`, keep its pages stage and fill 6–9 pages: the phone capture, the desktop capture (`data-desktop`), the source, the sequence from the index, and the page's idea in one line as its caption. Open it in the user's browser. An idea and an order ("P1's order, P2's line-up after the hero") is a **pick**, and so is only what appeals. Done when the user has picked; when nothing appeals, build a new page board with other ideas.

## 4. Slot list and section boards (v0b), in the same turn

Write the pick as the **slot list** in your message: the idea and the pages it comes from, then every slot in page order, named by its job ("Choose by situation"), each **open**, **block** (a sheet covers it; name the block) or **fixed** (header, footer). Copy `assets/moodboard.html` as `<slug>-v0-sections.html`, keep its sections stage and give each open slot a board, three at most (with more, board the three that carry the idea and let the rest follow their page): two or three bullets on what the slot has to do, photography among them where it carries the slot, and 6 tiles, mostly slices you already have, in the mix. Open it.

The user picks per slot, "A2 · B5 with B3's tabs · C: 1 or 4?", and may add, merge or question a slot in the same reply; update the list, and board a new open slot in the next round. Done when every open slot has a tile or a "?": that is the plan. With the user absent, pick yourself.

## 5. Prototype

The plan's prototype is one composition of the picks, a variant for each "?" that differs only in that slot, and the wildcard variant `W`: the first screen rebuilt from the boards' wildcard, left out when the user says so. Done when each variant's registry `name` names the picked tiles it is built from.
