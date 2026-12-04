# Review: look before you deliver

<!-- The screenshot protocol is adapted from julianoczkowski/designer-skills (design-review); see ../NOTICE.md. -->

Runs before every delivery of a web build, in every round. Scripts measure; the review is looking at the screenshots.

## 1. Smoke pass

`node scripts/shoot.mjs <file>` writes full-page screenshots of each variant at 375 and 1280, one at 375 with everything open (disclosures, drawers, dialogs, popovers), and reports console errors, horizontal overflow on the page and inside open overlays, and the longest German product name in the first heading. Add `--widths 375,768,1280` when the layout changes at tablet width.

With a browser tool instead of Playwright, do the same by hand. Without any browser, ask the user for screenshots at 375 and 1280, or list the pass on the `Not checked here` line.

Done when the report shows no overflow and no console errors, or each one is explained in the hand-over.

## 2. Look

Open every screenshot at full size, each variant, and hold it against:

- **The brief.** The question is answered, the Fixed items are there, every fact matches its source, and the variants really differ in structure.
- **The baseline.** Where the brief says a part holds (the latest product page, the previous version), it looks the same: same blocks, order, spacing and states.
- **The rules feedback catches most** ([DESIGN.md](../DESIGN.md)): radii at or under `rounded-2`; body text `text-3.75`; only token colours; orange off buttons and small text; one focal point, and on a product surface the photo and price box lead; the purchase path from [PRODUCT.md](../PRODUCT.md).
- **The craft.** Each control has its states; images are cropped where the subject is; the layout stacks in a sensible order on the phone; the primary action works and lands where the purchase path says. Contrast follows DESIGN.md → Contrast: its known pairs are a theme note, every other failure is fixed.

Done when every screenshot has been looked at and every miss is fixed, or named in the hand-over with the reason it stays.

## 3. Report

In the hand-over, list what the pass found and what you fixed. Close with `Not checked here: <skipped checks and fallbacks, or none>`.
