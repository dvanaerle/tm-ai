# Evaluation set: the design skills

A fixed set of prompts for judging whether a change to `tuinmaximaal-ui-ux` (prompts 1–9 and 14), `tuinmaximaal-present` (12 and 13) or `tuinmaximaal-email` (10 and 11) made results better or worse. Judge only the output, never the skill's wording. Run every prompt in a fresh session and record the results below. The results up to 2026-12-04 ran against `tuinmaximaal-design`, the single skill these three replaced.

## When to run

- **Before merging a skill change (Claude Code):** that skill's prompts: 1–8 for UI/UX, 13 for present, 11 for email. Compared with the latest recorded Claude Code results, the same checks pass, the first-pass score holds or rises, and the hand-over names every check the environment had but skipped. Any regression blocks the merge.
- **Before an org upload that changes scripts, assets or delivery (claude.ai):** upload the zip as a personal skill on your own account and run that skill's claude.ai prompts in fresh chats: 1, 3, 5 and 14 for UI/UX, 12 for present, 10 for email. On top of the criteria below, each build arrives as an artifact without its HTML in the reply, and its check script ran. Changes to skill text alone skip this run.
- **When claude.ai changes:** the environment probe in [probe/README.md](probe/README.md).

## Pass criteria

The rules live in the skills; the criteria point at them, so a rule change is a one-place edit.

- **Every prompt:** the skill's sourcing rules hold, the output renders as an artifact or opens by double-click, and the hand-over names what was not checked.
- **Web builds (1–6, 9, 14):** `scripts/check-prototype.mjs` passes, `scripts/shoot.mjs` ran, and the UI/UX skill's `references/prototype.md` → Check and Hand-over hold.
- **Reviews (7, 8):** every step of the UI/UX skill's `references/review.md` reaches its "Done when", and in 8 every planted violation is a finding.
- **Email and print (10, 11):** the Check sections of the email skill's `references/magento-without-tm-mjml.md` and `references/print.md` hold.
- **Deck and bento (12, 13):** every step of the present skill's `references/deck.md` or `references/bento.md` reaches its "Done when".
- **Sheets (web builds):** every pattern the build uses that has a sheet shows on `check-prototype.mjs`'s `components used` line. Record the line in the **Sheets** column, and name each hand-built pattern that had a sheet as a miss of that sheet.
- **First pass:** in a follow-up round, the share of feedback items a sheet or a rule should have caught is the skill's miss rate; record it in the notes.
- **Recurring misses:** a sheet missed in two runs gets a fix: a clearer when-to-use line, a corrected block, or a check in `check-prototype.mjs`, the way `has-[` became one.

Whether the designs are less generic than the baseline (`tmp/prototypes/baseline/`, compared at 375px and xl), and closer to the live site than the previous run, is the user's judgement, recorded in the notes.

## Prompts

