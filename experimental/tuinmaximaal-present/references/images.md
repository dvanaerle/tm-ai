# Images: screens, originals and photos

Every image comes at least twice its displayed size.

## Screenshots of a live product

`node scripts/capture.mjs <config.json>` drives Playwright from a JSON list of shots, at 2× pixel density: viewports, a cookie banner to dismiss, elements to hide, click and fill steps, one element instead of the viewport. The config format is in the script's header.

## Full-size originals

Read the `<img>` `currentSrc` and try the CDN's size parameter (`?w=1800`) or the URL without it.

## Photos

Photos come from the beeldbank, `V:\Tuinmaximaal\02. Beeldbank\01. Foto's\01. Fotoshoots\RGB (digitaal)`, a large library:

- `node scripts/contact-sheet.mjs <folder> [prefix] [out.png]` lays out every JPG whose name starts with `prefix` as a numbered grid; read it to choose.
- `node scripts/resize.mjs <out-dir> <file>...` copies the chosen originals at 2400 px on the long side.
- Library paths given by people often carry annotations ("(read only)") that are not part of the folder name; list the parent folder when a path fails.
