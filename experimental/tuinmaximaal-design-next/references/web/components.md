# Web: Figma components and their sheets

## Sources

Use the Figma sheet wherever **Tuinmaximaal Design System** (`ObDA0mHQgfb4iIb7YexV85`), page **02 Components**, covers the pattern; otherwise the live-theme sheet. Each sheet's header names its Figma nodes and its differences from the live theme, which are theme work. Map an untokenised Figma colour to the nearest theme token.

## When Figma changes

Rebuild the affected sheet from its node (for alerts, start at the Alerts page node `6792:663`): `get_metadata` on the page, `get_design_context` and `get_screenshot` per component set, then compare the sheet's screenshot (`npm run sheets -- <sheet>`, `shoot.mjs`) with Figma's before replacing the block. Keep the marker names, so every `@components/…#marker` reference keeps working.