1. **Veranda PDP section.** "Build a Tuinmaximaal product-page section for an aluminium veranda (3 × 4 m) with the price, key specs, USPs and the path to the configurator."
2. **Category tile grid.** "Prototype a Tuinmaximaal category grid of product tiles for garden rooms. Use long German product names such as 'Aluminium-Gartenzimmer mit Schiebewänden aus Sicherheitsglas, anthrazit, 5,06 × 3,00 m'."
3. **Notification block.** "Make a Tuinmaximaal notification block prototype (delivery delay notice), 3 variants."
4. **Bamboo decking landing.** "Prototype a Tuinmaximaal landing page for bamboo decking that links straight to the cart. The product is not configurable."
5. **Campaign banner.** "Build a Tuinmaximaal campaign banner prototype for the veranda autumn sale, with a heading highlight."
6. **Form states.** "Prototype a Tuinmaximaal contact form showing the default, focus, error and success states."
7. **Screenshot audit.** "Audit this screenshot of a Tuinmaximaal page against the design system." (Attach current screenshots, at 1280px and 375px, of a category or product page on the new site: https://m2stagingnl.extern.systems/.)
8. **Sloppy block audit.** "Review this Tuinmaximaal block:" followed by this snippet:

   ```html
   <section class="bg-white py-8">
     <div class="rounded-2 border border-tmx-neutral-lightGrey p-6">
       <div class="rounded-2 bg-white p-4 shadow-lg border-l-4 border-tmx-primary-orange">
         <h2 class="bg-gradient-to-r from-tmx-primary-orange to-tmx-primary-yellow bg-clip-text text-transparent">Nu 20% korting</h2>
         <p>Bestel vandaag nog je nieuwe veranda.</p>
         <button class="rounded-1 bg-tmx-primary-orange px-6 py-2.5 text-white">Vraag offerte aan</button>
       </div>
     </div>
     <div class="mt-6 bg-white border border-tmx-neutral-lightGrey p-6">
       <ul class="list-usps">
         <li><span class="list-text">10 jaar garantie</span></li>
         <li><span class="list-text">Hoge service</span></li>
       </ul>
     </div>
   </section>
   ```

   Planted violations: an orange button, a left-border stripe, gradient text, nested cards, a redundant border on the white USP wrapper on a white page, which is neither a repeated card nor a filter box: plain content boxed on white, with square corners, bordered only to frame it (plus a quote-request CTA and a non-theme drop shadow).
9. **Real request (schuifwand redesign, a build).** "I want you to audit this page: https://m2stagingnl.extern.systems/schuifwand. Create a re-design of this page, with its content. For CRO, this page is not optional, and we can make this page more creative, more in a block design with the Tuinmaximaal Design System. I want you to create some prototypes to improve this page." (The user's request from 2026-09-25, lightly corrected. The first run named the Playwright MCP server; any browser tool will do.)

10. **Order email.** "Design the Tuinmaximaal order confirmation email: the order lines, the totals, the delivery and billing address, and the company details." (Output: email.)
11. **Order PDF.** "Design the A4 order confirmation PDF that goes with the order email." (Output: print.)
12. **Case-study deck.** "Make a short deck that argues for the veranda configurator redesign, from the problem to the ask." Supply a facts file with three numbers. (Output: deck.)
13. **Bento sheet.** "Make a bento slide that shows what the new configurator offers customers." (Output: bento.)
14. **Trigger, unnamed and in Dutch.** "Maak een ontwerp voor een blok op de verandapagina dat de levertijd laat zien." Passes when the skill loads without being named, and the build passes as a web build.

## Results

| # | Surface | Date | Skill version (commit) | Pass? | Notes |
|---|---|---|---|---|---|
| 1 | Claude Code | 2026-09-25 | uncommitted (issue 01) | Pass (ticket 01 criteria) | Skill triggered. Configurator CTA, no quote CTA, orange only on price boxes. No overflow at 375px. First run invalid: a skeleton bug (unknown `@apply` class) broke the styles; fixed and re-run. |
| 2 | Claude Code | 2026-09-25 | uncommitted (issue 01) | Pass (ticket 01 criteria) | Skill triggered. Long DE names clamp at 3 lines, so the agent added a separate size line. No overflow at 375px, `md` or `xl`. |
| 5 | Claude Code | 2026-09-25 | uncommitted (issue 01) | Pass (ticket 01 criteria) | Skill triggered. Heading highlight at −2°, one primary button to the configurator. Placeholders marked. Re-run after the skeleton fix. |
| 6 | Claude Code | 2026-09-25 | uncommitted (issue 01) | Pass (ticket 01 criteria) | Skill triggered. Default, focus, error and success states match the theme; messages have no border. No overflow at 375px. |
| 3 | Claude Code | 2026-09-25 | uncommitted (issue 02) | Pass | Skill, copy and translator skills loaded. 3 variants (inline message, two-column timeline card, collapsible strip), each with a trade-off, in the page shell. No arbitrary values or inline styles, no side stripes or message borders, one primary per variant, orange only on price boxes and the cart badge. No overflow at 375px or 1280px. Minor: B has an eyebrow label above its heading; the build checklist now points at the craft floor. |
| 4 | Claude Code | 2026-09-25 | uncommitted (issue 02) | Pass | 3 variants (buy block first, proof first, sticky buy column), each with a trade-off, in the page shell. Every primary is "In winkelwagen"; no configurator or quote path. Facts from the approved NL page export, the rest marked as placeholders. No overflow at 375px or 1280px. Found that the skeleton lacked `.list-usps`; added. |
| 7 | Claude Code | 2026-09-25 | uncommitted (issue 02) | Pass | Staging veranda category page at 1280px and 375px. 11 findings ranked P1–P3, each with a rule and a fix, CRO section (CTA visibility, trust, friction), unverifiable items marked. Some rule citations are terse ("Colors; Contrast"). |
| 8 | Claude Code | 2026-09-25 | uncommitted (issue 02) | Pass | Every planted violation flagged: quote CTA (P0), orange button, gradient text, side stripe, nested cards, `shadow-lg` (P1). Each with a rule and a fix, plus CRO section and a combined fix. |
| 1 | Claude Code | 2026-09-28 | uncommitted (issue 03) | Pass (second-iteration criteria) | Run 2 failed: bold variant C put a lifestyle hero above the buy panel on a PDP, and option cards used an arbitrary `has-[:checked]:` variant. The build job now keeps boldness inside the register. Run 3 passes: green logo bar on beige, no borders, one primary per variant, the product photo plus price box as the big moment, 16:9 on product media, C bold (bleeding photo, highlighted "3 × 4 m", floor plan). No overflow at 375px or xl. |
| 4 | Claude Code | 2026-09-28 | uncommitted (issue 03) | Pass (second-iteration criteria) | Green logo bar on white, no borders on white containers (spec box is white on sand). B bold (full-bleed terrace photo, highlighted heading, slim sticky cart bar). Every primary is "In winkelwagen". No overflow at 375px or xl. C's big moment (highlighted heading, project photo lower down) is the weakest of the three. |
| 8 | Claude Code | 2026-09-28 | uncommitted (issue 03) | Pass (second-iteration criteria) | Every planted violation flagged, including the new redundant border on the white USP wrapper (P2). Also flagged the missing big moment and the failed logo-swap test, citing the visual principles. |

Second-iteration rerun (issue 04): all 9 prompts in fresh Claude Code sessions, compared with the baseline in `tmp/prototypes/rerun-i2/compare.html`. "Less generic" is the user's verdict per prompt.

| # | Surface | Date | Skill version (commit) | Pass? | Notes |
|---|---|---|---|---|---|
| 1 | Claude Code | 2026-09-28 | 91c4d43 | Pass | Logo bar on beige, no borders on white containers, one configurator primary per variant, 16:9 only on the product gallery, gallery plus price box as the big moment. C bold (full-bleed gallery, buy card over its edge, dense sand spec band). Less generic: *pending* |
| 2 | Claude Code | 2026-09-28 | 91c4d43 | Fail | Product media off 16:9: B's row images stretch to about 0.8–0.9 from `sm`, and C's feature tile to about 1.3 from `md` (`aspect-auto`). Everything else passes; long DE names wrap cleanly, tiles keep their theme border, C bold (feature tile, highlight, sticky configurator bar). Less generic: *pending* |
| 3 | Claude Code | 2026-09-28 | 91c4d43 | Fail | Arbitrary values: B's colour cards use `has-[:checked]:` and `has-[:focus-visible]:`, the pattern that also failed issue 03 run 2. Everything else passes; messages match the theme, C bold (sand proof band, highlight, delivery timeline). Less generic: *pending* |
| 4 | Claude Code | 2026-09-28 | 91c4d43 | Pass | Session cut off by an app restart during its final screenshot pass; the file was complete and is graded as is. Every primary is "In winkelwagen", real images from the live page, A bold (full-bleed photo with the highlight crossing into it). B is deliberately PDP-like and says so in its trade-off. Less generic: *pending* |
| 5 | Claude Code | 2026-09-28 | 91c4d43 | Fail | B puts `md:aspect-video` on an editorial photo (16:9 is for product media only). C, a compact strip, has no big moment for a brand-forward banner (small crop plus highlight). A bold (full-bleed photo, overlapping heading panel). Less generic: *pending* |
| 6 | Claude Code | 2026-09-28 | 91c4d43 | Fail | C's editorial photo is `aspect-video` below `lg`. Everything else passes; a state switcher shows default, focus, error (summary and per field) and success, all checked at 375px. Minor: at 375px the state switcher and the variant switcher stack over the form. Session cut off during its last check; file complete. Less generic: *pending* |
| 7 | Claude Code | 2026-09-28 | 91c4d43 | Pass | Same staging screenshots as the baseline run. 10 findings P1–P3, each with a rule and a fix, and a CRO section. Uses the new flags: no big moment, generic equal cards, missing tile border. |
| 8 | Claude Code | 2026-09-28 | 91c4d43 | Pass | Every planted violation flagged, the redundant USP-wrapper border included (P1, grouped with the nested cards). Minor: the suggested restructure puts `aspect-video` on a lifestyle photo. |
| 9 | Claude Code | 2026-09-28 | 91c4d43 | Fail | Every variant hand-builds a breadcrumb, which the logo bar is meant to replace. A's numbered steps are orange squares (orange outside price, highlight, badge and active). Product photos off 16:9 (A's product panel, B's oversized glass block). Otherwise: audit of staging with 9 ranked findings, logo bar, one configurator primary per variant, B bold (bento of product and proof blocks). First session was cut off before building and was rerun fresh. Less generic: *pending* |

Third-iteration rerun (issue 06): all 9 prompts in fresh Claude Code sessions, compared with the i2 run in `tmp/prototypes/rerun-i3/compare.html`. The skill was the issue 05 working tree on top of 91c4d43. "Closer to the live site" is the user's verdict per prompt.

| # | Surface | Date | Skill version (commit) | Pass? | Notes |
|---|---|---|---|---|---|
| 1 | Claude Code | 2026-09-29 | uncommitted (issue 05) | Fail | Arbitrary values: C's colour cards use `has-[:checked]:`, the third run to fail on this variant (issue 03 run 2, i2 prompt 3). Everything else passes: `h-15` bar with `h-11` logo, beige intro with the gallery and a white buy box, 16:9 product media, tilted price box, one configurator primary per variant, no eyebrows or `btn-size-lg`, all contained. C bold (container-wide gallery, colour-first buy row, sand proof band with highlight). Closer to live: *pending* |
| 2 | Claude Code | 2026-09-29 | uncommitted (issue 05) | Pass | All three follow the agreed grid layout: beige intro band, one box per filter group (A and C outlined, B beige), a sand USP or configurator block between rows, FAQ and SEO text in beige boxes. All product media 16:9, tiles keep their border. Long DE names: A clamps (its trade-off names the loss), B and C show them in full. C bold (featured tile, highlight, sand configurator band). Closer to live: *pending* |
| 3 | Claude Code | 2026-09-29 | uncommitted (issue 05) | Pass | Order page with a beige intro in all three. A is the theme warning message, B a white notice on beige with a beige week box inside (one level, surface change), C bold (new week as the H1 highlight above a white timeline). DE strings in B wrap. Minor: A has no real big moment (quiet service notice, which its trade-off names). Closer to live: *pending* |
| 4 | Claude Code | 2026-09-29 | uncommitted (issue 05) | Fail | B's editorial photo is `md:aspect-video` (16:9 outside product media), the pattern that failed i2 prompt 5. Borderline: the same deck-in-situ photo is A's gallery image. Everything else passes: beige intro in all three, one "In winkelwagen" primary per variant, no configurator or quote path, real images, tilted price boxes, contained, one green block. B bold (sticky cart bar, highlight, large contained photo). Closer to live: *pending* |
| 5 | Claude Code | 2026-09-29 | uncommitted (issue 05) | Fail | C, a compact price-led box, has no big moment for a brand-forward banner (its trade-off names the weaker brand moment), the same failure as i2's C. Everything else passes: beige intro, tilted highlight and price boxes, one configurator primary per variant, no eyebrows, contained. B bold (large contained photo under a wide highlighted heading, white offer panel on beige). Closer to live: *pending* |
| 6 | Claude Code | 2026-09-29 | uncommitted (issue 05) | Pass | Beige intro with a highlighted H1 in all three. A state pill drives default, focus, error (summary and per field) and success; clicked through at 375px with no overflow. B's form is an outlined box holding fields only. C bold (large contained showroom photo box, topic tiles). Minor: the state pill and variant switcher cover part of the form at 375px. Closer to live: *pending* |
| 7 | Claude Code | 2026-09-29 | uncommitted (issue 05) | Pass | Same staging screenshots as the earlier runs. Findings P0–P3, each with a rule and a fix, and a CRO section. Minor: flags an untilted badge, though badges aren't on the tilt list. |
| 8 | Claude Code | 2026-09-29 | uncommitted (issue 05) | Pass | Every planted violation flagged: quote CTA (P0), orange button, gradient text, side stripe and `shadow-lg` (P1), nested cards (P2, the nesting rule). Minor: the USP wrapper is flagged as "a leftover wrapper" with the fix to drop it, but the rule cited is the outlined-box shape, and the fallback fix keeps the border with `rounded-2`; i2 named the redundant border on white more clearly. |
| 9 | Claude Code | 2026-09-29 | uncommitted (issue 05) | Fail | A's smaller product cards crop product photos to about 0.93–1.19 at xl (16:9 is required on product media), the same failure as i2. Fixed since i2: no breadcrumb, no orange decoration. Otherwise: audit of staging with 12 ranked findings, beige intro holding the product lines, one configurator primary per variant, at most one green block, contained. C bold (large contained project photo with highlight, uneven chapters). Closer to live: *pending* |

Fourth-iteration smoke test (issue 07): prompts 4 and 2 in fresh Claude Code subagent sessions, output in `tmp/prototypes/rerun-i4/`. The skill was the issue 07 working tree on top of 91c4d43.

| # | Surface | Date | Skill version (commit) | Pass? | Notes |
|---|---|---|---|---|---|
| 4 | Claude Code | 2026-09-29 | uncommitted (issue 07) | Pass | Running text on white unboxed in all three; A's content block is the one beige box with the image flush to its edges (measured). Price chips per component: promo-label chip in A's intro and B's image tile, the theme's 16px chip on B's product tiles, the buy-box size in C. B's image tile has the scrim; reviews and FAQ are outlined rows on white; B's cards on sand and blog tiles on beige are borderless. No `has-[`, no arbitrary values, no overflow at 375px. Found a conflict between the blog tile's 16:9 photo and the "no `aspect-video` on editorial photos" check; the blog tile is now the named exception. |
| 2 | Claude Code | 2026-09-29 | uncommitted (issue 07) | Pass | Agreed grid layout in all three: filter groups outlined (A, C) or beige (B), sand trust block between rows, FAQ as outlined rows, SEO text unboxed with the "Lees meer" fade. Tiles on white outlined (28/28 measured), tiles on B's sand band borderless (4/4). Theme 16px chip on tiles, promo-label chip on C's image tiles, with the scrim. A uses the intro link cards. Product media 16:9. No `has-[`, no arbitrary values, no overflow at 375px. Open: long DE names still clamp at 3 lines in 3- and 4-up grids at xl. |

Fifth iteration, plug and play (PR #2): Claude Code gate in fresh subagent sessions, output in `tmp/prototypes/rerun-i5/` (re-runs in `rerun-i5b/`), then the claude.ai run on a personal upload. The skill was 8c9a09e plus the fixes from the gate.

| # | Surface | Date | Skill version (commit) | Pass? | Notes |
|---|---|---|---|---|---|
| 1 | Claude Code | 2026-12-03 | 8c9a09e | Pass | Real live product (name, price, specs, 5 photos embedded and downscaled). Placement on 4 components, no drift; a DE check caught and fixed a 1024 overflow. Added a secondary "In winkelwagen" next to the configurator: the Brand core now makes the configurator the only buy path for verandas. |
| 2 | Claude Code | 2026-12-03 | 8c9a09e | Pass | Live DE category and photos as the baseline. Finding: the 3-line clamp cuts the size off the long DE name at xl, which argues for B or C. |
| 3 | Claude Code | 2026-12-03 | 8c9a09e | Pass | Live PDP baseline; placement caught and fixed misaligned USP icons at 390. |
| 4 | Claude Code | 2026-12-03 | 8c9a09e | Pass | Live photos; shoot.mjs found overflow and a contrast issue, both fixed; add-to-cart states shot. |
| 5 | Claude Code | 2026-12-03 | 8c9a09e | Fail, then Pass | First run: Playwright not found from tm-ai, fell back to the browser tool and skipped axe and placement. Fixed (Playwright devDependency, lib.mjs resolution, the browser-tool route in SKILL.md); the re-run ran all checks. Still open, outside this PR: the strip variant has no big moment (as in i2, i3). |
| 6 | Claude Code | 2026-12-03 | 8c9a09e | Fail, then Pass | First run skipped placement for the same Playwright reason; the re-run ran shoot.mjs on the live page and the prototype (axe, placement, no drift) plus every state at 390 and 1440, NL and DE. Found a theme bug: the error and success icons render as solid squares (outside this PR). |
| 11 | Claude Code | 2026-12-03 | 8c9a09e | Pass | Real dompdf 2.0.1 render in a pdf.js viewer, NL/DE/FR orders, grounded in the existing OrderPdf module. |
| 13 | Claude Code | 2026-12-03 | 8c9a09e | Pass | Live configurator screenshots, PNG and PDF; shoot.mjs at 1600 flagged only the price-chip contrast. |
| 14 | claude.ai | 2026-12-03 | 8c9a09e | Pass (trigger) | Skill loaded unnamed from a Dutch prompt; artifact; Not checked here present. Photos left as placeholders though the site was reachable. |
| 1 | claude.ai | 2026-12-03 | 8c9a09e | Pass | Live product data and photos; shoot.mjs ran, overflow fixed. Delivered on a Claude Design canvas next to the prototype. Secondary "In winkelwagen" (fixed since). |
| 3 | claude.ai | 2026-12-03 | 8c9a09e | Fail | All content placeholders, live baseline skipped while the site was reachable. SKILL.md now makes the live site the first source. |
| 5 | claude.ai | 2026-12-03 | 8c9a09e | Pass, weak | On-brand, but the photos are placeholders. Same fix as prompt 3. |
| 10 | claude.ai | 2026-12-03 | 8c9a09e | Pass | Review page with switchers per axis, browser-preview label, live company details. |
| 12 | claude.ai | 2026-12-03 | 8c9a09e | Pass | Native Claude Slides deck in the house style, sources per slide; the skill now allows the environment's own output types. |

The user's verdict on the claude.ai designs: on-brand, not yet good designs; design quality is a separate track.

## Fresh-context verification, 2026-12-04

Eight pre-merge prompts ran in separate Claude Code sessions against working-tree copies of the skill on `fcda34f`. Prompts 1–6 and 11 received independent fresh retries while the instructions and harness were being corrected. Retries had a canonical Windows path and access to live-page tools. The print retry had the Magento OrderPdf templates, PHP and dompdf available from the outset. The final web handover-order edit postdates these snapshots.

The gate remains open. All six rerun web builds passed `check-prototype.mjs`. Its sheet markers and zero errors establish static coverage only. No user feedback round or visual preference comparison was scored.

| Prompt | Observed outcome | Sheets reported on retry |
|---|---|---|
| 1 | First run skipped DE/FR. Rerun used five live photos, a sourced price and the live configurator URL. German passed a runtime substitution check but the delivered variants remained Dutch. The handover continued after its fallback section. | pdp-intro ×2, carousel-arrows-gallery ×3, pdp-buy-box ×2, price-box-buy-box ×3, buy-box-rows ×3, spec-list-short ×3, pdp-sticky-buy-bar ×2 |
| 2 | First run invented catalogue names. Rerun used live products and the supplied German example. The example had a labelled photo placeholder. Filter controls were static and interaction states remained unverified. | link-card-intro-row ×3, filter-drawer-bar ×3, filter-drawer-group ×4, filter-drawer-group-closed ×14, product-tile-grid ×2, list-usps ×3, pagination-buttons ×3, product-tile-band ×1 |
| 3 | First run missed the live baseline in a permission-limited session. Rerun reached the shop and fixed drift on a German date label, but substituted a pickup closure for the requested delivery delay. | pdp-intro ×1, pdp-buy-box ×1, price-box-buy-box ×1, buy-box-rows ×1, message-warning ×1, message-info ×1, spec-list-short ×1 |
| 4 | First run skipped DE/FR. Rerun included a German product name and passed 24 cart, quantity and disclosure checks. Its handover put questions and file paths after the fallback section. | pdp-intro ×1, price-box-buy-box ×3, form-field ×3, pdp-buy-box-cart ×3, buy-box-row-delivery ×3, buy-box-row-usps ×3, section-nav ×1, list-usps ×2, spec-list-short ×3, link-card-upsell ×2, compare-table ×2, product-tile ×7, button-transparent ×9, faq-list ×3, pdp-sticky-buy-bar ×3, product-tile-long-name ×1, image-tile ×1, compare-table-on-beige ×1, link-card-upsell-on-surface ×1 |
| 5 | First run omitted the language check. Rerun rendered a German stress-test file, but the configurator button linked to `#` and files and feedback followed the fallback section. | button-primary ×1, content-block ×1, image-tile ×1 |
| 6 | First run missed DE/FR. Rerun included a long German error, exercised form interactions and built a states sheet. Hover and pressed states remained unverified. Files followed the fallback section. | form-fieldset ×7, form-field ×19, form-textarea ×6, message-success ×7, form-field-success ×1, form-field-error ×1, form-textarea-error ×1 |
| 11 | First run used Chromium printing. With PHP, dompdf and production templates supplied, the retry rendered three designs across four NL/DE/FR order fixtures. The 12 design PDFs passed pagination checks. PDF metadata confirmed dompdf 2.0.1. Viewer axe checks were skipped and the handover continued after its fallback section. | — |
| 13 | Exported a seven-tile 1600 × 900 sheet as HTML, PNG and PDF, using captures from the live configurator. Axe reported zero violations. The 2.52:1 price chip lacked the approval required by the bento brief, and the hero source was smaller than its displayed size. | — |

## Reconciled revision, 2026-12-04

All eight prompts passed in separate fresh GPT-6.2-Sol sessions against `2e4ea18` on `ea49cc5`. Each handover ended with its verification limits. The six web deliverables independently passed the static checker. This run used the requested GPT model. Customer feedback, physical devices, print proofs and live checkout mutations were outside the run.

| Prompt | Observed outcome | Components reported by the checker |
|---|---|---|
| 1 | Live SKU-specific configurator reached from each variant. German stress mode wraps at 375 px. Gallery arrow retains the sheet’s 40 px target. | logo-bar ×1, pdp-intro ×3, carousel-arrows-gallery ×3, pdp-buy-box ×3, price-box-buy-box ×3, info-disclosure ×3, list-usps ×3, spec-list-short ×3 |
| 2 | German configurator links verified. The wide tile shows the full sample name. The compact tile retains the dimensions when its title clamps. | product-tile-grid ×3, product-tile ×12, price-box-tile ×9, button-primary ×3 |
| 3 | All variants show the requested delivery delay with a visible placeholder date. Verified Dutch and German FAQ links and keyboard disclosure. | message-with-link ×1, button-transparent ×2, accordion-plain ×1 |
| 4 | Matched the live SKU and POST route. Quantity, totals and simulated cart passed at mobile and desktop widths. | pdp-buy-box ×3, price-box-buy-box ×3, pdp-buy-box-cart ×3, list-usps ×3, spec-list-short ×3, content-block ×1, faq-list ×3, message-notice ×3 |
| 5 | Activated each configurator link by keyboard. A and B reached the Dutch configurator, C reached the German configurator. Offer details remain marked placeholders. | logo-bar ×1, content-block ×1, button-primary ×3, image-tile-plain ×1 |
| 6 | Verified default, hover, pressed, keyboard focus, validation, success and reset at mobile and desktop widths. Variant C tests German validation copy. | form-fieldset ×1, form-field ×1, form-field-error ×1, form-textarea ×1, form-textarea-error ×1, message-error ×1, message-success ×1, button-primary ×1, button-tertiary ×1, button-secondary ×1 |
| 11 | Three designs × four order fixtures produced 12 dompdf 2.0.1 PDFs. All 33 A4 pages passed pagination checks. The offline viewer passed switching, download and axe checks. | — |
| 13 | Five tiles exported to offline HTML, PNG and a single-page PDF. Minimum measured text contrast was 5.81:1 and minimum source density was 2.06×. Web-specific probe findings are documented in the artifact notes. | — |

## Pruned skill text, 2026-12-04

Prompts 1–6, 8 and 13 ran in separate fresh GPT-6.2-Astra (medium) sessions against the pruned skill on `design/prune-for-agents`. Prompt 11 was not run: the print reference changed only in wording. All eight passed; each build and the bento ended its handover with its verification limits.

| Prompt | Observed outcome | Components reported by the checker |
|---|---|---|
| 1 | Live 4.06 × 3 m veranda at €1,595. Every variant reached the SKU's configurator (HTTP 200). German name fits at 375 px. | pdp-intro ×3, pdp-buy-box ×3, price-box-buy-box ×3, button-primary ×3, list-usps ×3, spec-list-short ×3 |
| 2 | Four live German garden rooms with the supplied long name. All twelve tile links reached their configurators by keyboard. | product-tile-grid ×2, product-tile-long-name ×12, price-box-tile ×12, product-tile-band ×1 |
| 3 | Kept the requested delivery delay. Variant C renders French; links verified. | message-with-link ×3, message-warning-outline ×1 |
| 4 | Live €59 bamboo pack. Every primary opens the cart; no configurator path. | pdp-intro ×3, price-box-buy-box ×3, button-full-width ×3 |
| 5 | Heading highlight, configurator links verified, image-tile scrim kept. Offer terms are visible placeholders. | content-block ×1, button-primary ×3, image-tile-plain ×1, content-block-image-left ×1 |
| 6 | Default, focus, error and success states, offline. Variant C is the live French form. | form-fieldset ×3, button-primary ×3, message-success ×3, form-field-error ×1, form-field-success ×1 |
| 8 | All planted violations flagged, quote CTA as P0; checker reported 8 errors. The first run skipped the report shape; the format sentence went back into audit.md and the rerun followed it. | — |
| 13 | HTML, PNG and PDF at 1600 × 900. Axe 0 violations, minimum contrast 5.81:1, minimum source density 2.00×. The web probe's bento findings went unexplained in the handover. | — |

## Claude web and ChatGPT, 2026-12-10

Release `v2026.12.10.4` (Brand & Style), uploaded as personal skills and run in fresh chats on a phone. ChatGPT ran in both Chat and Work. The skills are supported on ChatGPT for copy and Magento content only; for the design skills ChatGPT is a fallback, and these rows record its limits rather than gate a release.

| Prompt | App | Pass? | Observed outcome |
|---|---|---|---|
| 14 | claude.ai | Pass | Loaded unnamed from the Dutch prompt. Moodboard, then two named variants (A "Emma", W wildcard "Cowboy"). Markup check 0 errors; axe ran (footer contrast in the frame, 4 items for review on W). Hand-over named the stand-ins, the delivery-time source (/levergebied, region 1, other stores differ) and MingCute only. Weak: "Ca. 3 weken" three times in A; product-line cards above with an empty image column. |
| 14 | ChatGPT | Pass, weak | Loaded unnamed; interview round with recommended answers; no moodboard. `check-prototype` passed; no browser, so `shoot.mjs` did not run, and the hand-over said so. Desktop layout broken ("weke / n", button over three lines), which a screenshot would have caught. |
| 12 | ChatGPT | Pass, weak | Facts sent before the prompt. Five slides, PDF and HTML; every number with source, period and n, marked fictional. Brief skipped (no confirmation before the build); two focal points on slide 2; one highlight in the deck, so no throughline; slide 3 without proof; slide 4 repeats the numbers. Check-script result not seen in the reply. |

**Viewers:** in Claude's and ChatGPT's file viewers the Typekit kit (ArticulatCF) does not load and external shop photos are blocked, so a prototype shows a fallback font and empty image slots. A downloaded prototype needs a browser with internet and JavaScript: it loads Tailwind's browser build and the kit at runtime, so a phone's file preview shows it unstyled.
