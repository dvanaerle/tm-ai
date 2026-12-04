# Iterate: rounds of feedback, for every output

Building explores; iterating converges. A design takes many rounds, and each round of feedback is one checklist that must be settled in full. Most lost time comes from feedback that silently drops out, and from accepted details that regress in a later version.

## Files

Everything lives in the feature's local scratch folder (`.scratch/<feature>/` where the repo has one; see web/build.md → Deliver):

- One file per round, `-vN` in the name (`<name>-vN.variants.html` and its build for the web). The previous version stays untouched, so a regression can be compared.
- `DECISIONS.md`: the decisions ledger. One line per decision, under **Accepted**, **Rejected** or **Open**, each with the version it was made in. It is the memory across rounds, sessions and subagents.
- `rationale-vN.md`: the round's rationale, short. Not one growing document.

Check scripts take the version as an argument and live in one place, never one copy per version.

## Each round

1. **Read the ledger** before touching the design. Every accepted item holds in the new version unless the user changes it, and so does every item on the live baseline list (web/build.md → Check before delivering).
2. **Split the feedback into numbered items**, one per point, with screenshots tied to the item they belong to. A remark ("the badge, not angled, white text") is an item too, and so is every example the user attaches: the report says where it shows in the new version. Tag each item `rule` when the skill already said it and the last version missed it, `sheet` when the version copied a sheet block faithfully and the block itself was wrong, `new` when nothing covered it. Where an item is ambiguous, ask before building.
3. **Build the version** from the previous one. On a product page, run the content audit in [web/pdp.md](web/pdp.md) → Content audit on each new or changed block. Where the user asks "should we even keep this?", give a recommendation with the reason.
4. **Check for regressions:** go through the ledger's Accepted list and confirm each item in the new version; the product name, the primary action and every element an earlier round brought back are the usual casualties.
5. **Verify** as the output's reference checks it. For the web: `check-prototype.mjs`, then `shoot.mjs` with `--placement` on every repeated component that changed; the screenshots looked at as web/build.md → Check before delivering says, no axe violation or console error left unexplained. When a prototype has interaction, keep a states sheet (`?variant=states`): every control in default, hover, focus, pressed, success, error and disabled, side by side.
6. **Report** as the checklist: each item with its tag, what changed, where to see it. An item not done says why. Then a separate **My own calls (veto any)** list for every change the user didn't ask for. Then the open questions.

   Own calls stay small: polish inside an item the user handed over ("use your recommendation"). Removing or reworking an element the user accepted, or one the live baseline has, is a **Voorstel**: it goes in the rationale with its reason and stays out of the design until the user says yes.
7. **Update the ledger**: new accepted and rejected items, and open questions answered.

When a round runs in a subagent, its brief holds the ledger, the numbered items and the previous version's path, and its report is the checklist.

## Evidence

Every choice that claims a conversion effect names its source and a grade: an A/B test with numbers, research such as Baymard, or a judgement call. Free pages of paywalled test libraries (Evidoo, GoodUI) scramble the numbers for non-members: cite only that a test exists. Coolblue's patterns count as tested practice (DESIGN.md → Overview → References). Where the user asks for it, the prototype shows the evidence per block behind a toggle in the switcher.

## Hand-off to implementation

List the changes against the live page in two groups: design decisions from the ledger, and incidental differences (copy, labels, button texts, data). Only the first group goes into the build; the second stays as on the live site unless the user approves it. Name the prototype-only classes the design uses (each sheet's header lists them): they are theme work.

## Proposals for the skill

The skill grows from accepted work, never by itself. At the hand-off, and whenever the user asks to add a component, section or pattern to the skill, list as proposals:

- each accepted block without a `COMPONENT` marker that could recur on other pages (a `new` item), as a new sheet or a new block in an existing sheet;
- each `sheet` item, as a fix to that sheet.

For each one the user says yes to, write one proposal file, `<name>.proposal.html`, beside the version's files and deliver it like the build:

```html
<!-- PROPOSAL: <sheet name>
     Section: DESIGN.md → Components → <section>
     When to use: <one line for DESIGN.md>
     Origin: <prototype path>, v<N>, <date>
     Replaces: <marker>, for a fix; leave out for a new block -->
<style type="text/tailwindcss">
@layer components { /* new classes: a base class, prefixed parts and modifiers, @apply with theme classes only */ }
</style>
<!-- COMPONENT: <marker> -->
…the block, with placeholders for product data and photos…
```

The skill itself can't change from a chat. The user adds the proposal in the skill's repository: in a Claude Code session there, "add this proposal" runs `node tools/add-component.mjs <file>`, and the change goes through the repository's eval gate before the next release.
