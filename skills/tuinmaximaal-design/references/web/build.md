# Web builds

The baseline is the closest live page, or for a new section the page it will sit on; if it is unreachable, fetch its markup or use a supplied screenshot. Hold the buyer questions, product facts and primary action constant across variants, and offer only data and controls the shop can provide.

## Build

- Run `node scripts/block.mjs` to list blocks, then `node scripts/block.mjs <marker>…` to print the blocks you need. Keep their `COMPONENT` markers and change content, placement and surrounding spacing. A live photo replaces `.image-placeholder` with an `<img>`, embedded at up to 1600 px on the long side and about 300 KB; without the photo, keep the placeholder at its crop, labelled.
- Build from the variants source with `node scripts/new-prototype.mjs <name>.variants.html`. Its header specifies the input. It writes the logo bar, and `<main>` follows it directly; use `--shell <breadcrumb>` only for a header, menu or footer question.
- Make variants differ in layout, hierarchy or where the action appears. Give one variant a bold composition; on a product surface the product photo and price box still lead. Keep optional choices empty and paid extras unselected. Use React 18 when interactive state is the decision being tested.
- When the prototype has interaction, add a states sheet (`?variant=states`): every control in default, hover, focus, pressed, success, error and disabled, side by side.
- Run scripts from the skill folder. If Node is unavailable, assemble the blocks in `assets/prototype-skeleton.html` with the theme and logo inlined.

## Check

- Run `node scripts/check-prototype.mjs <file>`. Resolve errors, and confirm every pattern with a sheet appears on its `components used` line.
- Run `node scripts/shoot.mjs <file>` with `--placement <selector>` for repeated components. Review desktop and mobile screenshots for hierarchy, crop and interaction states. Render the longest DE or FR string in at least one delivered variant. Fix or explain drift, axe violations and console errors. Exercise the primary action in each variant and verify its destination against the live purchase path.
- With a browser tool in place of Playwright, check overflow, console, axe and `scripts/placement.js`. Without a browser, complete the static check and report the visual checks still open.
- In the rationale, record the live baseline, focal point, click count, image crop and trade-off for each variant, and grade every conversion claim ([Evidence](#evidence)).

Done when `check-prototype.mjs` reports no errors, every variant's primary action reaches its live destination, and each drift, axe violation or console error is fixed or explained in the rationale.

## Evidence

Every choice that claims a conversion effect names its source and a grade: an A/B test with numbers, research such as Baymard, or a judgement call. Free pages of paywalled test libraries (Evidoo, GoodUI) scramble the numbers for non-members: cite only that a test exists. Coolblue's patterns count as tested practice. Where the user asks for it, the prototype shows the evidence per block behind a toggle in the switcher.

## Deliver

Include the variants source and rationale beside the built HTML. In the handover list each variant and its trade-off, explain the switcher and `?variant=B`, and name placeholders.
