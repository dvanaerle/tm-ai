# Pre-registration: round 2, the prose next to the component sheets

Round 1 (branch `design-enforce-text`) tested the skill's prose on a skill without the component sheets. Its result doesn't carry over to `main`, where builds copy blocks from `components/` and `pages/`. A usage run of eval prompts 1–6 showed what a build reads:
- 68 KB of prose: DESIGN.md 49.5, `build.md` 9, SKILL.md 6, `components.md` 6.5.
- 8 KB of sheets.

This round asks which of that prose still earns its place once the sheets are there.

Fixed for the original launch: commit e693d1a on `design-checks-on-sheets`. The original Opus 5.5 medium batch was interrupted. Its partial outputs are excluded.

Before the replacement batch, the user switched the builder to GPT-6.2 Sol with medium effort and priority tier (Fast). All 18 replicates start fresh with that model on the same condition snapshots. The judge remains GPT-6.2 Astra with medium effort and priority tier. The tasks, rubric and prune rule below still apply.

## Conditions

Every condition carries the code: `scripts/` (including `block.mjs` and the lints), `assets/`, `components/` and `pages/`.

- **A, all prose:** SKILL.md, DESIGN.md and `references/`.
- **B, DESIGN.md only.**
- **C, no prose.**

Text sets:
- S = SKILL.md + `references/`, tested by A − B.
- D = DESIGN.md, tested by B − C.

## Runs

- **Tasks** (eval prompts 1 and 4, as in round 1):
  - T1: veranda product-page section;
  - T2: bamboo landing page that goes to the cart.
- **Replicates:** 3 per task and condition, 18 runs in total.
- **Setup:** `node evals/ablation/setup.mjs <root> --tasks T1,T2 --reps 3`. Each run gets a fresh clone in a folder with a random name, and the same AGENTS.md and prompt as round 1.

## Score (0–10 per run)

**Automated, 6 points:** P1–P4 by `grade.mjs`, exactly as in round 1.
- P1 purchase path (2)
- P2 static lint (1)
- P3 rendered lint (2)
- P4 robustness, including the long German heading (1)

**Judged, 4 points, from blinded folders:** screenshots and the source with comments stripped; random IDs only.
- **J1 task fit (0 / 0.5 / 1)** and **J2 sourced content (0 / 0.5 / 1):** scored per deliverable, with round 1's wording.
- **Q design quality (0 / 1 / 2):** ranked, not scored.
  - One judge call per task sees all 9 of that task's deliverables, in shuffled order. It ranks them 1–9 on brand fidelity (logo-swap test) and craft (one focal point, hierarchy, calm spacing, sound mobile layout).
  - Ranks 1–3 score 2, ranks 4–6 score 1, ranks 7–9 score 0.
  - Each task is judged twice with different shuffles, and Q is the mean of the two.
  - The first pass records J1 and J2 alongside its ranking. The second pass records an independent ranking. Score with `node evals/ablation/score.mjs <root> --ranked`.
  - Ranking replaces round 1's absolute J3 and J4, which gave every run the same score.

## Prune rule

Applied to the condition medians of the total:

1. Keep S only if A − B ≥ 2. Otherwise cut S down to the lines whose absence explains B's or C's recorded failures.
2. Keep D only if B − C ≥ 2. Otherwise take DESIGN.md off the web route; it stays for the outputs this eval doesn't cover.
3. If both gaps are < 2 but A − C ≥ 2: keep only the files opened in at least 4 of the 6 A runs.
4. If a smaller set beats a larger one by ≥ 2, cut the larger set regardless.

Any failure that recurs and is mechanically detectable becomes a lint or a test.

## Coverage

Only the web path: SKILL.md, `build.md`, `components.md`, `pdp.md` and DESIGN.md. Email, print, deck, bento, iterate and review are not covered and are not pruned by this round.
