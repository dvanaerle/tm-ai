---
name: tuinmaximaal-web-design
description: Prototype Tuinmaximaal web pages, sections and components in the design system, and iterate on feedback.
---

# Tuinmaximaal web design

[DESIGN.md](DESIGN.md) is the design system: read it first. Build every pattern a sheet covers from its block; the skill's `scripts/block.mjs` lists the blocks and prints the ones you name. Script paths are relative to this skill's folder.

**Workspace:** `prototypes/<slug>/` in the working folder, with `refs/` for reference screenshots and `shots/` for your own. In a git repo, list it in `.git/info/exclude`; on Claude Code web, commit it to the session branch, the only place a web session's files survive. When the working folder is the home folder, the Desktop or this skill's folder, ask where the workspace goes first.

**Interview** before anything new: numbered rounds, each question with your recommended answer, until you can predict the user's next answer. Settle the references first, then what stays from the live page and what a phone shows first. When the user hands you an accepted prototype, it is a **base**: read [BASE.md](BASE.md) before the first round.

**References** set the directions. Ask the user for screenshots or URLs of sections or components they like, competitors included, and what they like in each. Where the user has none, or a direction lacks one, research how strong sites solve the same component, starting at Coolblue, IKEA, Apple and Zonneplan. Screenshot the elements into `refs/`. Each direction takes a different reference's structure, hierarchy and interaction; DESIGN.md gives the look.

**Moodboard** before any build when the user is present: version `v0`, a variants file whose single registry entry holds a row per direction, its reference screenshots and two or three bullets on what it takes. The user's picks across rows make the plan.

**Prototype** three structurally distinct directions; one only when the user asks for one. Write the registry first: `name` the structure and its reference, `tradeoff` what it gives up. Run the skill's `scripts/new-prototype.mjs` from the workspace. Interaction is a small vanilla script; React (`<script type="text/babel">`) only for heavy state, such as a configurator, or a base already in React. Then **check** every build: the skill's `scripts/check-prototype.mjs` reads the markup; `scripts/shoot.mjs` renders each variant at 390 and 1440 into `shots/` and runs axe, the console and the house-style rules (`--placement <selector>` for a repeated component). In a browser tool instead, inject `scripts/probe.js` and `scripts/placement.js` and call `probe()`. Look at every screenshot, click each primary action, and rebuild a variant that echoes another or whose focal point isn't the task; fix each error, or name it in the hand-over. On Claude Code web the user cannot open the file: the screenshots in the chat are the review, with the branch named for the full file. Feedback makes the next version, `-vN`.

**Stand-ins** fill every `[PLACEHOLDER: …]` slot of a block, so the user judges a high-fidelity page: copy shaped like the real product (titles, prices, dimensions, delivery times, reviews), generated where the shop has none. An image slot takes the live shop's own photo; with none, lay the block out without the image. Facts come from the live shop, the user or `tuinmaximaal-copy`'s `brand.md`; a guarantee or legal claim appears only when sourced. `scripts/check-prototype.mjs` fails on every slot left. [examples/pdp.html](examples/pdp.html) is the bar: a product page built from the blocks, every slot filled; screenshot it rather than read it.

The hand-over lists what you built outside the sheets and every invented stand-in value.
