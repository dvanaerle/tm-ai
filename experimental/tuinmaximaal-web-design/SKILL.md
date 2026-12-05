---
name: tuinmaximaal-web-design
description: Prototype Tuinmaximaal web pages, sections and components in the design system, and iterate on feedback.
---

# Tuinmaximaal web design

[DESIGN.md](DESIGN.md) is the design system: read it first. Build every pattern that has a sheet from its block, pasted whole: `node scripts/block.mjs` lists the blocks, `node scripts/block.mjs <marker>…` prints them.

**Interview** before anything new. Open with your reading in one sentence, then ask numbered rounds, each question with your recommended answer, until you can predict the user's next answer. The first round asks for references; later rounds settle what stays from the live page and what a phone shows first.

**References** set the directions. The user's come first: screenshots or URLs of sections or components they like, from any site, competitors included, and what they like in each. Where the user has none, or a direction lacks one, research how strong sites solve the same component, starting at Coolblue, IKEA, Apple and Zonneplan. Screenshot the elements into a git-ignored scratch folder. Each of the three directions takes a different reference's structure, hierarchy and interaction; DESIGN.md gives the look.

**Moodboard** before any build when the user is present: version `v0`, a one-entry variants file with a row per direction, its reference screenshots and two or three bullets on what it takes. The user's picks across rows make the plan, kept in the variants file's `PLAN` comment.

**Prototype** three structurally distinct directions; one only when the user asks for one. Write the registry first: `name` the structure and its reference, `tradeoff` what it gives up. Build with `node scripts/new-prototype.mjs` in that folder. Then screenshot each variant at 390 and 1440, click its primary action, and rebuild a variant that echoes another or whose focal point isn't the task. Feedback makes the next version, `-vN`, from the variants file.

**Sourced facts only:** facts and photos from the user, the live shop or `tuinmaximaal-copy`'s `brand.md`; a gap is a visible `[PLACEHOLDER: …]`. The shop has the shop-wide Klantenvertellen score and the samplepakket, without colour samples. The header carries the score and the footer the showrooms, payment and service, so a block repeating them is redundant. Optional choices start empty and paid extras unselected.

The hand-over lists what you built outside the sheets.
