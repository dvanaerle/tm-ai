---
name: tuinmaximaal-design
description: Tuinmaximaal UI and UX in the house design system. Use for any Tuinmaximaal or Gumax page, section, component, prototype (also next to a generic prototype skill), design iteration, Figma hand-off, design review or design presentation.
---

# Tuinmaximaal design

[DESIGN.md](DESIGN.md) is the design system: tokens generated from the live theme, plus the brand rules. Read all of it before any design work; every job below depends on it. For a product page, also read [references/pdp.md](references/pdp.md).
The brand essentials, which every output honours:

- Build with the theme's `tmx-*` and semantic classes, on the scales in DESIGN.md; where the theme has no neutral for a role, use the Tailwind neutral DESIGN.md → Colors → Neutrals assigns. Every value is a token.
- The primary button is #809700 with a 4px #6D8005 bottom border. Orange (#FF8000) marks prices, highlights, badges and active states, rotated −2° where the theme rotates it.
- Veranda and structure pages lead to the configurator; other products go straight to the cart. "Offerte" is a checkout payment method, so the flow ends in the cart.
- Body text is 15px (`text-3.75`), green (#003017), in ArticulatCF; the surfaces are light and warm.
- Whitespace groups content first, then a change of surface, and a border only where DESIGN.md → Elevation & Depth gives one. Every page has one big moment for its register.
- Every page opens with a beige intro, keeps all content and images inside the container, and decides per block between a card (repeated content), a beige box (one block that needs emphasis) and no box (everything else, on whitespace). The price box is sized by its component. No eyebrow labels, no `btn-size-lg`.
- Every block earns its place: it answers a buyer question, isn't already in the shell or on another page, and works for every product line with the data that exists.

## Pick the job

- **Build:** the user wants something made: a page, section, component or prototype. Read [references/build.md](references/build.md) and follow it. The result is one throwaway file with 3 structurally different variants (or the number asked for, at most 5) below a green logo bar that stands in for the page shell, with a switcher.
- **Iterate:** the user gives feedback on a prototype, or has picked one design and wants it worked out over rounds, or wants an accepted design in Figma. Read [references/iterate.md](references/iterate.md) and follow it. The result is the next version, a checklist that settles every feedback item, and an updated decisions ledger.
- **Audit:** the user hands over an existing page, screenshot, URL or snippet to review. Read [references/audit.md](references/audit.md) and follow it. The result is a report with findings ranked by impact, each with the rule it breaks and a fix, plus a CRO assessment.

- **Present:** the user wants a presentation or case study about a design, in Figma Slides. Read [references/present.md](references/present.md) and follow it. The result is a short, visual deck where every number traces to a source.

If a request asks for both ("review this block and suggest better versions"), audit first, then build variants that fix the top findings.

## Copy and assets

Text, translations and asset paths come from the request, the live site or what the user supplies. Anything without such a source is a clearly marked placeholder, such as `[PLACEHOLDER: USP about delivery]` or `[PLACEHOLDER: image, veranda anthracite]`, so nobody mistakes filler for approved text.

## Licence

The audit's craft floor and refine checklist are adapted from Impeccable (Apache-2.0); see [NOTICE.md](NOTICE.md).
