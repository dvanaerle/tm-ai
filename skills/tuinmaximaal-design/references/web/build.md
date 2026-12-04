# Web builds

Start from the closest live page or, for a new section, the page it will sit on. Keep the buyer questions, product facts and primary action consistent across variants. Check each option against data and controls the shop can actually provide.

## Build

- Run `node scripts/block.mjs` to list blocks, then `node scripts/block.mjs <marker>…` to print the blocks you need. Keep their `COMPONENT` markers and change content, placement and surrounding spacing.
- Build from the variants source with `node scripts/new-prototype.mjs <name>.variants.html`. Its header specifies the input. Use `--shell <breadcrumb>` for a header, menu or footer question. Rebuild whenever the source changes.
- Make variants differ in layout, hierarchy or where the action appears. Give one variant a bold composition within the product's register. Keep optional choices empty and paid extras unselected. Use React 18 when interactive state is the decision being tested. The check names the Babel pin when it differs.
- Use the sheet classes for type, color and surfaces. Work from the price box, product gallery and buy box for a PDP. Pick the crop from the product gallery or use the sheet's placeholder.
- Run scripts from the skill folder. If Node is unavailable, assemble the blocks in `assets/prototype-skeleton.html` with the theme and logo inlined.

## Check before delivering

- Run `node scripts/check-prototype.mjs <file>`. Resolve errors and use its component list to check reuse.
- Run `node scripts/shoot.mjs <file>` with `--placement <selector>` for repeated components. Review desktop and mobile screenshots for hierarchy, crop and interaction states. Render the longest DE or FR string in at least one delivered variant. Fix or explain drift. Exercise the primary action in each variant and verify its destination against the live purchase path.
- With a browser tool in place of Playwright, check overflow, console, axe and `scripts/placement.js`. Without a browser, complete the static check and report the visual checks still open.
- In the rationale, record the live baseline, focal point, click count, image crop and trade-off for each variant.

## Deliver

Use the feature's ignored scratch folder, the workspace's `tmp/prototypes/` or the environment's output folder. Verify `git check-ignore -q <path>` in a Git checkout. If the path is tracked or unignored, use `tuinmaximaal-prototypes/` in the system temp folder.

Include the variants source and rationale beside the built HTML. In the handover list each variant and its trade-off, explain the switcher and `?variant=B`, and name placeholders. For feedback, follow [iterate](../iterate.md).
