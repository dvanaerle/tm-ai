---
name: tuinmaximaal-present
description: Tuinmaximaal presentations, as a slide deck (a design case study, a report or a pitch) or a bento sheet of what a finished project delivered.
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

## Rules for both formats

- **Proof.** The audience sees the real thing: the design, a real screenshot, the real UI part, a photo of the product in use, a chart or a count drawn from the data. Proof that makes its point unaided stands alone, large, under a label of a few words.
- **Focal point.** One per slide, one hero tile per sheet: the proof the eye lands on first.
- **Every word earns its place**: it tells the audience what they would miss without it.
- **The audience's words.** Text says what the presenter would say in the room, about the subject itself rather than the slide, in the audience's names for things rather than code names.
- **Claims match the proof.** Every number carries its source and period, and is one the audience can judge: a share of commits or pull requests says nothing when history was lost or work is shared. "Pakt aan", not "lost op", for an effect nobody measured. A before/after proves an effect only when nothing else changed between them: a launch, a season or a tracking change breaks it.
- **Design system.** Colours, type, shapes and the logo follow the web design skill's [DESIGN.md](../tuinmaximaal-web-design/DESIGN.md); colours are variables from `assets/tokens.css`.

## Build

- **Deck**, an argument on slides (case study, report, pitch): follow [references/deck.md](references/deck.md).
- **Bento**, one sheet wrapping up a finished project: follow [references/bento.md](references/bento.md).

Every **round** is a new version; record the user's reaction in the brief's feedback table.

## Delivery

Deliver the HTML and its PDF (and the bento's PNG). Other formats (PowerPoint, Claude Slides, Figma, an animation) only on request, converted from the accepted version and delivered beside its HTML; a `.pptx` carries the charts as images. Decisions and open questions come first; the last line is always `Not checked here: <skipped checks, or none>`.
