# Bento style

The feedback table in a project's brief overrides any of these rules. The patterns named here (clipping tiles, glass pills, pill cloud, activity calendar, terminal, feature card, the `.sr` structure) are built in `assets/bento-source.html`; this file says when to use them.

## Tiles

- **Large tiles on a light page.** Few, big tiles beat many small blocks; a page of twenty boxes reads as a website, not a bento.
- **One idea per tile.** A short heading (one accent word at most), one visual, and a number only when the number is the point.
- **Bleed.** An image or UI fills its tile and runs off the edge; the tile clips it, and nothing reaches into a neighbour. Let a screenshot run off one edge rather than floating it with a thin margin: a half margin looks like an error.
- **A sheet, not a page.** No logo bar, menu or other page chrome; the tiles are the whole design.
- **Flat brand accents.** A few accent tiles in flat house colours; no decorative gradients (the pill-cloud edge fade is functional) and no hues beyond the tokens in the template.
- **Every number gets a visual**: a bar, a calendar, a device, a counter. A number in a sentence is a number nobody sees.
- **Show, don't tell.** Minimal text. A real screenshot, a real test run in a terminal, an activity calendar or a real UI part says more than a sentence. Drop any line that adds no value for the audience.

## Images

- **Real material first**: live-product screenshots, product photos, real UI. Mark anything illustrative in the notes.
- **Text sits on a calm part of the image**: sky, a plain wall, a light roof. Pick the crop for that (`object-position`, or an image taller than the tile anchored at the top) instead of laying a dark overlay over the photo; overlays read heavy and add nothing.
- **A device fills its tile.** A phone or laptop mock is large enough to run off two edges, so no empty tile corner remains.
- **Perspective in moderation.** A slight 3D tilt on a code editor or a language list adds depth; a screenshot of a panel looks odd in strong perspective. Keep panels flat.

## Patterns

- **Glass pills** over a photo: keep the count low enough that the image still reads; when it looks busy, remove far pills first and show more of the image.
- **Pill cloud** for a long list (all components, all integrations, all languages): lift the few items the sheet is about, white with a shadow.
- **Activity calendar** for "how much work"; **terminal** with real test names for "quality"; **feature card** over the photo for an accessibility or other key claim, in the audience's words.
- **Reusable parts shown as parts**: render the real button, checkbox, radio, quantity stepper, price label and notice, captioned in plain words, never as code names. **One variable line with a colour picker** for "change it in one place".

## Text

- Heading font heavy and tight; plain words for a non-technical audience.
- Never put the presenter's name large on the sheet, and never show ratios the audience cannot judge (commit counts across people, for example).
