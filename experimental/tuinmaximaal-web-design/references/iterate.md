# Iterate: rounds of feedback

## Files

In the scratch folder ([prototype.md → Files](prototype.md#files)), beside `BRIEF.md`:

- One file per round, `-vN` in the name (`<name>-vN.variants.html` and its build for the web). The previous version stays untouched.
- `DECISIONS.md`, the **ledger**: one line per decision under **Accepted**, **Rejected** or **Open**, each with the version it was made in.

## Each round

1. **Read the ledger and the brief** before touching the design. Every accepted item, and everything the brief's Baseline must keep, stays in the new version unless the user changes it.
2. **Split the feedback into numbered items**, one per point, with each screenshot tied to its item. A remark ("the badge, not angled, white text") is an item, and so is every example the user attaches: the report says where it shows in the new version. Ask before building where an item is ambiguous.
3. **Build the version** from the previous one. "The header from B with the buy box from C" is a version too, and so is a new set of variants around the direction the user liked. Done when every item has a change in the new version or a reason it has none.
4. **Check for regressions** against the ledger's Accepted list, item by item; the product name, the primary action and every element an earlier round brought back are the usual casualties. Done when every Accepted item is in the new version.
5. **Review** with [review.md](review.md). When the prototype has interaction, keep a states view (`?variant=states`): every control in default, hover, focus, pressed, success, error and disabled, side by side.
6. **Report** as a checklist: each item, what changed and where to see it; an item not done says why. Then a separate **My own calls (veto any)** list for every change the user didn't ask for, then the open questions.

   Own calls stay small: polish inside an item the user handed over ("use your recommendation"). Removing or reworking an element the user accepted, or one the baseline has, is a **Voorstel**: it goes in the report with its reason, and the design keeps the element until the user says yes.
7. **Update the ledger**: new accepted and rejected items, and answered questions.

The next feedback starts another round; when the user accepts the design, hand it off.

## Hand-off

List the changes against the live page in two groups:

- **Design decisions** from the ledger: implementation takes these.
- **Incidental differences** (copy, labels, data): these stay as on the live page unless the user approves them.

Then name the work beyond the design: the **theme work** (the prototype-only classes and live-theme differences each used sheet's header lists, and every value DESIGN.md → Layout → Missing values flags) and the **Akeneo or CMS work** ([SKILL.md → What the shop has](../SKILL.md#what-the-shop-has)).
