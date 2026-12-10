# Images: screens, originals and photos

Every image comes at least twice its displayed size.

## Screenshots of a live product

`node scripts/capture.mjs <config.json>` takes them; the config format is in the script's header.

## Full-size originals

Read the `<img>` `currentSrc` and try the CDN's size parameter (`?w=1800`) or the URL without it.

## Photos

Photos come from the beeldbank, `V:\Tuinmaximaal\02. Beeldbank\01. Foto's\01. Fotoshoots\RGB (digitaal)`:

- `node scripts/contact-sheet.mjs <folder> [prefix] [out.png]` lays the JPGs out on one sheet to choose from.
- `node scripts/resize.mjs <out-dir> <file>...` copies the chosen originals, scaled down.
- Library paths given by people often carry annotations ("(read only)") that are not part of the folder name; list the parent folder when a path fails.
