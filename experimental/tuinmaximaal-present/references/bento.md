# Bento: what a finished project delivered, on one sheet

A bento wraps up a project for people who weren't in it (shareholders, the team). Each sheet starts fresh from its own project's facts. The tile rules in steps 3 and 5 are lessons from the feedback on past sheets; the brief's feedback table overrides them.

## Steps

1. **The facts.** List in the brief's Material every fact the sheet may show, each checked against its source (git, `gh`, closed issues, a measurement) with its period. Done when every fact has a source, and the user has struck what stays off the sheet.
2. **The style reference.** Ask the user for one, or propose one (a sheet on bentogrids.com, a product launch page) and note in the brief what it does: tile sizes, how images fill, how headings sit. Done when the user agrees it.
3. **The tiles.** Few, large tiles: one fact per tile, its proof carrying a heading of at most six words, and a number only when the number is the point. Proof here is a real screenshot, the real UI part, a photo of the product in use, a count drawn as marks. Group facts until 5 to 8 tiles carry the story on a slide (3 to 6 on a social post): one hero as the focal point, a few mediums. Done when each tile has its heading, its proof and its place in the grid.
4. **Images.** Capture or gather them ([images.md](images.md)). Done when every tile has its image, at the size images.md asks.
5. **Build.** Copy `assets/bento-source.html` to `<dir>/source.html` and design the tiles in it:
   - **Full bleed.** The image fills its tile edge to edge and the tile crops it.
   - **Photos as shot**, untinted: the heading sits on a calm part of the image.
   - **Flat colour.** Solid theme colours. White on orange is allowed.
   - **The work is the subject**: the presenter's name stays small, if it appears at all.

   Icons: `node scripts/icons.mjs <dir> mingcute:check-line`, then `{{mingcute:check-line}}` in the source (MingCute, Remix where MingCute has no match). Build with `node scripts/build.mjs <dir>`. Done when it writes one self-contained `.html`, a `.png` and a `.pdf`.
6. **Check.** Read the PNG at full size. Done when the build reports 0 findings; every heading, text and UI part shows whole (the tile's clip crops only a bleed image); every text passes contrast (3:1 for large bold text, 4.5:1 below 18.66 px bold) unless the brief records the user's approval; and `<dir>/NOTES.md` gives each number's source and the follow-up answer, and names each visual that is an illustration rather than a capture.
7. **Show** the PNG. Before the next round, move the version and its PNG to `<dir>/oud/`. Done when the user accepts the sheet.
