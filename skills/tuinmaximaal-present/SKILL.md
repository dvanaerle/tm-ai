---
name: tuinmaximaal-present
description: Tuinmaximaal presentations (presentatie, deck, slides, PowerPoint), as a slide deck (a design case study, a report or a pitch) or a bento sheet of what a finished project delivered. Use for any new presentation or sheet, whatever format is asked, a feedback round, or converting an accepted one to PowerPoint, Figma or an animation.
---

# Tuinmaximaal present

## Setup

Install Playwright when a script asks for it. Script and asset paths are relative to this skill's folder.

Keep the material, images included, in a working folder, `<dir>`, outside version control unless the user says otherwise.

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
- **Earns its place.** A word, line or tile earns its place when the audience would miss it; cut the rest.
- **The audience's words.** Text says what the presenter would say in the room, about the subject, in the names the audience uses.
- **Claims match the proof.** Every number is **sourced**: its source and period, and for a sample its n and caveat. Each is one the audience can judge: a share of commits or pull requests says nothing when history was lost or work is shared. "Pakt aan" for an effect nobody measured, "lost op" for a measured one. A before/after proves an effect when nothing **confounds** it: a launch, a season or a tracking change in between does.
- **Design system.** Colours, type, shapes and the logo follow the web design skill's [DESIGN.md](../tuinmaximaal-web-design/DESIGN.md), read from its `# Tuinmaximaal design system` heading (the front matter above it is generated token data); colours are variables from `assets/tokens.css`.

## Build

- **Deck**: follow [references/deck.md](references/deck.md).
- **Bento**: follow [references/bento.md](references/bento.md).

Every **round** is a new version; record the user's reaction in the brief's feedback table.

## Hand-over

Deliver the HTML and its PDF (and the bento's PNG). Other formats (PowerPoint, Claude Slides, Figma, an animation) come on request, converted from the accepted version and delivered beside its HTML; a `.pptx` carries the charts as images. Decisions and open questions come first; the last line is always `Not checked here: <every check a step asks for that this run skipped, or none>`.
