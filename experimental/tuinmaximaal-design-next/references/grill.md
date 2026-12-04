# Grill: interview to a brief

<!-- Adapted from mattpocock/skills (grilling), julianoczkowski/designer-skills (design-brief), addyosmani/agent-skills (interview-me) and Impeccable (shape); see ../NOTICE.md. -->

Reach a shared understanding of what to build before anything is drawn. The interview runs as long as the design needs; it ends in a `BRIEF.md` the user confirms.

## 1. Look first

Read the request and everything attached, [PRODUCT.md](../PRODUCT.md), the brand facts, and the **baseline**: the live page or the latest prototype the design sits on or replaces. Fetch the URL; without a browser, ask for a screenshot.

Facts you can look up are yours to find; decisions are the user's.

## 2. State your reading

One sentence: what you think the user wants and why, plus what is still unknown. The user corrects a wrong reading faster than they answer an open question.

## 3. Interview in rounds

Each round asks every question whose answer doesn't depend on another open question: numbered, each with your recommended answer, worded so "yes" accepts it. Use multiple choice (AskUserQuestion where the environment has it) when the options are discrete, free text otherwise. Each answer reshapes what is still open; recompute and ask the next round.

Ask the **non-obvious** questions: trade-offs, edge cases, the longest German string, empty and error states, what the design replaces, who maintains the content, what a phone shows first. Ask for **examples**: screenshots, competitor pages (DESIGN.md → Overview → References), earlier prototypes, and what it should not feel like.

The branches to settle:

- **Question.** The one design question, and the decision the user makes from the result.
- **For whom.** The visitor and the moment: arriving from a category, comparing lines, back after configuring.
- **Baseline.** The page or prototype version it has to match, and what of it holds.
- **Facts.** Every fact the design shows, with its source, or `[PLACEHOLDER: …]`.
- **Examples.** What to take from each.
- **Fixed.** What holds across every variant: content, primary action, product data.
- **Spread.** One direction, or variants from safe (the baseline plus the change) to bold.
- **Output.** Web prototype, email, print, deck or bento; which interactions and states matter. A bento also settles its canvas and the images on hand ([bento.md](bento/bento.md), step 1).
- **Out of scope.**

Done when every branch has an answer, a placeholder, or an **Open** line the user agreed to leave for the first review, and you can predict the user's answer to the next question you would ask.

## 4. Write the brief

The brief is the build's only input: write it so a designer who missed the interview could build from it. Write `BRIEF.md` in the scratch folder ([prototype.md → Files](prototype.md#files)), or as a Markdown artifact where there is no file system:

```markdown
# Brief: <name>

**Question:** … and the decision it informs.
**For whom:** …
**Baseline:** <URL or file, version, date>; what holds.
**Facts:** each with its source (PRODUCT.md, brand.md, shop URL, user). Unknowns: [PLACEHOLDER: …].
**Examples:** <link or file>: what to take from it. Not like: …
**Fixed:** …
**Directions:** one line each, or "one direction".
**Output:** …; states that matter.
**Out of scope:** …
**Open:** questions for the first review.
```

Done when the user confirms the brief. Every later round reads it; a change to it is the user's call, recorded in the brief with its date.

## Next

Build from the brief with the output's reference: web, [prototype.md](prototype.md) (a product page adds [pdp.md](pdp.md)); [email.md](email.md); [print.md](print.md); [deck.md](deck.md); or [bento.md](bento/bento.md).
