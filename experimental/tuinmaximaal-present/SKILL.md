---
name: tuinmaximaal-present
description: Present Tuinmaximaal design work as an HTML slide deck or a bento sheet. Desktop only; needs Node and Playwright.
disable-model-invocation: true
---

# Tuinmaximaal present

Turn design work (prototypes, research, results) into something to show. A **deck** argues a case to stakeholders, slide by slide, from problem and evidence to an ask. A **bento** sums the work up on one visual sheet of large tiles.

## Setup

The scripts need Node and Playwright with Chromium. They resolve Playwright from the current folder, then from this skill's folder, then from the global packages; where none has it, run once in the working folder: `npm i -D playwright && npx playwright install chromium`. Script and asset paths below are relative to this skill's folder.

Keep the material (brief, notes, images, builds) in a working folder of its own, `<dir>`, outside version control unless the user says otherwise.

## Brief

Write `<dir>/BRIEF.md`:

```markdown
# Brief: <name>

**Question:** the one question the audience asks, on one line.
**Audience:** who watches, and what they decide afterwards.
**Material:** each prototype, number and image on hand, with its source.
**Format:** deck, or bento with its canvas.
**Feedback:** | Version | Worked | Did not work |
```

Look up what you can; ask the user the rest. Done when every field is filled and the user confirms the brief.

## Build

- **Deck:** [references/deck.md](references/deck.md).
- **Bento:** [references/bento/bento.md](references/bento/bento.md).

Every round is a new version beside the previous one, which stays untouched; record the user's reaction to each version in the brief's feedback table.

## Delivery

Deliver the HTML and its PDF (and the bento's PNG) as files. Decisions and open questions come first; the last line is always `Not checked here: <skipped checks, or none>`.
