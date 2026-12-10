---
name: tuinmaximaal-web-design
description: Prototype Tuinmaximaal web pages, sections and components, moodboard first or on an accepted prototype, and iterate on feedback.
---

# Tuinmaximaal web design

[DESIGN.md](DESIGN.md) is the design system: read it first. Build every pattern a sheet covers from its block; the skill's `scripts/block.mjs` lists the blocks and prints the ones you name. Script paths are relative to this skill's folder.

**Workspace:** `prototypes/<slug>/` in the working folder, with `refs/` for reference screenshots and `shots/` for your own. In a git repo, list it in `.git/info/exclude`; on Claude Code web, commit it to the session branch, the only place a web session's files survive; the user cannot open files there, so screenshots in the chat are the review, with the branch named for the full file. When the working folder is the home folder, the Desktop or this skill's folder, ask where the workspace goes first.

**Interview** before anything new: numbered rounds, each question with your recommended answer (the brief itself needs none). Ask for screenshots or URLs the user likes and what they like in each: a reference lends structure, hierarchy and interaction; DESIGN.md gives the look. **Triage** the live page, each of its contents keep, move (to the menu or another page) or drop, and settle what a phone shows first. A new page or section gets a **moodboard**: read [MOODBOARD.md](MOODBOARD.md) before the first round; it ends on the **plan**. When the user hands you an accepted prototype, it is a **base**: read [BASE.md](BASE.md) before the first round. Done when the triage, the phone's first screen and any plan are settled, and you can predict the user's answer to your next question.

**Prototype** the plan as one composition of the picks, a variant for each "?" that differs only in that slot, and the **wildcard** `W`: the first screen rebuilt from the boards' wildcard, left out when the user says so. Without a moodboard, one variant unless the user asks for more. Write the registry first: `name` the structure and its reference, `tradeoff` what it gives up. Run the skill's `scripts/new-prototype.mjs` from the workspace; for a brief with a campaign, `--notification "<text>"` adds the orange bar above the header. Without a mood in the brief, each variant is *calm*: one focal point per section, photography carrying the weight, a card's copy within two lines. Interaction is a small vanilla script; React (`<script type="text/babel">`) only for heavy state, such as a configurator, or a base already in React.

**Stand-ins** fill every `[PLACEHOLDER: …]` slot of a block, so the user judges a high-fidelity page: copy shaped like the real product (titles, prices, dimensions, delivery times, reviews), generated where the shop has none. Images are photographs: an image slot takes the live shop's own photo of the requested product; with none, lay the block out without the image. Facts come from the live shop, the user or `tuinmaximaal-copy`'s `brand.md`; a guarantee or legal claim appears only when sourced. [examples/pdp.html](examples/pdp.html) is the bar: a product page built from the blocks, every slot filled; screenshot it rather than read it.

**Icons:** the block's own where a block has one, else MingCute (`-line`; `-fill` for an active or selected state), else Remix. Write `{{mingcute:truck-line size-5}}` in the variants file and `new-prototype.mjs` inlines it; `scripts/icons.mjs <word>` lists names in that order.

**Check** every build: the skill's `scripts/check-prototype.mjs` reads the markup; `scripts/shoot.mjs` screenshots each variant and runs axe, the console and the house-style rules (`--placement <selector>` for a repeated component). In a browser tool instead, inject `scripts/probe.js` and `scripts/placement.js` and call `probe()`. Click each primary action and rebuild a variant whose focal point isn't the task. Done when you have looked at every screenshot and each error is fixed or left for the hand-over.

**Next version:** feedback makes `-vN`: copy the last `.variants.html`, edit it and rebuild. The built file carries the whole theme and frame, so read and edit the variants file. When the user says the prototype has **drifted** from the moodboard, set each section beside its picked tile; rebuilding the differences is the next version.

**Hand-over:** every check error left; what you built outside the sheets; every invented stand-in value, label or navigation pattern; every Remix icon; every value the scales lack; picks you made for an absent user, with the reasons; after a base's move to `theme.css`, what looks different. Done when every one of these the run produced is named.
