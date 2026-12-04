# Review: look before you deliver

<!-- The screenshot protocol is adapted from julianoczkowski/designer-skills (design-review); see ../NOTICE.md. -->

Runs before every delivery of a web build, in every round. Scripts measure; the review is looking at the screenshots.

## 1. Smoke pass

`node scripts/shoot.mjs <file>` writes full-page screenshots of each variant at 375 and 1280, one at 375 with everything open (disclosures, drawers, dialogs, popovers), and reports console errors, horizontal overflow on the page and inside open overlays, and the longest German product name in the first heading. Add `--widths 375,768,1280` when the layout changes at tablet width.

With a browser tool instead of Playwright, do the same by hand. Without any browser, ask the user for screenshots at 375 and 1280, or list the pass on the `Not checked here` line.

Done when the report shows a clean page (no overflow, no console errors), or the hand-over explains each finding.

## 2. Look

Open every screenshot at full size, each variant, and hold it against:

- **The brief.** The question is answered, the Fixed items are there, every fact matches its source, and the variants differ in structure.
- **The ledger.** Its Accepted items are all there ([iterate.md](iterate.md)).
- **The design system:**
  - every colour, size and spacing is a token or a theme class, and every pattern with a sheet is that sheet's block;
  - text sizes come from the type scale, and no eyebrow or kicker sits above a heading;
  - each block takes the box decision and the surfaces DESIGN.md → Elevation & Depth sets;
  - one primary action per view;
  - photos are 16:9;
  - nothing is rounder than `rounded-2`, and the −2° tilt sits only where DESIGN.md → Shapes puts it;
  - the longest German strings fit at 375.

Done when every screenshot has been held against all three and every miss is fixed, or named in the hand-over with the reason it stays.

## 3. Report

In the hand-over, list what the pass found and what you fixed; skipped checks and fallbacks go on the `Not checked here` line ([SKILL.md → Delivery](../SKILL.md#delivery)).
