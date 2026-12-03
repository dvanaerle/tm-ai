# Web: a throwaway prototype with variants

A prototype is throwaway code that answers one design question: several structurally different variants in one file, below a green logo bar that stands in for the page shell, with a floating switcher. The user flips between them, picks one or combines parts, and the file is thrown away. It never goes into the theme repo.

## 1. Shape

Pin down, from the request where possible:

- **Question:** what the variants should settle, e.g. "where does the configurator CTA work best on the veranda PDP?"
- **Goal:** what the visitor should do or understand.
- **Audience:** who arrives, from where, at which decision moment (DESIGN.md → Overview).
- **Primary action:** SKILL.md → Brand core.
- **N:** 3 variants by default, at most 5; beyond 5 they stop being different. Asked for more, build 5 and say why.

The shape becomes the file's PLAN line:

> `<!-- PLAN: Question: where does the configurator CTA work best? Goal: start configuring. Audience: returning visitors comparing sizes. Primary action: configurator. N: 3. -->`

Then the groundwork the variants rest on:

- **Live baseline:** walk the surface on the live site or staging (`shoot.mjs <url>`), or, for a new surface, the live page it will sit on (a notice on a product page, a banner on the homepage). The variants use that page's real products, prices, texts and photos. List what it already does well: components, photos, info pattern, price display, navigation and bars. The list goes in the rationale. Every variant starts at this level; leaving an item out is a choice the rationale names. A first pass below live costs whole rounds to win back. Without a browser, take the live-site fallback in SKILL.md → Tools and delivery.
- **Element ledger:** list every element the surface could hold and keep only what answers a visitor's question here (SKILL.md → every block earns its place). Variants differ in structure, not in how much they show.
- **References:** how Coolblue, and where it fits IKEA, Apple or Zonneplan, solve the same page or component (DESIGN.md → Overview → References). Take structure and behaviour, not looks.
- **Feasibility:** a variant that needs data or structure the real system lacks is not an option. For a product page, [pdp.md](pdp.md) holds the facts and the content audit; run the audit on every block before drafting.

## 2. Pick the format

- **HTML** by default.
- **React** when the UI has state worth judging: configurator steps, filters, a size picker that updates the price. Load React and ReactDOM 18 from unpkg (`react.production.min.js`, `react-dom.production.min.js`) and JSX through `https://unpkg.com/@babel/standalone@7.26.10/babel.min.js` (the unpinned link loads Babel 8, which hangs the page), with the code in a `<script type="text/babel">`. State lives in memory; nothing is saved or sent.

## 3. Draft structurally different variants

Every variant answers the same question with a different structure, on at least one axis and preferably more:

- **Layout:** stacked column, two-column split, sidebar, sticky summary bar, stepped flow.
- **Hierarchy:** what the eye meets first: the price, the proof, the product image, or the choice to make.
- **Primary affordance:** where the one primary action appears: inline after the proof, sticky, next to the price, as the first step of a flow.
- **Composition and expression:** image-led, editorial and asymmetric, calm, or dense (DESIGN.md → Expression).

At least one variant is **bold**: it takes the expression options further than feels safe, and its trade-off starts with "Bold:". Boldness stays inside the register and the container: on product surfaces the product photo and price box stay the big moment.

Each variant follows DESIGN.md as written, notably Layout (container, beige intro; a single section sits where it would on its page), Elevation & Depth (surfaces, the box decision, borders), Components (price box by component, the choice card, the image-tile scrim, content patterns), Typography (no eyebrows, tilted highlights). On top of that:

- **Calm:** show with product photos and icons, put explanations behind an info control, write a sentence only where a picture can't say it. Boldness comes from composition, never from more elements. Prototype notes go in the rationale, never in the design.
- **Actions:** count the clicks to finish the main task; an element that adds a click earns it. Scrolling is cheap when the next thing peeks into view. Optional choices start empty and aren't required; nothing paid is preselected, no measurement prefilled.
- **Placement:** in a repeated component (option card, tile, row) every part has one place on every instance: one left edge for the text, control and price on the first line of the name, free space beside an element used before stacking below it, no empty slot where an optional part is missing. A place you can't explain in one line is the finding.

