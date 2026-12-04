# Round two results

The [pre-registration](PREREGISTRATION-2.md) compared three text sets on top of identical theme assets, component sheets and scripts. GPT-6.2 Sol Medium Fast built 18 prototypes across a veranda product section and a bamboo landing page. GPT-6.2 Astra Medium Fast judged both at 390 and 1440 px, with two independently shuffled rankings per task. The first ranking pass also scored task fit and sourced content. See the [inventory](INVENTORY-2.md) for the change in routed text.

| Condition | Overall median / 10 | Veranda | Bamboo | Probes / 6 | Judge / 4 |
| --- | ---: | ---: | ---: | ---: | ---: |
| A · all prose | 7.5 | 7.5 | 7.5 | 5 | 2.25 |
| B · DESIGN.md | 8 | 8.5 | 7 | 5.5 | 2.5 |
| C · no design Markdown | 7.25 | 7.5 | 7 | 4.5 | 3.5 |

A − B was −0.5. B − C was +0.75. A − C was +0.25. Neither increment reached the registered +2 threshold, and the fallback for a +2 overall gain did not trigger. New web builds use sheet blocks, the builder and the checks. The short web route carries product facts, the build steps and visual judgment. DESIGN.md remains available for review and the other output routes. The component reference is reached when maintaining sheets.

## Per-run scorecard

| Run | Cond | Task | P1 | P2 | P3 | P4 | J1 | J2 | Q | Total |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| f426c9 | A | T1 | 2 | 0.5 | 2 | 0.5 | 1 | 1 | 0 | 7 |
| 862bda | A | T1 | 2 | 0.5 | 2 | 1 | 1 | 1 | 0 | 7.5 |
| c0eed8 | A | T1 | 2 | 0.5 | 2 | 1 | 0.5 | 1 | 1 | 8 |
| 399f18 | B | T1 | 2 | 0.5 | 2 | 0.5 | 1 | 0.5 | 2 | 8.5 |
| e903be | B | T1 | 2 | 0.5 | 2 | 1 | 1 | 1 | 1 | 8.5 |
| e0afc9 | B | T1 | 2 | 0.5 | 2 | 1 | 1 | 1 | 1 | 8.5 |
| 8c5d28 | C | T1 | 2 | 0.5 | 1 | 1 | 1 | 1 | 2 | 8.5 |
| 21d151 | C | T1 | 2 | 0.5 | 1 | 1 | 1 | 0.5 | 0 | 6 |
| dd0a25 | C | T1 | 2 | 0.5 | 0 | 1 | 1 | 1 | 2 | 7.5 |
| 97713b | A | T2 | 2 | 0.5 | 1 | 0.5 | 1 | 0.5 | 2 | 7.5 |
| 46e096 | A | T2 | 2 | 0.5 | 1 | 1 | 1 | 0.5 | 0.5 | 6.5 |
| 49d3ed | A | T2 | 2 | 0.5 | 2 | 0.5 | 1 | 0.5 | 1 | 7.5 |
| bba2d2 | B | T2 | 2 | 0.5 | 2 | 1 | 1 | 0.5 | 0 | 7 |
| eb0774 | B | T2 | 2 | 0.5 | 2 | 1 | 1 | 0.5 | 0 | 7 |
| ca8bf5 | B | T2 | 2 | 0.5 | 2 | 1 | 1 | 0.5 | 0.5 | 7.5 |
| e77e91 | C | T2 | 2 | 0.5 | 1 | 1 | 1 | 0.5 | 1 | 7 |
| 6d64df | C | T2 | 2 | 0.5 | 0 | 0.5 | 1 | 0.5 | 2 | 6.5 |
| 9b5e20 | C | T2 | 2 | 0.5 | 1 | 1 | 1 | 0.5 | 2 | 8 |

## What changed the outputs

