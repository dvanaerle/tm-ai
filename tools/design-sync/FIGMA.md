# Figma: rebuild a sheet when the design system changes

For maintainers, in this repository. The design skill's sheets (folder in [../design-skill.mjs](../design-skill.mjs)) follow **Tuinmaximaal Design System** (`ObDA0mHQgfb4iIb7YexV85`), page **02 Components**, wherever it covers the pattern; otherwise the live theme. [SOURCES.md](SOURCES.md) names each sheet's Figma source and its differences from the live theme (the sheet header only says the difference is theme work); [figma-nodes.json](figma-nodes.json) maps every block's marker to its Figma component and node IDs. Map an untokenised Figma colour to the nearest theme token.

Rebuild the affected sheet from its node (for alerts, start at the Alerts page node `6792:663`): `get_metadata` on the page, `get_design_context` and `get_screenshot` per component set, then compare a screenshot of the sheet (`npm run sheets -- <sheet>`, then the skill's `scripts/shoot.mjs`) with Figma's before replacing the block. Keep the marker names, so every `@components/…#marker` reference keeps working, and update the block's entry in figma-nodes.json and its notes in SOURCES.md. Sheet comments stay short and name no Figma node.

Done when the sheet's screenshot matches Figma's and `npm run skills:check` passes.
