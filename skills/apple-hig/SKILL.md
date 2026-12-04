---
name: apple-hig
description: Apple's Human Interface Guidelines (HIG) as the yardstick for responsive web UX: what a site or browser tool shows, where, and how it behaves. Use when deciding whether an element belongs, designing or prototyping a page, flow or tool, reviewing or simplifying an interface, or when the HIG comes up.
---

# Apple's design principles for the web

The principles decide what is on screen, where it sits and how it behaves; the project's design system decides the look, and its choices still meet the measurable floors in the reference (contrast, target size, room between controls, text at 200 %). When the project has a design-system skill, that skill runs the job: apply this one inside it and put the findings in its single report. When the filter would cut or move something a brand rule requires, the brand rule stands and the finding is recorded as a **tension**.

## Jobs

- **Quick check**, one element or decision: run the filter and the matching section of [`references/principles.md`](references/principles.md). Done when you have answered with its fate or form fix, the rule and the fix, in a few lines.
- **Design**, a page, feature, flow or prototype designed or reshaped: follow [`references/design.md`](references/design.md).
- **Review**, an existing interface to audit or simplify: follow [`references/review.md`](references/review.md).

Before Design or Review, read `references/principles.md` in full and the crawl date on line 1 of `source/_index.tsv`; when it is over six months old, suggest a refresh to the user and carry on.

## The simplicity filter

Run every element (feature, control, panel, label, line of text) through it.

**Fate**, whether and where it appears:

1. **Purpose**: "Prioritize your app's most important features by aligning with how people want to use it" (`design-principles`). An element that serves neither the product's purpose nor a person's need on this surface is **out**; rate the rest main task, secondary or rare.
2. **Progressive disclosure**: "Use progressive disclosure to make layouts cleaner and easier to interact with" (`layout`). Frequent and important is **visible** beside its content; occasional is **one step away** (menu, disclosure, panel); rare goes to **settings**. "Simplicity isn't minimalism": hiding what people need fails as much as clutter. When you can't tell how often people use it, ask the user.

**Form**, for what stays; each "no" is a finding with its fix:

3. **Words**: "Choose exactly the words you need to convey a concept or label a control" (`design-principles`).
4. **Hierarchy**: one primary thing per surface, the rest clearly secondary. "Establish hierarchy" (`design-principles`).
5. **Familiarity**: "Once you establish a behavior or appearance for an element, apply it throughout your design." (`design-principles`)

## Findings

Every job reports findings in one shape: surfaces, principle, what's wrong, evidence, rule, fix, severity.

- **Rule**: an HIG rule quoted word for word from `source/` with its page, or a web note from the reference, labelled as one.
- **Fix**: one concrete change to behaviour or structure.
- **Severity**: **Blocks**, the main task fails or stalls for some people (no keyboard path, a target under 24 px, an error without a remedy); **Hinders**, it gets slower or more error-prone (too many visible choices, a confirmation where undo would do); **Polish**, craft or consistency only.
- Rank by severity, then by reach (surfaces or traffic touched). One problem on several surfaces is one finding that lists them.

## Source

`source/` is Apple's text behind the reference: open a page for exact wording or a rule the reference left out, carrying over only rules that hold for any design system. To refresh, run `node scripts/crawl.mjs source` from this folder and act on what it prints. After every refresh or edit to this file or `references/`, `node scripts/check-quotes.mjs` must pass.
