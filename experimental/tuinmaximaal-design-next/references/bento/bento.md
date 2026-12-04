# Bento: one visual sheet of large tiles

Before layout, read [style.md](style.md). Use the Pixelmator bento on bentogrids.com as the visual reference.

Keep the local material (brief, notes, images, builds) in a folder of its own, `<dir>`, outside version control unless the user says otherwise. The scripts in `scripts/bento/` (paths from this skill's folder) need Playwright resolvable from the current directory: run them from a project that has it, or `npm i -D playwright` in `<dir>` once. If the script produces only HTML, use an available browser tool for PNG/PDF export and checks.

## Steps

1. **Brief.** Grill the user ([../grill.md](../grill.md)) to `<dir>/BRIEF.md`, adding the canvas, the images on hand and a **feedback table** (`Worked | Did not work`, empty at first). Canvas presets: slide 1600×900, social 1080×1350 or 1080×1080, poster A4 1240×1754, link preview 1200×630. Done when every number on the sheet has a source line and the canvas is settled.
2. **Images.** Gather the real material the tiles will show ([images.md](images.md)). Size each tile so its source has at least twice the displayed dimensions, or choose another visual.
3. **Layout.** Plan the tiles before building: use the fewest tiles that carry the story: a slide usually lands between 5 and 12, a social post between 3 and 6. Vary the sizes (one hero, a few mediums, small accents) and alternate light and dark tiles. Done when each tile has a heading of at most six words, its visual, and its place in the grid.
4. **Build.** Copy [../../assets/bento-source.html](../../assets/bento-source.html) to `<dir>/source.html`; the canvas is a CSS variable at its top. Fetch icons with `node scripts/bento/icons.mjs <dir> ri:check-line circle-flags:nl` and write `{{ri:check-line}}` in the source. Build with `node scripts/bento/build.mjs <dir>`: one `.html` with everything inline, a `.png` and a `.pdf`.
5. **Check.** Read the PNG at full size and fix every empty tile, overlap, unreadable text and element that escapes its tile. Run `node scripts/shoot.mjs <dir>/<name>.html --widths <canvas width>` for console errors and overflow, and measure the contrast of each text on its background (3:1 for large bold text, 4.5:1 below 18.66 px bold). Done when nothing escapes a tile, every text passes (change the treatment for any failure unless the brief already records user approval), and `<dir>/NOTES.md` traces each number and states which images are illustrations rather than captures.
6. **Show.** Show the PNG to the user and record the reaction in the feedback table. A new version is `--variant <name>` on the same source (`html[data-variant]` overrides, as in the template) or a copy of the source; the previous build stays. Repeat from step 3 for what changed ([../iterate.md](../iterate.md)).
