# Bento: what a finished project delivered, on one sheet

A bento wraps up a project for people who weren't in it (shareholders, the team): a few large tiles, each one showing a fact. Every project's tiles are new; design them from its facts, never from a previous sheet. Before layout, read [style.md](style.md).

## Steps

1. **The facts.** List in the brief's Material every fact the sheet may show, each checked against its source (git, `gh`, closed issues, a measurement) with its period. Done when every fact has a source, and the user has struck what stays off the sheet.
2. **The style reference.** Ask the user for one, or propose one (a sheet on bentogrids.com, a product launch page) and note in the brief what it does: tile sizes, how images fill, how headings sit. Done when the user agrees it.
3. **The tiles.** Per fact, the visual that proves it: a real screenshot, the real UI part, a photo of the product in use, a count drawn as marks. Group facts until 5 to 8 tiles carry the story on a slide (3 to 6 on a social post): one hero, a few mediums. Done when each tile has its heading, its visual and its place in the grid.
4. **Images.** Capture or gather them ([images.md](images.md)), each at least twice its displayed size. Done when every tile has its source.
5. **Build.** Copy `assets/bento-source.html` to `<dir>/source.html` and design the tiles in it; the canvas is a CSS variable at its top. Icons: `node scripts/icons.mjs <dir> mingcute:check-line`, then `{{mingcute:check-line}}` in the source (MingCute, Remix where MingCute has no match). Build with `node scripts/build.mjs <dir>`: one self-contained `.html`, a `.png` and a `.pdf`.
6. **Check.** Read the PNG at full size. Done when the build reports 0 findings, every element sits inside its tile, every text passes contrast (3:1 for large bold text, 4.5:1 below 18.66 px bold) unless the brief records the user's approval, and `<dir>/NOTES.md` gives each number's source and the follow-up answer, and names each visual that is an illustration rather than a capture.
7. **Show** the PNG and record the reaction in the brief's feedback table. Before the next round, move the version and its PNG to `<dir>/oud/`. A Figma version or an animation only on request.
