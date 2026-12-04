# Web: component sheets, proposals and Figma changes

## Sources

Use the Figma sheet wherever **Tuinmaximaal Design System** (`ObDA0mHQgfb4iIb7YexV85`), page **02 Components**, covers the pattern; otherwise the live-theme sheet. Each sheet's header names its Figma nodes and its differences from the live theme, which are theme work. Map an untokenised Figma colour to the nearest theme token.

## Proposals for the skill

At the hand-off of a feedback project ([iterate.md](../iterate.md#hand-off-to-implementation)), and whenever the user asks to add a component, section or pattern to the skill, list as proposals, using the item tags from [iterate.md → Each round](../iterate.md#each-round):

- each accepted block without a `COMPONENT` marker that could recur on other pages (a `new` item), as a new sheet or a new block in an existing sheet;
- each `sheet` item, as a fix to that sheet.

For each one the user says yes to, write one proposal file, `<name>.proposal.html`, beside the version's files and deliver it as in [build.md → Deliver](build.md#deliver):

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

In a Claude Code session in the skill repository, "add this proposal" runs `node tools/add-component.mjs <file>`, and the change goes through the repository's eval gate before the next release.

## When Figma changes

Rebuild the affected sheet from its node (for alerts, start at the Alerts page node `6792:663`): `get_metadata` on the page, `get_design_context` and `get_screenshot` per component set, then compare the sheet's screenshot (`npm run sheets -- <sheet>`, `shoot.mjs`) with Figma's before replacing the block. Keep the marker names, so every `@components/…#marker` reference keeps working.
