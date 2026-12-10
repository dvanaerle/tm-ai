---
name: tuinmaximaal-present
description: Tuinmaximaal presentations, as a slide deck for a design case study, a monthly or weekly report or a pitch, or as a bento sheet showing what a finished project delivered.
---

# Tuinmaximaal present

## Setup

The scripts need Node and Playwright with Chromium, and find one already installed (claude.ai has it). Only when a script reports Playwright missing, run once in the working folder: `npm i -D playwright && npx playwright install chromium`. Paths below are relative to this skill's folder.

Keep the material (brief, notes, images, builds) in a working folder, `<dir>`, outside version control unless the user says otherwise.

## Brief

Write `<dir>/BRIEF.md`:

```markdown
# Brief: <name>

**Question:** the one question the audience asks, on one line.
**Audience:** who watches, and what they decide afterwards.
**Material:** each prototype, number and image on hand, with its source.
**Format:** deck (case study, report or pitch), or bento with its canvas.
**Feedback:** | Version | Worked | Did not work |
```

Done when every field is filled and the user confirms the brief.

## Build

- **Deck:** [references/deck.md](references/deck.md).
- **Bento:** [references/bento/bento.md](references/bento/bento.md).

Every round is a new version beside the previous one; record the user's reaction in the brief's feedback table.

## Delivery

Deliver the HTML and its PDF (and the bento's PNG); a `.pptx` only on request. Decisions and open questions come first; the last line is always `Not checked here: <skipped checks, or none>`.
