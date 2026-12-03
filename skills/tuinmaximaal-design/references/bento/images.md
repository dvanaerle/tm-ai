# Images for a bento

## Screenshots of a live product

`node scripts/bento/capture.mjs <config.json>` drives Playwright from a JSON list of shots, at 2× pixel density:

```json
{
  "out": "<dir>/assets/screens",
  "dismiss": "#CybotCookiebotDialogBodyButtonDecline",
  "hide": "#CybotCookiebotDialog, .chat-widget",
  "shots": [
    { "name": "desktop", "url": "https://example.com/app", "viewport": [1440, 900] },
    { "name": "mobile", "url": "https://example.com/app", "viewport": [390, 844], "mobile": true },
    { "name": "drawer", "url": "https://example.com/app", "viewport": [1440, 1000],
      "steps": [{ "click": "main [role=radio]" }, { "click": "role=button[name=/Next/]" }, { "click": "role=button[name=/overview/i]" }],
      "element": "dialog[open]" }
  ]
}
```

`steps` run in order (`click`, `fill` with `value`, `wait` in ms); `element` screenshots one element instead of the viewport, which gives a panel you can bleed off a tile. Explore an unfamiliar page first with a short script that logs headings, images and buttons per step; selectors guessed blind waste runs.

## Full-size originals

A page often shows a thumbnail of a larger asset. Read the `<img>` `currentSrc` and try the CDN's size parameter (`?w=1800`) or the URL without it; product photos frequently exist at 1500+ px behind a 400 px thumbnail.

## A large photo library

- `node scripts/bento/contact-sheet.mjs <folder> [prefix] [out.png]` lays out every JPG whose name starts with `prefix` as a numbered grid; read it to choose.
- `node scripts/bento/resize.mjs <out-dir> <file>...` copies the chosen originals at 2400 px on the long side (they are often 15+ MB).
- Check orientation: a portrait photo suits a tall tile without cropping away the subject.
- Library paths given by people often carry annotations ("(read only)") that are not part of the folder name; list the parent folder when a path fails.

The photo library is `V:\Tuinmaximaal\02. Beeldbank\01. Foto's\01. Fotoshoots\RGB (digitaal)`.
