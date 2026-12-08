# Bento: one visual sheet of large tiles

Before layout, read [style.md](style.md). Use the Pixelmator bento on bentogrids.com as the visual reference.

## Steps

1. **Canvas.** The brief's Format names the canvas. Canvas presets: slide 1600×900, social 1080×1350 or 1080×1080, poster A4 1240×1754, link preview 1200×630. Done when every number on the sheet has a source line and the canvas is settled.
2. **Images.** Gather the real material the tiles will show ([images.md](images.md)). Size each tile so its source has at least twice the displayed dimensions, or choose another visual. Done when every planned tile has its source at that size.
3. **Layout.** Plan the tiles before building: the fewest tiles that carry the story, usually 5 to 12 on a slide and 3 to 6 on a social post. Vary the sizes (one hero, a few mediums, small accents) and alternate light and dark tiles. Done when each tile has a heading of at most six words, its visual, and its place in the grid.
4. **Build.** Copy [../../assets/bento-source.html](../../assets/bento-source.html) to `<dir>/source.html`; the canvas is a CSS variable at its top. Icons are MingCute (`-line`; `-fill` for an active state), Remix only where MingCute has no match: fetch them with `node scripts/icons.mjs <dir> mingcute:check-line circle-flags:nl` and write `{{mingcute:check-line}}` in the source. Build with `node scripts/build.mjs <dir>`: one `.html` with everything inline, a `.png` and a `.pdf`.
5. **Check.** Read the PNG at full size and fix every empty tile, overlap, unreadable text and element that escapes its tile. Measure the contrast of each text on its background (3:1 for large bold text, 4.5:1 below 18.66 px bold). Done when every element sits inside its tile, every text passes (change the treatment for any failure unless the brief already records user approval), and `<dir>/NOTES.md` traces each number and states which images are illustrations rather than captures.
6. **Show.** Show the PNG to the user and record the reaction in the brief's feedback table. A new version is `--variant <name>` on the same source (`html[data-variant]` overrides, as in the template) or a copy of the source; the previous build stays. Repeat from step 3 for what changed.