Colour, copy or icon swaps never make a variant. Compare the variants pairwise; where two share layout, hierarchy, affordance and composition, redo one with an explicit exclusion ("not a two-column split").

## 4. Build

Write `<name>-v1.variants.html` with the PLAN line, the registry and one section per variant:

```html
<!-- PLAN: Question: … -->
<script type="application/json" id="prototype-variants">
[{ "key": "A", "name": "Sidebar layout", "tradeoff": "Tests whether proof before price lifts configurator starts, at the cost of a lower price position." }]
</script>
<section data-variant="A"><div>…</div></section>
```

Every pattern that has a sheet (DESIGN.md → Components names each `@components/…` or `@pages/…` file; [components.md](components.md) maps the Figma design system's buttons, fields, dropdowns, breadcrumbs, pagination, cards, accordion, alerts, modals and pop-ups to theirs) comes from it: read the sheet, copy the block whole with its `<!-- COMPONENT: name -->` marker, and change only the content, the placement and the spacing around it. A pattern without a sheet is built from the prose and has no marker. Keep display classes off the `section`; wrap the layout in a child. Extra styles go in a `<style type="text/tailwindcss">` block, using only theme classes in `@apply`: one unknown class stops the whole style block. React's `<script src>` tags and the `text/babel` root go in the same file. Then build:

```
node scripts/new-prototype.mjs <name>-v1.variants.html            # writes <name>-v1.html
node scripts/new-prototype.mjs <name>-v1.variants.html --shell "Overkappingen"   # header, menu or footer question: the full live shell, with this breadcrumb
```

The script inlines the theme stylesheet, the logo, the frame and the switcher, so the result opens by double-click. Change the variants file and rebuild; never edit the output.

## 5. Check before delivering

- `node scripts/check-prototype.mjs <name>-v1.html` passes: variant count, names, trade-offs, a bold one, theme classes only, nothing that needs a server. Its `components used` line lists the sheet blocks the build copied; a pattern that has a sheet but isn't on the line was hand-built: copy it from the sheet.
- `node scripts/shoot.mjs <name>-v1.html --placement "<selector>"`, with one `--placement` per repeated component, checks every variant at 375, 768, 1024 and 1280 for overflow, console errors, axe and [placement.js](../../scripts/placement.js), and saves a screenshot of each. Every `drift` entry is fixed or explained in the rationale.
- **Screenshots, looked at:** each variant at 375 and 1280, and at 768 or 1024 where the report flags overflow or drift or the layout changes there (the PDP buy box at `lg`). The longest DE or FR string is in at least one variant.
- **Per variant**, against section 3: the DESIGN.md rules hold, the live baseline is in or its absence explained, one big moment, the click count is in the rationale, the logo-swap test passes (with another retailer's logo it wouldn't still work unchanged).
- **Images:** one line each in the rationale: product media or editorial, ratio, crop (DESIGN.md → Layout).
- **States:** every interactive control shows hover, focus, pressed and disabled, as its sheet block does (DESIGN.md → Motion); Figma has no loading state, so don't invent one; text pairs meet AA apart from DESIGN.md's documented exceptions; the craft floor in [audit.md](audit.md) → Craft floor holds.

## 6. Deliver

Write the files to the feature's local scratch folder when the repo has one (`.scratch/<feature>/`), otherwise to `tmp/prototypes/` in the workspace, or, without a workspace, to the environment's output folder, with `rationale-v1.md` beside them: per variant, why it is built this way and the evidence (iterate.md → Evidence). In a Git repo, run `git check-ignore -q <path>` first: exit 1 means Git would pick the files up, so write to `tuinmaximaal-prototypes/` in the system temp folder instead and say so. Deliver the built file as SKILL.md → Tools and delivery describes.

In the hand-over, list each variant as `key (name): trade-off`, say that the switcher flips between them (and, in a file opened in the browser, `?variant=B` opens one directly), name the placeholders, and invite mix-and-match feedback ("the header from B with the sidebar from C"). Feedback is a new round: [../iterate.md](../iterate.md).
