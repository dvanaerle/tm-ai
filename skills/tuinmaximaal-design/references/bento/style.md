# Bento style

The rules a user converged on over eight rounds of feedback, generalised. The feedback table in a project's brief overrides any of them.

## Tiles

- **Large tiles on a light page.** Few, big tiles beat many small blocks; a page of twenty boxes reads as a website, not a bento.
- **One idea per tile.** A short heading (one accent word at most), one visual, and a number only when the number is the point.
- **Bleed.** An image or UI fills its tile and runs off the edge; the tile clips it. Let a screenshot run off one edge rather than floating it with a thin margin: a half margin looks like an error.
- **Everything clips to its tile**: `overflow: hidden` plus `clip-path: inset(0 round <radius>)` on every tile; nothing reaches into a neighbour.
- **A sheet, not a page.** No logo bar, menu or other page chrome; the tiles are the whole design.
- **Flat brand accents.** A few accent tiles in flat house colours; no decorative gradients (the pill-cloud edge fade is functional) and no hues beyond the tokens in the template.
- **Every number gets a visual**: a bar, a calendar, a device, a counter. A number in a sentence is a number nobody sees.
- **Show, don't tell.** Minimal text. A real screenshot, a real test run in a terminal, an activity calendar or a real UI part says more than a sentence. Drop any line that adds no value for the audience.

## Images

- **Real material first**: live-product screenshots, product photos, real UI. Mark anything illustrative in the notes.
- **Text sits on a calm part of the image**: sky, a plain wall, a light roof. Pick the crop for that (`object-position`, or an image taller than the tile anchored at the top) instead of laying a dark overlay over the photo; overlays read heavy and add nothing.
- **A device fills its tile.** A phone or laptop mock is large enough to run off two edges, so no empty tile corner remains.
- **Perspective in moderation.** A slight 3D tilt on a code editor or a language list adds depth; a screenshot of a panel looks odd in strong perspective. Keep panels flat.

## Glass pills

Frosted pills floating over an image, Pixelmator style: semi-transparent white, `backdrop-filter: blur()`, a soft shadow and a light inner edge. Give them **depth** in three layers: *near* (sharp, full opacity), *mid* (slightly smaller, faint blur), *far* (smaller, blurred, faded). Let some run off the tile edge. Keep the count low enough that the image still reads; when it looks busy, remove far pills first and show more of the image.

## Pill clouds

For a long list (all components, all integrations, all languages): rows of pills, rotated a few degrees, running off both sides. Use a light neutral fill so the cloud does not compete with the heading, lift the few items the sheet is about (white with a shadow), and fade the left and right edges into the tile background with a gradient overlay that starts below the heading.

## Content patterns that worked

- An **activity calendar** (cells per working day, darker = more) for "how much work".
- A **terminal** with real test names and the checks that run on every change, for "quality".
- **Reusable parts shown as parts**: render the real button, checkbox, radio, quantity stepper, price label and notice, captioned in plain words; never list code names.
- **One variable line with a colour picker** for "change it in one place".
- A **feature card** over the photo for an accessibility or other key claim, phrased in the audience's words.

## Text and accessibility

- Heading font heavy and tight; plain words for a non-technical audience.
- HTML route: each tile is a `section` with a heading and an `.sr` description holding the full facts; decorative layers are `aria-hidden`; one visually hidden `h1` names the sheet.
- Measure contrast; 3:1 for large bold text, 4.5:1 below 18.66 px bold. Brand pairings that fail (white on a bright orange, for example) need the user's explicit approval, recorded in the brief.
- Never put the presenter's name large on the sheet, and never show ratios the audience cannot judge (commit counts across people, for example).
