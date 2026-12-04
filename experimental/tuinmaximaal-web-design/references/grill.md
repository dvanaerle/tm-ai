# Grill: interview to a brief

<!-- Adapted from mattpocock/skills (grilling), julianoczkowski/designer-skills (design-brief) and addyosmani/agent-skills (interview-me); see ../NOTICE.md. -->

Reach a shared understanding of what to build before anything is drawn; it ends in a `BRIEF.md` the user confirms.

## 1. Look first

Read the request and everything attached, [SKILL.md → What the shop has](../SKILL.md#what-the-shop-has), the brand facts, and the live page or latest prototype the design sits on or replaces. That page is a source of content and facts only (what the page must keep: content, facts, primary action), never of the look. Fetch the URL; without a browser, ask for a screenshot.

Facts you can look up are yours to find; decisions are the user's.

## 2. Interview in rounds

Round 1 always opens with `Q1: "My reading: <one sentence>. Correct?"`, alongside the rest of the frontier. Each round asks every question whose answer is independent of the other open questions: numbered, each with your recommended answer, worded so "yes" accepts it. Use multiple choice (AskUserQuestion where the environment has it) when the options are discrete, free text otherwise. Each answer reshapes what is still open; recompute and ask the next round.

The brief's fields below are the branches to settle. Ask the **non-obvious** questions: trade-offs, edge cases, the longest German string, empty and error states, who maintains the content, what a phone shows first. Ask for **examples**: screenshots the user attaches, earlier prototypes, and what it should not feel like.

Done when every field has an answer or is listed under Open, and you can predict the user's answer to the next question you would ask.

## 3. Write the brief

Write `BRIEF.md` in the scratch folder ([prototype.md → Files](prototype.md#files)), or as a Markdown artifact where there is no file system:

```markdown
# Brief: <name>

**Question:** the one design question, and the decision the user makes from the result.
**For whom:** the visitor and the moment: arriving from a category, comparing lines, back after configuring.
**Baseline:** <URL or file, version, date>; the content, facts and primary action it must keep.
**Facts:** each with its source (SKILL.md, brand.md, shop URL, user). Unknowns: [PLACEHOLDER: …].
**Examples:** <link or file>: what to take from it. Not like: …
**Fixed:** what holds across every variant: content, primary action, product data.
**Directions:** one line each, or "one direction".
**Output:** the interactions and states the prototype has to show.
**Out of scope:** …
**Open:** questions for the first review.
```

The user confirms the brief. Every later round reads it; a change to it is the user's call, recorded in the brief with its date.

## Next

Build from the confirmed brief with [prototype.md](prototype.md).
