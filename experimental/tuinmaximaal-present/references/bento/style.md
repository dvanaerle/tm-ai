# Bento style

The feedback table in a project's brief overrides any of these rules. The patterns named here (clipping tiles, glass pills, pill cloud, activity calendar, terminal, feature card, the `.sr` structure) are built in `assets/bento-source.html`; this file says when to use them.

## Tiles

- **One idea per tile.** A short heading (one accent word at most), one visual, and a number only when the number is the point.
- **Bleed.** An image or UI fills its tile and runs off the edge; the tile clips it, and nothing reaches into a neighbour. A screenshot runs off one edge rather than floating with a thin margin.
- **A sheet, not a page.** The tiles are the whole design.
- **Flat brand accents.** A few accent tiles in flat design-system colours; the template's hues only (the pill-cloud edge fade is the one gradient).
- **Every number gets a visual**: a bar, a calendar, a device, a counter. Show only numbers the audience can judge (commit counts across people are not).
- **The work is the subject.** The presenter's name, if any, stays small.

## Images

- **Text sits on a calm part of the image**: sky, a plain wall, a light roof. Pick the crop for that (`object-position`, or an image taller than the tile anchored at the top), and the photo stays unshaded.
- **A device fills its tile.** A phone or laptop mock is large enough to run off two edges, so no empty tile corner remains.
- **Perspective in moderation.** A slight 3D tilt on a code editor or a language list adds depth; a screenshot of a panel looks odd in strong perspective. Keep panels flat.

## Patterns

- **Glass pills** over a photo: keep the count low enough that the image still reads; when it looks busy, remove far pills first and show more of the image.
- **Pill cloud** for a long list (all components, all integrations, all languages): lift the few items the sheet is about, white with a shadow.
- **Activity calendar** for "how much work"; **terminal** with real test names for "quality"; **feature card** over the photo for an accessibility or other key claim, in the audience's words.
- **Reusable parts shown as parts**: render the real button, checkbox, radio, quantity stepper, price label and notice, captioned in the audience's words rather than code names. **One variable line with a colour picker** for "change it in one place".

## Text

- Plain words for a non-technical audience.
