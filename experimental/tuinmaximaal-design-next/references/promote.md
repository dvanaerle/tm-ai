# Promote: an accepted block becomes a component

<!-- The proposal shape follows anthropics/knowledge-work-plugins (design-system, extend); see ../NOTICE.md. -->

## When

At the hand-off of a prototype, and whenever the user asks to add a component, section or pattern, list as candidates:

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

## When Figma changes

The sheets follow **Tuinmaximaal Design System** (`ObDA0mHQgfb4iIb7YexV85`), page **02 Components**, wherever it covers the pattern; otherwise the live theme. Each sheet's header names its Figma nodes and its differences from the live theme, which are theme work. Map an untokenised Figma colour to the nearest theme token.

Rebuild the affected sheet from its node (for alerts, start at the Alerts page node `6792:663`): `get_metadata` on the page, `get_design_context` and `get_screenshot` per component set, then compare a screenshot of the sheet (`npm run sheets -- <sheet>`, then `scripts/shoot.mjs`) with Figma's before replacing the block. Keep the marker names, so every `@components/…#marker` reference keeps working.
