# Figma: rebuild a sheet when the design system changes

The sheets follow **Tuinmaximaal Design System** (`ObDA0mHQgfb4iIb7YexV85`), page **02 Components**, wherever it covers the pattern; otherwise the live theme. Each sheet's header names its Figma nodes and its differences from the live theme. Map an untokenised Figma colour to the nearest theme token.

Rebuild the affected sheet from its node (for alerts, start at the Alerts page node `6792:663`): `get_metadata` on the page, `get_design_context` and `get_screenshot` per component set, then compare a screenshot of the sheet (`npm run sheets -- <sheet>`, then `scripts/shoot.mjs`) with Figma's before replacing the block. Keep the marker names, so every `@components/…#marker` reference keeps working.

Done when the sheet's screenshot matches Figma's and `npm run skills:check` passes.
