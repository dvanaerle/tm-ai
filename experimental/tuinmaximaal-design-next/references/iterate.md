# Iterate: rounds of feedback, for every output

## Files

In the scratch folder ([prototype.md → Files](prototype.md#files)), beside `BRIEF.md`:

- One file per round, `-vN` in the name (`<name>-vN.variants.html` and its build for the web). The previous version stays untouched.
- `DECISIONS.md`, the **ledger**: one line per decision under **Accepted**, **Rejected** or **Open**, each with the version it was made in.

## Each round

1. **Read the ledger and the brief** before touching the design. Every accepted item, and every part of the baseline the brief says holds, stays in the new version unless the user changes it.
2. **Split the feedback into numbered items**, one per point, with each screenshot tied to its item. A remark ("the badge, not angled, white text") is an item, and so is every example the user attaches: the report says where it shows in the new version. Tag each item `rule` when the skill already said it and the last version missed it, `sheet` when the version copied a sheet faithfully and the sheet itself was wrong, `new` when nothing covered it. Ask before building where an item is ambiguous.
3. **Build the version** from the previous one. "The header from B with the buy box from C" is a version too, and so is a new set of variants around the direction the user liked. On a product page, run [pdp.md → Content audit](pdp.md#content-audit) on each new or changed block.
4. **Check for regressions** against the ledger's Accepted list, item by item; the product name, the primary action and every element an earlier round brought back are the usual casualties.
5. **Review** with [review.md](review.md) (web) or the output's own check. When the prototype has interaction, keep a states view (`?variant=states`): every control in default, hover, focus, pressed, success, error and disabled, side by side.
6. **Report** as a checklist: each item with its tag, what changed and where to see it; an item not done says why. Then a separate **My own calls (veto any)** list for every change the user didn't ask for, then the open questions.

   Own calls stay small: polish inside an item the user handed over ("use your recommendation"). Removing or reworking an element the user accepted, or one the baseline has, is a **Voorstel**: it goes in the report with its reason and stays out of the design until the user says yes.
7. **Update the ledger**: new accepted and rejected items, and answered questions.

When a round runs in a subagent, its brief holds `BRIEF.md`, the ledger, the numbered items and the previous version's path, and its report is the checklist.

## Evidence

Every choice that claims a conversion effect names its source and a grade: an A/B test with numbers, research such as Baymard, or a judgement call. Free pages of paywalled test libraries (Evidoo, GoodUI) scramble the numbers for non-members: cite only that a test exists. Coolblue's patterns count as tested practice. Where the user asks for it, the prototype shows the evidence per block behind a toggle in the switcher.

## Hand-off to implementation

List the changes against the live page in two groups: design decisions from the ledger, and incidental differences (copy, labels, button texts, data). Only the first group goes into the build; the second stays as on the live site unless the user approves it. Name the prototype-only classes the design uses (each sheet's header lists them): they are theme work. Then offer the reusable blocks as proposals ([promote.md](promote.md)).
