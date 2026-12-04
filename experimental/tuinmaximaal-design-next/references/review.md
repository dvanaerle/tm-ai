# Review: judge a page against the system, findings ranked by impact

<!-- The smoke pass follows julianoczkowski/designer-skills (design-review); the craft floor and the refine checklist are adapted from Impeccable v4.4.0 by Paul Bakaus (Apache-2.0). Modified for Tuinmaximaal; see ../NOTICE.md. -->

One review, two inputs:

- **Our own web build**, before every delivery, in every round. Fix what you find.
- **An existing page, screenshot or snippet** (an audit). Report; fix on request.

Scripts measure; the review is looking.

## 1. Evidence

- **A build or a URL:** the **smoke pass**, `node scripts/shoot.mjs <file|url>`: screenshots of each variant at 375 and 1280 and with every overlay open, console errors and overflow (its header lists the rest). Add `--widths 375,768,1280` when the layout changes at tablet width. With a browser tool instead of Playwright, do the same by hand; without any browser, ask the user for screenshots at 375 and 1280.
- **A snippet or file:** read the markup against DESIGN.md and the sheets, and render it as above.
- **A screenshot:** estimate colours and sizes against the palette and scale, and name the token you think was meant.

Mark what the evidence can't show (hover and focus states, exact contrast in a compressed screenshot, other widths) "unverified". Done when you have opened every screenshot at full size, and each console error or overflow is fixed or explained.

## 2. Look

Hold every screenshot against each list below. Done when every list has been applied to every screenshot, including every DESIGN.md section and every sheet the page uses.

**The brief** (our own build). The question is answered, the Fixed items are there, every fact matches its source, the variants differ in structure, and every part the brief says holds matches the baseline: same blocks, order, spacing and states.

**The design system.** Every section of [DESIGN.md](../DESIGN.md), every visual principle's flag, and each component against its sheet. The rules feedback catches most: radii at or under `rounded-2`; body text `text-3.75`; token colours only; orange as an accent only; the focal point; the purchase path from [PRODUCT.md](../PRODUCT.md). A pattern that has a sheet but is built differently (without its `COMPONENT` marker, or with other classes) is fixed with the sheet's block. Contrast follows DESIGN.md → Contrast; its known pairs and DESIGN.md → Known exceptions are theme-level notes, reported once. Checkout pages are judged against their own theme.

**The craft floor.**

- **States:** every control has hover, focus and disabled states, and an error state where input can fail; lists and results have an empty state; focus is visible from the keyboard.
- **Copy:** controls name their action ("Configureer je veranda", not "Klik hier"); errors name the problem and how to recover.
- **Structure:** the page follows the content and the decision the visitor makes. Flag: a generic grid of equal cards where the content asks for a comparison, a sequence or one focal point; same-size icon-heading-text cards; the big-number-plus-stats hero; section numbers without meaning; a modal for a task that doesn't need one.
- **Icons:** one drawn icon set, in one stroke and weight.
- **Images:** cropped where the subject is; real content, or visibly marked placeholders. Flag: soft-shadowed rectangles, sparklines or fake charts standing in for content.

**Refine.**

- **Polish:** same-role text styled the same, consistent icon sizes, image ratios fixed so nothing shifts, consistent terminology and capitalisation.
- **Harden:** the longest German and French strings fit (DESIGN.md → Multi-country): buttons grow with their label, flex and grid children can shrink (`min-w-0`), long product names clamp or wrap without breaking the layout. Prices, dates and numbers use the market's format.
- **Adapt to mobile:** the layout holds at every breakpoint; everything works without hover; multi-column layouts stack in a sensible order; the primary action works and lands where the purchase path says.

**CRO lens.**

- **CTA visibility:** is the one primary action obvious in the first viewport on mobile and desktop, labelled with what happens next, without competing buttons of equal weight?
- **Trust signals:** are specs, the guarantee, the shop score and delivery terms (time, costs) shown near the decision point, concrete rather than vague?
- **Friction:** count the steps and distractions between arrival and the configurator or cart: hidden or unclear prices, surprise costs, extra fields, dead ends, a quote detour, choices without guidance, long DE/FR labels that push the CTA below the fold.
- **Content:** run [pdp.md → Content audit](pdp.md#content-audit) on every block, on any page type, and hold the page against the pattern DESIGN.md → Overview → References starts from.

## 3. Report

Rank every finding by impact:

- **P0 Blocking:** the visitor can't reach or complete the primary action, or the page misleads (wrong purchase path, quote CTA, hidden price).
- **P1 Major:** a brand-system break customers see (orange action, off-system colours, broken component patterns), an AA failure outside the known exceptions, or broken mobile layout.
- **P2 Minor:** craft-floor misses and refine items with a workaround.
- **P3 Polish:** small inconsistencies. Keep P3 short.

Every finding has a location, the rule it breaks (its DESIGN.md section or craft-floor item), the impact and a fix in theme classes; a combined issue names each rule. A finding or a variant that claims a conversion effect names its source and a grade: an A/B test with numbers, research such as Baymard, or a judgement call. Free pages of paywalled test libraries (Evidoo, GoodUI) scramble the numbers for non-members: cite only that a test exists. Coolblue's patterns count as tested practice.

**Our own build:** fix every finding you can, then go back to the reference that sent you here. Its hand-over lists what you fixed, and each finding that stays with its rank and reason.

**An audit:** report in this shape.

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