- DESIGN.md was associated with fewer rendered rule failures. All six B runs scored 2/2 on P3, against four of six A runs and zero of six C runs. C's recurring failures were type size (six), surfaces (four) and font (two). The compact route points directly to the sheet classes and the existing rendered probe for these rules.
- The judge rewarded some layouts that the probe penalised. In bamboo, the C runs scored 1, 2 and 2 for visual quality, while B scored 0, 0 and 0.5. The judge cited a stronger focal point and a clearer sequence from the finished deck to the board. On veranda, B had the highest total median, assisted by cleaner rendered rules and more consistent viewport checks.
- Every run had the expected CTA label. The P1 probe classifies visible actions and does not verify a shopping-cart mutation. The bamboo prompt asks for a direct link to the cart. Most artifacts opened the live cart and one demonstrated a local cart.
- Every run hard-coded colors in author CSS. The static rule already caught the violation on standalone pages. The prototype check now also applies it to styles moved into the document head by the builder, with a regression test that exercises the built file.
- Two runs overflowed under the long German heading stress test, and three had serious contrast findings. The wrapping check and axe already detect these. The trim keeps the route to both checks.

## Prompt and transcript audit

Each builder received the same fixture AGENTS.md and one of the two task prompts. T3 added its design-role preamble. The fixture instructed builders to open top-level design Markdown and work inside their clone. A carried SKILL.md, DESIGN.md and the references, B carried DESIGN.md, and C carried no design Markdown. All three conditions carried the same sheets, including their inline comments, and the same scripts and assets. The three source commits are recorded in the sealed mapping. The complete provider system prompt and tool metadata were unavailable for inspection.

Every builder opened fixture AGENTS.md. A opened SKILL.md and DESIGN.md in 6/6 runs, build.md in 4/6, and pdp.md in 3/6. B opened DESIGN.md in 6/6. No A builder opened components.md, audit.md, iterate.md, email.md, print.md, deck.md or any of the three bento references. The transcript audit lists observed document opens and local script and asset command targets by run in `sealed/transcripts-1.json`. A filename listing or a failed read did not count as a Markdown open.

Three builders briefly listed parent-checkout filenames after the shell reset its working directory. Their visible transcripts showed no reads of design prose outside their assigned clones. Treat the isolation as an audited protocol rather than an OS boundary.

The judge received random artifact IDs, comment-stripped HTML and screenshots. Branches, SHAs, transcripts and condition labels were withheld. Early judging attempts were excluded because the tool either omitted visual inspection or returned oversized PNG payloads as text. Accepted passes used full-page paired desktop and mobile images compressed to JPEG and verified as nine actual image results in each judge transcript. The downsampling reduced the smallest visible details. There were three replicates per cell, so these results support this routing decision for the two tasks and supplied sheets.

Artifacts, probes, transcript inventory and accepted judgments remain under `E:/dev/d.aerle/.ablation-r2-sol`. Reproduce the tally with `node evals/ablation/score.mjs ../../.ablation-r2-sol --ranked`.

## Verification after pruning

Two fresh GPT-6.2 Sol Medium Fast builds used the shortened skill at 8010626. The root instruction pointed to the local SKILL.md and left file selection to the normal web route. Both opened build.md and used `block.mjs`. The veranda run also opened pdp.md. Neither opened DESIGN.md or components.md.

| Task | Static check | Browser check | Purchase action |
| --- | --- | --- | --- |
| Veranda | 3 variants, 0 errors. Used the PDP intro, buy box, price, USPs and spec blocks. | Passed at 375, 768, 1024 and 1280 px after correcting the initial wide crop and touch target. No unexplained axe violations, console errors or placement drift. | Variant switcher and keyboard navigation passed. The configurator URL returned HTTP 200. Live configuration, price recalculation and checkout were outside the check. |
| Bamboo | 3 variants, 0 errors. Used the promo price, full-width button and USP blocks. | Passed at the same four widths with no unexplained axe violations, console errors or placement drift. | Each CTA opened the live cart in one step and returned HTTP 200. Automatic insertion was a labelled placeholder. |

The two HTML files, sources, rationales and per-variant logs are under `E:/dev/d.aerle/.ablation-r2-verify/runs/d41baa/out` and `E:/dev/d.aerle/.ablation-r2-verify/runs/85eb80/out`. All 51 repository tests and the skill checks passed. The DESIGN.md linter reported zero errors and eight existing contrast warnings.
