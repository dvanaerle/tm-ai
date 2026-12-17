# The Prototype job

**Workspace:** `prototypes/<slug>/` in the working folder; run the scripts from there. In a git repo, list it in `.git/info/exclude`; on Claude Code web, commit it to the session branch, the only place a web session's files survive; the user cannot open files there, so screenshots in the chat are the review, with the branch named for the full file. When the working folder is the home folder, the Desktop or this skill's folder, ask where the workspace goes first.

## Interview

Before anything new, numbered rounds, each question with your recommended answer (the brief itself needs none). Ask for screenshots or URLs the user likes and what they like in each: a reference lends structure, hierarchy and interaction; DESIGN.md gives the look. **Triage** the live page: each of its contents gets its fate, and you settle what a phone shows first.

- A new page or section gets a **moodboard**, reference boards the user picks from until the **plan** is settled: read [moodboard.md](moodboard.md) before the first round.
- An accepted prototype the user hands you is a **base**: read [Base](#base) before the first round.

Done when the triage, the phone's first screen and any plan are settled, and you can predict the user's answer to your next question.

## Build

One variant unless the user asks for more; after a moodboard, the variants its plan sets ([moodboard.md](moodboard.md) → 5. Prototype). Write the registry first: `name` the structure and its reference; `tradeoff` what it gives up and each UX decision with the principle that decided it. Build with `scripts/new-prototype.mjs`; for a brief with a campaign, `--notification "<text>"` adds the orange bar above the header. Without a mood in the brief, each variant is *calm*: one focal point per section, photography carrying the weight, a card's copy within two lines. Interaction is a small vanilla script; React (`<script type="text/babel">`) only for heavy state, such as a configurator, or a base already in React.

**Stand-ins** fill every `[PLACEHOLDER: …]` slot of a block, so the user judges a high-fidelity page: copy shaped like the real product (titles, prices, dimensions, delivery times, reviews), generated where the shop has none. Images are photographs: an image slot takes the live shop's own photo of the requested product; with none, lay the block out without the image. Facts come from the live shop, the user or `tuinmaximaal-copy`'s `brand.md`; a guarantee or legal claim appears only when sourced.

**The bar** is the accepted pages in `examples/`, built from the blocks with every slot filled: [home.html](../examples/home.html) (the homepage), [plp.html](../examples/plp.html) (a category page led by its product lines, one variant per sub-page) and [pdp.html](../examples/pdp.html) (a product page). Before the first build, screenshot the one closest to the page rather than read it. A section the plan takes from a reference starts from the closest block of `pages/home.html`, `pages/plp.html` or `pages/pdp.html`: the reference lends its structure, the block the house style.

**Icons:** the block's own where a block has one, else MingCute (`-line`; `-fill` for an active or selected state), else Remix. Write `{{mingcute:truck-line size-5}}` in the variants file and `new-prototype.mjs` inlines it; `scripts/icons.mjs <word>` lists names in that order.

## Check

Every build: `scripts/check-prototype.mjs` reads the markup; `scripts/shoot.mjs` screenshots each variant and runs the browser checks (`--placement <selector>` for a repeated component). In a browser tool instead, inject `scripts/probe.js` and `scripts/placement.js` and call `probe()`. Click each primary action: each variant's focal point is the task, or the variant is rebuilt. Done when you have looked at every screenshot, every element on it has its fate, and each error is fixed or left for the hand-over.

## Hand-over

Every check error left; every tension; each interactive element's states (empty, loading, error) or "none"; what you built outside the sheets; every invented stand-in value, label or navigation pattern; every Remix icon; picks you made for an absent user, with the reasons. Done when every one of these the run produced, and every item a reference you read sends to the hand-over, is named.

## Next version

Feedback makes `-vN`: copy the last `.variants.html`, edit it and rebuild; the built file carries the whole theme and frame, so read and edit the variants file. When the user says the prototype has **drifted** from the moodboard, set each section beside its picked tile and rebuild the differences: done when every section has its tile's structure.

## Base

The interview's first question: iterate on the base, or explore with it as one reference.

- **Iterate**, recommended when the user names a specific change: the base's next version, straight from the interview; its structure stays and only what the user asked for changes. Triage the base's contents instead of the live page's.
- **Explore**, recommended when the question is open: the moodboard runs with the base as one of the pages on its page board.

Either way, the first build rebuilds the base as a variants file. A base on an older theme (the Tailwind v3 CDN with a `tailwind.config` script) moves to `theme.css` and the blocks in that rebuild; what looks different after the move goes in the hand-over. Done when the rebuild's screenshot matches the base section for section, or each difference is in the hand-over.
