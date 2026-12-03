# Audit: review a page, screenshot or snippet

<!-- The craft floor and the refine checklist are adapted from Impeccable v4.4.0 by Paul Bakaus (Apache-2.0). Modified for Tuinmaximaal; see ../../NOTICE.md for what changed. -->

An audit judges existing work against DESIGN.md, a craft floor and a CRO lens, and reports findings ranked by impact. It documents and recommends; it changes nothing unless the user asks for fixes.

## 1. Read the input

- **Snippet or file:** read the classes and markup directly. Resolve every class against the theme config: anything outside the `tmx-*` and semantic names, or any `[…]` value, is off-system.
- **Screenshot:** judge what is visible. Estimate colours and sizes against the palette and scale, and name the token you think was meant.
- **URL:** capture it with `node scripts/shoot.mjs <url>` or a browser tool; without a browser, ask for a screenshot.

Note what the evidence can't show (hover and focus states, the exact contrast in a compressed screenshot, behaviour at other widths) and keep those checks out of the findings, or mark them "unverified".

Checkout pages run on a separate LESS theme: judge them against their own styles (DESIGN.md → Known exceptions). Brand contrast exceptions (white on #809700 and on #FF8000, brown breadcrumbs) are reported once, as theme-level notes, not as errors of the page under review.

## 2. Design system

Check the input against every section of DESIGN.md, including the flag line of each visual principle (Overview → Visual principles). The breaks to flag, with the section that holds the rule:

- **Tokens** (Colors, Typography, Layout): a class outside the theme and the Tailwind neutrals, an arbitrary value, an inline colour, a new font, a size above `text-7`, running text not at 15px.
- **Action colour** (Components → Buttons): a primary that isn't #809700 with its #6D8005 bottom border, more than one primary per view, a secondary or tertiary as loud as the primary, a button size picked to make it stand out.
- **Orange** (Colors): orange on a button, a link or small text.
- **Purchase path** (SKILL.md → Brand core): a quote-request CTA or form, or a veranda or structure view without the configurator path. Always P0.
- **Components:** a bordered message, a product tile without its white info area or price box, a content pattern that departs from Components → Content patterns, a form field without the theme's states, black weight below h2.
- **Shape** (Shapes): a control not `rounded-1`, a card not `rounded-2`, `shadow-arrow` on an element that doesn't float, the −2° rotation on anything but highlights, price boxes and promo labels. A flat heading highlight is a theme-level note, not an error of the page.
- **Surfaces** (Elevation & Depth → Surfaces): bone or any other surface colour, a second green block, a dark theme.
- **Category page** (Elevation & Depth → Category grid): a grid area, filter box, FAQ or SEO text that departs from it.

## 3. Craft floor

Each item is a target; the "flag" line names the common pattern that misses it.

**Verify on the result:**

- **Contrast** (Colors → Contrast): on coloured surfaces, secondary text is tinted from the surface or the text colour, never a neutral grey.
- **Spacing, type and motion:** Layout → Rhythm, Typography and Motion, as written.
- **States:** every control has hover, focus and disabled states, and an error state where input can fail; lists and results have an empty state; focus is visible from the keyboard.
- **Copy:** controls name their action ("Configureer je veranda", not "Klik hier"); errors name the problem and how to recover.
- **Coverage:** everything the page promises can be found within seconds.

**Composition**, each with the DESIGN.md section that holds the target:

- **Box decision** (Elevation & Depth → The box decision). Flag: a box around plain text content on white; a repeated white card on white without its light-grey outline, or white cards on a beige or sand band with one; a padded content block holding a separately rounded image (Components → Content patterns → Content block); nested cards that don't change surface (a white card in a white card, a bordered wrapper around a card), nesting past one level, or one wrapper around everything.
- **Borders** (Elevation & Depth). Flag: a bordered white container on a white page that isn't a repeated card or filter box (it wraps other boxes or cards, has square corners, or is bordered only for decoration), a border on a beige, sand or green box other than the intro link card, or outlined and beige filter boxes mixed on one page.
- **Container width** (Layout → Container). Flag: a full-bleed image or content outside the container.
- **Intro** (Layout → Beige intro). Flag: no beige intro.
- **Price box** (Components → Price box). Flag: a chip sized for another component, such as a 16px product-tile chip on an image tile or a promo-size chip on a product tile.
- **Sheets** (Components). Flag (P2): a pattern that has a sheet but is built differently, without its `COMPONENT` marker or with other classes. Fix: the sheet's block.
- **Text on photos** (Components → Content patterns → Image tile). Flag: white text on a photo without a scrim, as an AA risk; mark the ratio "unverified" when the evidence can't show it.
- **Option cards** (Components → Forms). Flag: `has-[:checked]:` or any other `has-[…]:` variant in a prototype.
- **Emphasis** (Overview → Expression). Flag: gradient text (`bg-clip-text` with a gradient).
- **Alerts and callouts** (Components → Messages). Flag: a coloured `border-left` or `border-right` above 1px on cards, list items, callouts or alerts.
- **Depth** (Elevation & Depth). Flag: decorative or heavy drop shadows (`shadow-lg` and similar), hard offset shadows, glass and blur.
- **Big moment** (Overview → Expression). Flag: no big moment, or more than one competing for it.
- **Brand** (Overview → Logo-swap test). Flag: with another retailer's logo, the page would still work unchanged.
- **Images** (Layout → Product media). Flag: product media at any ratio but 16:9.
- **Headings** (Typography → No eyebrows). Flag: an eyebrow or kicker label above a heading.
- **Structure:** the page structure follows the content and the decision the visitor makes. Flag: a generic grid of equal cards where the content asks for something else (a comparison, a sequence, one big moment), a page built from same-size icon-heading-text cards, the big-number-plus-stats hero template, section numbers without meaning, a modal for a task that doesn't need one.
- **Icons:** one drawn icon set, in one stroke and weight. Flag: emoji or unicode glyphs used as icons.
- **Placeholders:** real content, or visibly marked placeholders. Flag: soft-shadowed rectangles, sparklines or fake charts standing in for content.

## 4. Refine checklist

- **Polish:** alignment to the spacing scale, same-role text styled the same, consistent icon sizes, image aspect ratios fixed (16:9 for product media) so nothing shifts, terminology and capitalisation consistent.
- **Harden:** the longest German and French strings fit (text expands 30–40% over Dutch): buttons grow with their label instead of having a fixed width, flex and grid children can shrink (`min-w-0`), long product names clamp or wrap without breaking the layout. Prices, dates and numbers use the market's format.
- **Adapt to mobile:** the layout holds at every width DESIGN.md → Layout → Breakpoints names; touch targets are at least 44 × 44px; nothing depends on hover; multi-column layouts stack in a sensible order.

## 5. CRO lens

Assess conversion alongside design, for the page's primary action:

- **CTA visibility:** is the one primary action obvious in the first viewport on mobile and desktop, labelled with what happens next, and free from competing buttons of equal weight? Is the configurator path visible on every veranda or structure view, and add-to-cart on other products?
- **Trust signals:** are specs (dimensions, materials, load ratings), the guarantee, reviews and delivery terms (time, costs) shown near the decision point, concrete rather than vague?
- **Friction:** count the steps and distractions between arrival and the configurator or cart: hidden or unclear prices, surprise costs, extra fields, dead ends, a quote detour, choices without guidance, long DE/FR labels that push the CTA below the fold.
- **Content:** run the content audit in [pdp.md](pdp.md) → Content audit on every block (on any page type, not only the PDP): blocks without a buyer question, blocks repeating the shell, duplicate content, blocks that work for one product only or are maintained by hand. Benchmark the page against how Coolblue solves it.

## 6. Report

Rank the findings by impact:

- **P0 Blocking:** the visitor can't reach or complete the primary action, or the page misleads (wrong purchase path, quote CTA, hidden price).
- **P1 Major:** a brand-system break customers see (orange action, off-system colours, broken component patterns), an AA failure outside the known exceptions, or broken mobile layout.
- **P2 Minor:** craft-floor misses and refine items with a workaround.
- **P3 Polish:** small inconsistencies. Keep P3 short; noise hides what matters.

Use this structure:

```markdown
**Verdict:** one or two sentences: does it hold the Tuinmaximaal system, and what matters most.

### Findings
1. **[P1] Orange primary button** · `button.bg-tmx-primary-orange`
   - Rule: DESIGN.md → Colors: orange is an accent only; the primary button is #809700 (Components → Buttons).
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

Every finding has a location, the rule it breaks (a DESIGN.md section or a craft-floor item), the impact and a concrete fix in theme classes. A combined issue (e.g. an orange button that is also a quote CTA) may be one finding, as long as each broken rule is named. Offer to apply the fixes, or to build variants of the weakest part with the build job.
