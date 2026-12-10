# Bento: what a finished project delivered, on one sheet

The brief's feedback table overrides the tile rules in steps 3 and 5.

## Steps

1. **The facts.** List in the brief's Material every fact the sheet may show, sourced from git, `gh`, closed issues or a measurement. Done when every fact is sourced, and the user has struck what stays off the sheet.
2. **The style reference.** Ask the user for one, or propose one (a sheet on bentogrids.com, a product launch page) and note in the brief what it does: tile sizes, how images fill, how headings sit. Done when the user agrees it.
3. **The tiles.** Large tiles: one fact per tile, its proof under a heading of at most six words; the proof is a number when the number is the point. Group facts until 5 to 8 tiles carry the story on a slide (3 to 6 on a social post): the hero and a few mediums. Done when each tile has its heading, its proof and its place in the grid.
4. **Images.** Capture or gather them ([images.md](images.md)). Done when every tile has its image, at the size images.md asks.
5. **Build.** Copy `assets/bento-source.html` to `<dir>/source.html` and design the tiles in it:
   - **Full bleed.** The image fills its tile edge to edge and the tile crops it.
   - **Photos as shot**, untinted: the heading sits on a calm part of the image.
   - **Flat colour**: a tile without an image fills with one theme colour.
   - **The work is the subject**: the presenter's name stays small, if it appears at all.

   Icons: `node scripts/icons.mjs <dir> mingcute:check-line`, then `{{mingcute:check-line}}` in the source (MingCute, Remix where MingCute has no match). Build with `node scripts/build.mjs <dir>`. Done when it writes one self-contained `.html`, a `.png` and a `.pdf`.
6. **Check.** Read the PNG at full size. Done when the build reports 0 findings; every heading, text and UI part shows whole, the tile's clip cropping a bleed image alone; every text passes contrast (3:1 for large bold text, 4.5:1 below 18.66 px bold; white on orange is the brand's exception) or the brief records the user's approval; and `<dir>/NOTES.md` carries each number on the sheet, sourced, with the answer to the first question it draws in the room ("compared with what?", "counted how?"), and names each visual that is an illustration rather than a capture.
7. **Show** the PNG. Before the next round, move the version and its PNG to `<dir>/oud/`. Done when the user accepts the sheet.
