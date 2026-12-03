# Iterate: rounds of feedback, for every output

Building explores; iterating converges. A design takes many rounds, and each round of feedback is one checklist that must be settled in full. Most lost time comes from feedback that silently drops out, and from accepted details that regress in a later version.

## Files

Everything lives in the feature's local scratch folder (`.scratch/<feature>/` where the repo has one; see web/build.md → Deliver):

- One file per round, `-vN` in the name (`<name>-vN.variants.html` and its build for the web). The previous version stays untouched, so a regression can be compared.
- `DECISIONS.md`: the decisions ledger. One line per decision, under **Accepted**, **Rejected** or **Open**, each with the version it was made in. It is the memory across rounds, sessions and subagents.
- `rationale-vN.md`: the round's rationale, short. Not one growing document.

Check scripts take the version as an argument and live in one place, never one copy per version.

## Each round

1. **Read the ledger** before touching the design. Every accepted item holds in the new version unless the user changes it, and so does every item on the live baseline list (web/build.md → Shape).
2. **Split the feedback into numbered items**, one per point, with screenshots tied to the item they belong to. A remark ("the badge, not angled, white text") is an item too, and so is every example the user attaches: the report says where it shows in the new version. Tag each item `rule` when the skill already said it and the last version missed it, `new` when nothing covered it. Where an item is ambiguous, ask before building.
3. **Build the version** from the previous one. On a product page, run the content audit in [web/pdp.md](web/pdp.md) → Content audit on each new or changed block. Where the user asks "should we even keep this?", give a recommendation with the reason.
4. **Check for regressions:** go through the ledger's Accepted list and confirm each item in the new version; the product name, the primary action and every element an earlier round brought back are the usual casualties.
5. **Verify** as the output's reference checks it. For the web: screenshots at 390 and 1440 (and 1024 for sticky and two-column layouts), looked at; axe-core with every disclosure open; no console errors; `check-prototype.mjs`, and `placement.js` on every repeated component that changed. When a prototype has interaction, keep a states sheet (`?variant=states`): every control in default, hover, focus, pressed, loading, success, error and disabled, side by side.
6. **Report** as the checklist: each item with its tag, what changed, where to see it. An item not done says why. Then a separate **My own calls (veto any)** list for every change the user didn't ask for. Then the open questions.

   Own calls stay small: polish inside an item the user handed over ("use your recommendation"). Removing or reworking an element the user accepted, or one the live baseline has, is a **Voorstel**: it goes in the rationale with its reason and stays out of the design until the user says yes.
7. **Update the ledger**: new accepted and rejected items, and open questions answered.

When a round runs in a subagent, its brief holds the ledger, the numbered items and the previous version's path, and its report is the checklist.

The tags feed the next retro: repeated `rule` items become a check script, repeated `new` items become rule candidates.

## Evidence

Every choice that claims a conversion effect names its source and a grade: an A/B test with numbers, research such as Baymard, or a judgement call. Free pages of paywalled test libraries (Evidoo, GoodUI) scramble the numbers for non-members: cite only that a test exists. Coolblue's patterns count as tested practice (DESIGN.md → Overview → References). Where the user asks for it, the prototype shows the evidence per block behind a toggle in the switcher.

## Hand-off to implementation

List the changes against the live page in two groups: design decisions from the ledger, and incidental differences (copy, labels, button texts, data). Only the first group goes into the build; the second stays as on the live site unless the user approves it.
