# Audit: review a page, screenshot or snippet

<!-- The craft floor and the refine checklist are adapted from Impeccable v4.4.0 by Paul Bakaus (Apache-2.0). Modified for Tuinmaximaal; see ../../NOTICE.md for what changed. -->

Apply fixes only on request.

## 1. Read the input

- **Snippet or file:** run `node scripts/check-prototype.mjs --snippet <file>`, then read the markup for what the check can't see.
- **Screenshot:** estimate colours and sizes against the palette and scale, and name the token you think was meant.
- **URL:** capture it with `node scripts/shoot.mjs <url>` or a browser tool; without a browser, ask for a screenshot.

Mark what the evidence can't show (hover and focus states, exact contrast in a compressed screenshot, other widths) "unverified".

Checkout pages are judged against their own theme, and DESIGN.md's known exceptions are reported once, as theme-level notes (DESIGN.md → Contrast, Known exceptions).

## 2. Design system

Check the input against every section of DESIGN.md and every visual principle's flag, and each component against its sheet. Done when every section and every sheet the page uses has been checked. A wrong purchase path (SKILL.md → Brand core) is always P0. A pattern that has a sheet but is built differently, without its `COMPONENT` marker or with other classes, is P2, fixed with the sheet's block.

## 3. Craft floor

- **States:** every control has hover, focus and disabled states, and an error state where input can fail; lists and results have an empty state; focus is visible from the keyboard.
- **Copy:** controls name their action ("Configureer je veranda", not "Klik hier"); errors name the problem and how to recover.
- **Structure:** the page follows the content and the decision the visitor makes. Flag: a generic grid of equal cards where the content asks for a comparison, a sequence or one focal point; same-size icon-heading-text cards; the big-number-plus-stats hero; section numbers without meaning; a modal for a task that doesn't need one.
- **Icons:** one drawn icon set, in one stroke and weight.
- **Placeholders:** real content, or visibly marked placeholders. Flag: soft-shadowed rectangles, sparklines or fake charts standing in for content.

## 4. Refine checklist

- **Polish:** same-role text styled the same, consistent icon sizes, image ratios fixed so nothing shifts, consistent terminology and capitalisation.
- **Harden:** the longest German and French strings fit (text runs 30–40% longer than Dutch): buttons grow with their label, flex and grid children can shrink (`min-w-0`), long product names clamp or wrap without breaking the layout. Prices, dates and numbers use the market's format.
- **Adapt to mobile:** the layout holds at every breakpoint; nothing depends on hover; multi-column layouts stack in a sensible order.

## 5. CRO lens

- **CTA visibility:** is the one primary action obvious in the first viewport on mobile and desktop, labelled with what happens next, without competing buttons of equal weight? Does it follow the purchase path?
- **Trust signals:** are specs, the guarantee, the shop score and delivery terms (time, costs) shown near the decision point, concrete rather than vague?
- **Friction:** count the steps and distractions between arrival and the configurator or cart: hidden or unclear prices, surprise costs, extra fields, dead ends, a quote detour, choices without guidance, long DE/FR labels that push the CTA below the fold.
- **Content:** run [pdp.md → Content audit](pdp.md#content-audit) on every block, on any page type. Benchmark the page against how Coolblue solves it.

## 6. Report

Rank the findings by impact:

- **P0 Blocking:** the visitor can't reach or complete the primary action, or the page misleads (wrong purchase path, quote CTA, hidden price).
- **P1 Major:** a brand-system break customers see (orange action, off-system colours, broken component patterns), an AA failure outside the known exceptions, or broken mobile layout.
- **P2 Minor:** craft-floor misses and refine items with a workaround.
- **P3 Polish:** small inconsistencies. Keep P3 short.

Report once every item of steps 2–5 has been checked against the input or marked unverified, in this shape. Every finding has a location, the rule it breaks (its DESIGN.md section or craft-floor item), the impact and a fix in theme classes; a combined issue names each rule.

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
