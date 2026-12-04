# Deck: a design case study as HTML slides

Argue the stakeholder case from problem and evidence to an ask. For Figma or PowerPoint, convert only the accepted deck.

## Steps

1. **The question.** The brief's Question, as the audience would ask it ("A veranda has 13 questions and up to 15 extra screens. What is easiest for the customer?"). Done when it fits on one line and opens slide 1.
2. **The storyline.** Problem → who it's for → where it goes wrong now (with data) → the design directions and why → how they compare → what's still open → the ask. One slide per question the audience would ask. Done when every slide has its question written next to it and the user has agreed the outline. Ten slides is plenty.
3. **The facts file.** Before a number goes on a slide, record it in a facts file (e.g. `research/facts.json`): the value as shown, its source (export, query, measured walk), the period, n, and its caveat. Done when every number and claim on the planned slides has an entry.
4. **Build** `<name>-vN.html`, a new file per version: one `<section class="slide">` per slide at 1920 × 1080, scaled to fit the window, arrow keys to page, and print CSS (`@page { size: 1920px 1080px; margin: 0 }`, a page break after each slide) so the browser saves it as a PDF. Speaker notes go in an `<aside class="notes">` per slide, hidden on screen. Done when every slide pages with the arrow keys and prints as one PDF page.
5. **Review slide by slide** with the user: settle one slide, apply it, then the next. A round of changes is a new `-vN` file.
6. **Check.** Require a matching facts-file entry for every number on a slide or in its notes; where the project has a deck check, run it.

## Slide rules

- **One diagram or image per slide**, up to about 30 words of visible text (title, key sentence, quotes; diagram labels don't count), and one number at most as the eye-catcher.
- **Show the thing.** Flows, option trees, journeys with drop-off markers, bars and tables, drawn in HTML and SVG, in place of bullet lists. Show the design itself: the variants side by side at the same moment, desktop with the phone in front, with a direct link and a QR code to each. Slides name variants by letter or name; version numbers change with every round and stay in the file names.
- **Numbers in a chart are data labels.** Their size follows the data they label, in one weight; a bigger value gets the bigger font.
- **Every data slide carries a source label**: source · period · n (e.g. "Hotjar · 11 nov – 1 dec · 3 weken, laagseizoen"). Notes stay very short: what the speaker says, one source line and the caveats.
- **Claims match the evidence.** "Pakt aan", not "lost op", for an effect nobody measured. Compare like with like: prototype against prototype, production against production; a before/after across a launch, a season or a tracking change proves nothing. The argument is UX; build cost and feasibility belong to another meeting.
- **Design system:** white slides, beige cards, green text; the title in ArticulatCF 900 at 52px with one orange highlight rotated −2°, the key sentence 500 at 34px under it.
