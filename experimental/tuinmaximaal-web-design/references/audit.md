# Audit: judge an existing page, screenshot or snippet

<!-- The ranked report is adapted from Impeccable v4.4.0 by Paul Bakaus (Apache-2.0). Modified for Tuinmaximaal; see ../NOTICE.md for what changed. -->

The audit reports; apply fixes when the user asks for them.

## 1. Read the input

- **Snippet or file:** read the markup against DESIGN.md and the sheets; render it with `node scripts/shoot.mjs <file>` or a browser tool to see it.
- **Screenshot:** estimate colours and sizes against the palette and scale, and name the token you think was meant.
- **URL:** capture it with `node scripts/shoot.mjs <url>` or a browser tool; without a browser, ask for a screenshot.

Mark what the evidence can't show (hover and focus states, exact contrast in a compressed screenshot, other widths) "unverified". Report DESIGN.md → Known exceptions (the checkout among them) once, as theme-level notes.

## 2. Checklist

Run [checklist.md](checklist.md) on the input. Done when every DESIGN.md section and every sheet the page uses has been checked.

## 3. CRO lens

- **CTA visibility:** is the one primary action obvious in the first viewport on mobile and desktop, labelled with what happens next, and the only button of its weight? Does it follow the purchase path?
- **Trust signals:** are specs, the guarantee, the shop score and delivery terms (time, costs) shown near the decision point, in concrete terms?
- **Friction:** count the steps and distractions between arrival and the configurator or cart: hidden or unclear prices, surprise costs, extra fields, dead ends, a quote detour, choices without guidance.
- **Content:** run [block-audit.md](block-audit.md) on every block. Benchmark the page against DESIGN.md → Overview → References.

Done when every bullet has an assessment.

## 4. Report

Rank the findings by impact:

- **P0 Blocking:** the visitor can't reach or complete the primary action, or the page misleads (wrong purchase path, quote CTA, hidden price).
- **P1 Major:** a brand-system break customers see (orange action, off-system colours, broken component patterns), an AA failure outside the known exceptions, or broken mobile layout.
- **P2 Minor:** checklist misses with a workaround, among them a pattern built differently from its sheet (fixed with the sheet's block).
- **P3 Polish:** small inconsistencies, in a short list.

Report in this shape. Every finding has a location, the rule it breaks (its DESIGN.md section or checklist item), the impact and a fix in theme classes; a combined issue names each rule.

```markdown
**Verdict:** one or two sentences: does it hold the Tuinmaximaal system, and what matters most.

### Findings
1. **[P1] Orange primary button** · `button.bg-tmx-primary-orange`
   - Rule: DESIGN.md → Colors: orange is an accent; the primary button is lighter green (Components → Buttons).
   - Impact: the action reads as a price or promotion; white on orange is 2.52:1 at 16px.
   - Fix: `class="button button-primary"` (`@components/button.html#button-primary`).
2. …

### CRO
- **CTA visibility:** assessment and the finding numbers it relates to.
- **Trust signals:** what is present, what is missing.
- **Friction:** the path to the configurator or cart, and what slows it.

### What works
- Patterns to keep.

### Theme-level notes
- Known theme exceptions touched by this page (if any).
```
