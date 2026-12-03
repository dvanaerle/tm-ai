---
name: tuinmaximaal-design
description: Tuinmaximaal and Gumax design in the house style: pages, components, prototypes, emails, print, decks and bento sheets. Use for any design, redesign, feedback round or design review for either brand, and to add a component, section or pattern to the skill.
---

# Tuinmaximaal design

Every output is one self-contained HTML file, delivered as in step 3. The brand core below holds for all of them. Copy on its own goes to `tuinmaximaal-copy`; building a design into Magento's CMS goes to `tuinmaximaal-magento-content`.

## Brand core

- **Colour roles:** text green #003017 on light, warm surfaces (white, beige, sand). The primary action is #809700 with a 4px #6D8005 bottom border. Orange #FF8000 marks prices, highlights, badges and selected states only, rotated −2° where the theme rotates it.
- **Type:** ArticulatCF, body 15px, headings heavy. Where ArticulatCF isn't installed, the system font stands in at the same sizes and weights; the rationale says so once.
- **Primary action:** verandas and structures lead to the configurator; a secondary "Standaard in winkelwagen" sits under it only where the store setting for it is on (off by default). Every other product goes to the cart. "Offerte" is a payment method in the checkout, so nothing ends in a quote request.
- **Calm:** whitespace groups content first, then a change of surface, and a border only where DESIGN.md → Elevation & Depth gives one. One focus per view, one big moment per page or sheet.
- **Every block earns its place:** it answers a question the audience has, isn't already said elsewhere, and works with the data that exists.
- **Sourced content:** names, prices, specs, labels, badges ("Meest gekozen"), totals and social proof come exactly as the request, the live site or the user gives them. Anything without such a source is a visible placeholder, e.g. `[PLACEHOLDER: USP about delivery]` or `[PLACEHOLDER: image, veranda anthracite]`.

## 1. Pick the output

Read DESIGN.md through `node scripts/design.mjs` (from this skill's folder), which leaves out the generated front matter, then the output's reference:

| Output | DESIGN.md | Reference |
|---|---|---|
| **Web**: a page, section, component, flow or app screen | all prose: `design.mjs` | [references/web/build.md](references/web/build.md) and [references/web/components.md](references/web/components.md) (the Figma components as sheet blocks); a product page also [references/web/pdp.md](references/web/pdp.md) and `pages/pdp.html` |
| **Email**: a transactional or marketing email | brand: `design.mjs Overview Colors Typography Shapes` | [references/email.md](references/email.md) |
| **Print**: an A4 document such as an invoice or order PDF | brand | [references/print.md](references/print.md) |
| **Deck**: a presentation or case study | brand | [references/deck.md](references/deck.md) |
| **Bento**: one visual sheet of large tiles | brand | [references/bento/bento.md](references/bento/bento.md) |

## 2. Pick the job

- **New:** interview the user with the question tool about anything you can't look up, recommending an answer to each; then follow the output's reference.
- **Feedback round:** the user reacts to a version, or has picked one to work out. Follow [references/iterate.md](references/iterate.md) as well; it holds for every output.
- **Add to the skill:** the user wants a component, section or pattern they like added to the skill. Follow [references/iterate.md](references/iterate.md) → Proposals for the skill.
- **Review:** the user hands over existing work to judge. Follow [references/web/audit.md](references/web/audit.md); for another output, judge against its reference and the audit's craft floor. When the request also wants better versions, review first, then build versions that fix the top findings.

## 3. Tools and delivery

The references name the tool each step needs. Where the environment lacks one, take its fallback below; every fallback taken goes in the delivery's **Not checked here** line.

- **Node** runs the scripts, from this skill's folder, with built-ins only. Fallback: read DESIGN.md from `## Overview` down, and assemble a build by hand as the script's header describes, pasting in the assets it would inline.
- **A browser**, Playwright with Chromium or a browser tool, gives the screenshots, console errors, axe and `placement.js` (all four in one run of `node scripts/shoot.mjs <file or url>`), and the bento PNG and PDF. Where `shoot.mjs` finds no Playwright, run the same four through the browser tool, injecting `placement.js` and axe-core into the page. Look at the screenshots the output's reference names yourself before delivering. Fallback, with neither: run the script checks, and list each visual check as not checked.
- **The live site** is the first source for every design: whenever the environment can reach it, walk the closest live page (`shoot.mjs <url>` or a browser tool) and take its real products, names, prices, texts and photos. Fallback, in order: a page fetch for the structure, a screenshot from the user, or "live baseline skipped".
- **Photos** come from the user or are fetched from the live site, and go in as data URIs of at most 1600 px on the long side and about 300 KB. A placeholder, a tinted box at the image's real ratio carrying its `[PLACEHOLDER: image, …]` label, is only for a photo the site can't give: unreachable, or no live product fits.
- **Deliver** the built file itself, presented or shared the way the environment does: as an artifact where HTML files show as one, else as a file. Where the environment has its own type for the output, such as slides or a design canvas, use it as long as the brand core holds there, with the built file beside it as the source. The HTML stays in the file; the reply carries the hand-over, ending on **Not checked here:** the fallbacks taken (e.g. "mobile layout not looked at in a browser; live baseline skipped"). With an artifact, add that fullscreen shows the desktop width.
- **A next round** starts from the previous version's source. Where the environment no longer holds it, rebuild the source from the previous artifact or file in the conversation, and say so.
