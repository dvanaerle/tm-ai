# Web builds

For a new section, the baseline is the page it will sit on. Hold the buyer questions, product facts and primary action constant across variants, and offer only data and controls the shop can provide.

## Build

- Run `node scripts/block.mjs` to list blocks, then `node scripts/block.mjs <marker>…` to print the blocks you need. Keep their `COMPONENT` markers and change content, placement and surrounding spacing. A live photo replaces `.image-placeholder` with an `<img>`.
- Build from the variants source with `node scripts/new-prototype.mjs <name>.variants.html`. Its header specifies the input. It writes the logo bar: put nothing else above `<main>`, and use `--shell <breadcrumb>` only for a header, menu or footer question. Rebuild whenever the source changes.
- Make variants differ in layout, hierarchy or where the action appears. Give one variant a bold composition; on a product surface the product photo and price box still lead. Keep optional choices empty and paid extras unselected. Use React 18 when interactive state is the decision being tested.
- Run scripts from the skill folder. If Node is unavailable, assemble the blocks in `assets/prototype-skeleton.html` with the theme and logo inlined.

## Check before delivering

- Run `node scripts/check-prototype.mjs <file>`. Resolve errors, and confirm every pattern with a sheet appears on its `components used` line.
- Run `node scripts/shoot.mjs <file>` with `--placement <selector>` for repeated components. Review desktop and mobile screenshots for hierarchy, crop and interaction states. Render the longest DE or FR string in at least one delivered variant. Fix or explain drift, axe violations and console errors. Exercise the primary action in each variant and verify its destination against the live purchase path.
- With a browser tool in place of Playwright, check overflow, console, axe and `scripts/placement.js`. Without a browser, complete the static check and report the visual checks still open.
- In the rationale, record the live baseline, focal point, click count, image crop and trade-off for each variant.

## Deliver

Use the feature's ignored scratch folder, the workspace's `tmp/prototypes/` or the environment's output folder. Verify `git check-ignore -q <path>` in a Git checkout. If the path is tracked or unignored, use `tuinmaximaal-prototypes/` in the system temp folder.

Include the variants source and rationale beside the built HTML. In the handover list each variant and its trade-off, explain the switcher and `?variant=B`, and name placeholders.
