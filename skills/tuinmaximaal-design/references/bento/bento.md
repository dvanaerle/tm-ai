# Bento: one visual sheet of large tiles

Use the Pixelmator bento on bentogrids.com as the visual reference.

Keep the local material (brief, notes, images, builds) in a folder of its own, `<dir>`. The scripts in `scripts/bento/` (paths from this skill's folder) need Playwright resolvable from the current directory: run them from a project that has it, or `npm i -D playwright` in `<dir>` once. If the script produces only HTML, use an available browser tool for PNG/PDF export and checks.

## Steps

1. **Brief.** Write `<dir>/BRIEF.md`: goal, audience, canvas, the facts with their source, the images on hand, and a **feedback table** (`Worked | Did not work`, empty at first). Canvas presets: slide 1600×900, social 1080×1350 or 1080×1080, poster A4 1240×1754, link preview 1200×630. Done when every number on the sheet has a source line and the canvas is settled.
2. **Images.** Gather the real material the tiles will show; for live-product screenshots, full-size originals or the photo library, follow [images.md](images.md). Size each tile so its source has at least twice the displayed dimensions, or choose another visual.
3. **Layout.** Plan the tiles before building, following [Style](#style). Use the fewest tiles that carry the story: a slide usually lands between 5 and 12, a social post between 3 and 6. Vary the sizes (one hero, a few mediums, small accents) and alternate light and dark tiles. Done when each tile has a heading of at most six words, its visual, and its place in the grid.
4. **Build.** Copy [../../assets/bento-source.html](../../assets/bento-source.html) to `<dir>/source.html`; the canvas is a CSS variable at its top. Fetch icons with `node scripts/bento/icons.mjs <dir> ri:check-line circle-flags:nl` and write `{{ri:check-line}}` in the source. Build with `node scripts/bento/build.mjs <dir>`: one `.html` with everything inline, a `.png` and a `.pdf`.
5. **Check.** Read the PNG at full size and fix every empty tile, overlap, unreadable text and element that escapes its tile. Run `node scripts/shoot.mjs <dir>/<name>.html --widths <canvas width>` for axe and console errors, and measure the contrast of each text on its background (3:1 for large bold text, 4.5:1 below 18.66 px bold). Done when nothing escapes a tile, every text passes (change the treatment for any failure unless the brief already records user approval), and `<dir>/NOTES.md` traces each number and states which images are illustrations rather than captures.
6. **Show.** Show the PNG to the user and record the reaction in the feedback table. A new version is `--variant <name>` on the same source (`html[data-variant]` overrides, as in the template) or a copy of the source; the previous build stays. Repeat from step 3 for what changed ([../iterate.md](../iterate.md)).

## Style

The feedback table in a project's brief overrides any of these rules. The patterns named here (clipping tiles, glass pills, pill cloud, activity calendar, terminal, feature card, the `.sr` structure) are built in `assets/bento-source.html`; this section says when to use them.

### Tiles

- **One idea per tile.** A short heading (one accent word at most), one visual, and a number only when the number is the point.
- **Bleed.** An image or UI fills its tile and runs off the edge; the tile clips it, and nothing reaches into a neighbour. A screenshot runs off one edge rather than floating with a thin margin.
- **A sheet, not a page.** No logo bar, menu or other page chrome; the tiles are the whole design.
- **Flat brand accents.** A few accent tiles in flat house colours; the template's hues only (the pill-cloud edge fade is the one gradient).
- **Every number gets a visual**: a bar, a calendar, a device, a counter.

### Images

- **Text sits on a calm part of the image**: sky, a plain wall, a light roof. Pick the crop for that (`object-position`, or an image taller than the tile anchored at the top) instead of laying a dark overlay over the photo.
- **A device fills its tile.** A phone or laptop mock is large enough to run off two edges, so no empty tile corner remains.
- **Perspective in moderation.** A slight 3D tilt on a code editor or a language list adds depth; a screenshot of a panel looks odd in strong perspective. Keep panels flat.

### Patterns

- **Glass pills** over a photo: keep the count low enough that the image still reads; when it looks busy, remove far pills first and show more of the image.
- **Pill cloud** for a long list (all components, all integrations, all languages): lift the few items the sheet is about, white with a shadow.
- **Activity calendar** for "how much work"; **terminal** with real test names for "quality"; **feature card** over the photo for an accessibility or other key claim, in the audience's words.
- **Reusable parts shown as parts**: render the real button, checkbox, radio, quantity stepper, price label and notice, captioned in plain words, never as code names. **One variable line with a colour picker** for "change it in one place".

### Text

- Plain words for a non-technical audience.
- Keep the presenter's name small, and show only ratios the audience can judge (commit counts across people, for example, they cannot).
