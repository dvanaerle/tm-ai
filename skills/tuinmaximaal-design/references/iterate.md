# Iterate: rounds of feedback on a prototype, then Figma

Build explores; iterate converges. A design takes many rounds, and each round of feedback is one checklist that must be settled in full. Most lost time comes from feedback that silently drops out, and from accepted details that regress in a later version.

## Files

Everything lives in the feature's local scratch folder (`.scratch/<feature>/` where the repo has one; see build.md → Deliver):

- `<name>-vN.html`: one file per round. The previous version stays untouched, so a regression can be compared.
- `DECISIONS.md`: the decisions ledger. One line per decision, under **Accepted**, **Rejected** or **Open**, each with the version it was made in. It is the memory across rounds, sessions and subagents.
- `rationale-vN.md`: the round's rationale, short. Not one growing document.

## Each round

1. **Read the ledger** before touching the prototype. Every accepted item holds in the new version unless the user changes it, and so does every item on the live baseline list (build.md → Shape).
2. **Split the feedback into numbered items**, one per point, with screenshots tied to the item they belong to. A remark ("the badge, not angled, white text") is an item too. Where an item is ambiguous, ask before building.
3. **Build the version.** Start from the previous version's file. Run the content audit in [pdp.md](pdp.md) → Content audit on each new or changed block of a product page. Where the user asks "should we even keep this?", give a recommendation with the reason.
4. **Check for regressions:** go through the ledger's Accepted list and confirm each item in the new version; the product name, the primary action and every element an earlier round brought back are the usual casualties.
5. **Verify:** screenshots at 390 and 1440 (and 1024 for sticky and two-column layouts), looked at, not just taken; axe-core with every disclosure open; no console errors; `placement.js` on every repeated component that changed (build.md → Check). Check scripts take the version as an argument and live in one place, never one copy per version. When the prototype has interaction, keep a states sheet (`?variant=states`): every control in default, hover, focus, pressed, loading, success, error and disabled, side by side.
6. **Report** as the checklist: each item, what changed, where to see it (section and screenshot). An item not done says why. Then a separate **My own calls (veto any)** list for every change the user didn't ask for. Then the open questions.

   Own calls stay small: polish inside an item the user handed over ("use your recommendation"). Removing or reworking an element the user accepted, or one the live baseline has, is a **Voorstel**: it goes in the rationale with its reason and stays out of the prototype until the user says yes.
7. **Update the ledger**: new accepted and rejected items, and open questions answered.

When a round runs in a subagent, its brief holds the ledger, the numbered items and the previous version's path, and its report is the checklist.

## Evidence

Every choice that claims a conversion effect names its source and a grade: an A/B test with numbers, research such as Baymard, or a judgement call. Free pages of paywalled test libraries (Evidoo, GoodUI) scramble the numbers for non-members: cite only that a test exists. Coolblue's patterns count as tested practice (DESIGN.md → Overview → References). Where the user asks for it, the prototype shows the evidence per block behind a toggle in the switcher.

## Figma hand-off

When the user accepts a version and asks for it in Figma, build the desktop frame in the **Tuinmaximaal for Claude** file (`ObDA0mHQgfb4iIb7YexV85`):

1. **Inventory the house components first** and use them wherever one exists: Button (`1286:12715`, Primary has the 4px bottom border), Dropdown button and list, Input field, ui_card_c_upsell (`6838:38528`), Dynamic/Accordion, ui_header, ui_footer. Colours come from the house paint styles (`6767:34313`: Text, Link, Surface, Primary, Accent, Border, and Tailwind/stone), text from the house text styles, icons from Heroicons.
2. **Build locally** only what has no house component, and list each as a library proposal; leave the house components unchanged.
3. **Wire the interactions** when the user wants a click-through: hover, press, open, loading, and the sticky states, as in the prototype.
4. Note every difference from the prototype on the frame.

## Hand-off to implementation

List the changes against the live page in two groups: design decisions from the ledger, and incidental differences (copy, labels, button texts, data). Only the first group goes into the build; the second stays as on the live site unless the user approves it.
