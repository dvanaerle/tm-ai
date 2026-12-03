---
name: tuinmaximaal-design
description: Tuinmaximaal and Gumax design in the house style. Use for web pages, components and prototypes, emails, print, slide decks and bento sheets; for new designs, feedback rounds and design reviews.
---

# Tuinmaximaal design

Every output is a self-contained HTML file that opens by double-click. The brand core below holds for all of them.

## Brand core

- **Colour roles:** text green #003017 on light, warm surfaces (white, beige, sand). The primary action is #809700 with a 4px #6D8005 bottom border. Orange #FF8000 marks prices, highlights, badges and active states only, rotated −2° where the theme rotates it.
- **Type:** ArticulatCF, body 15px, headings heavy.
- **Primary action:** verandas and structures lead to the configurator, every other product to the cart. "Offerte" is a payment method in the checkout, so nothing ends in a quote request.
- **Calm:** whitespace groups content first, then a change of surface, and a border only where DESIGN.md → Elevation & Depth gives one. One focus per view, one big moment per page or sheet.
- **Every block earns its place:** it answers a question the audience has, isn't already said elsewhere, and works with the data that exists.
- **Sourced content:** names, prices, specs, labels, badges ("Meest gekozen"), totals and social proof come exactly as the request, the live site or the user gives them. Anything without such a source is a visible placeholder, e.g. `[PLACEHOLDER: USP about delivery]` or `[PLACEHOLDER: image, veranda anthracite]`.

## 1. Pick the output

Read DESIGN.md through `node scripts/design.mjs` (from this skill's folder), which leaves out the generated front matter, then the output's reference:

| Output | DESIGN.md | Reference |
|---|---|---|
| **Web**: a page, section, component, flow or app screen | all prose: `design.mjs` | [references/web/build.md](references/web/build.md); a product page also [references/web/pdp.md](references/web/pdp.md) |
| **Email**: a transactional or marketing email | brand: `design.mjs Overview Colors Typography Shapes` | [references/email.md](references/email.md) |
| **Print**: an A4 document such as an invoice or order PDF | brand | [references/print.md](references/print.md) |
| **Deck**: a presentation or case study | brand | [references/deck.md](references/deck.md) |
| **Bento**: one visual sheet of large tiles | brand | [references/bento/bento.md](references/bento/bento.md) |

## 2. Pick the job

- **New:** follow the output's reference.
- **Feedback round:** the user reacts to a version, or has picked one to work out. Follow [references/iterate.md](references/iterate.md) as well; it holds for every output.
- **Review:** the user hands over existing work to judge. Follow [references/web/audit.md](references/web/audit.md); for another output, judge against its reference and the audit's craft floor. When the request also wants better versions, review first, then build versions that fix the top findings.
