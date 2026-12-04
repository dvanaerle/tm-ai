# Promote: hand off the accepted design, and turn its reusable blocks into components

<!-- The proposal shape follows anthropics/knowledge-work-plugins (design-system, extend); see ../NOTICE.md. -->

## Hand-off to implementation

List the changes against the live page in two groups: design decisions from the ledger, and incidental differences (copy, labels, button texts, data). Implementation takes the first group; the second stays as on the live site unless the user approves it. Name the **theme work**: the prototype-only classes the design uses (each sheet's header lists them) and every value DESIGN.md → Layout → Missing values flags.

## Candidates

At the hand-off, and whenever the user asks to add a component, section or pattern, list as candidates:

- each accepted block without a `COMPONENT` marker that could recur on other pages: a new sheet, or a new block in an existing one;
- each block the ledger tags `sheet` (copied faithfully, and the sheet itself was wrong): a fix to that sheet.

The user picks which ones go ahead.

## The proposal

For each one, write `<name>.proposal.html` beside the version's files and deliver it like the build. Rewrite the block for the sheet rather than copying the prototype markup: prototype code was written to answer a question, a sheet is copied into every design after it.

```html
<!-- PROPOSAL: <sheet name>
     Section: DESIGN.md → Components → <section>
     When to use: <one line for DESIGN.md>
     Origin: <prototype path>, v<N>, <date>
     Replaces: <marker>, for a fix; leave out for a new block
     Problem: <what a designer couldn't build with the sheets before>
     Nearest sheet: <marker>, and why it falls short
     Tokens: <the theme classes it uses; new prototype-only classes listed separately>
     States: <default, hover, focus, pressed, disabled, error, empty: each present, or why it doesn't apply>
     Open: <questions for the user, or none> -->
<style type="text/tailwindcss">
@layer components { /* new classes: a base class, prefixed parts and modifiers, @apply with theme classes only */ }
</style>
<!-- COMPONENT: <marker> -->
…the block, with placeholders for product data and photos…
```

Done when every field is filled and the block uses only theme classes and its own new classes.

## Adding it

In Claude Code in the skill's repository, "add this proposal" runs `npm run component:add -- <file>`: the block goes into its sheet, its classes into the design-sync CSS, and the script prints the DESIGN.md line to place by hand. Elsewhere, hand the proposal file to the skill's maintainer.
