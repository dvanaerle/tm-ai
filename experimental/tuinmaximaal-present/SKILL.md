---
name: tuinmaximaal-present
description: Tuinmaximaal presentations, as a slide deck for a design case study, a monthly or weekly report or a pitch, or as a bento sheet showing what a finished project delivered.
---

# Tuinmaximaal present

## Setup

The scripts find an installed Playwright with Chromium (claude.ai has it); install it only when a script reports it missing. Script and asset paths are relative to this skill's folder.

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

Every round is a new version; record the user's reaction in the brief's feedback table.

## Delivery

Deliver the HTML and its PDF (and the bento's PNG). Other formats (PowerPoint, Claude Slides, Figma, an animation) only on request, converted from the accepted version and delivered beside its HTML; a `.pptx` carries the charts as images. Decisions and open questions come first; the last line is always `Not checked here: <skipped checks, or none>`.
