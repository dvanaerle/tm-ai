---
name: apple-hig
description: "Apple's Human Interface Guidelines (HIG) as the yardstick for responsive web UX: what a site or browser tool shows, where, and how it behaves. Use when deciding whether an element belongs, designing or prototyping a page, flow or tool, reviewing or simplifying an interface, or when the HIG comes up."
---

# Apple's design principles for the web

The principles decide what is on screen, where it sits and how it behaves; the project's design system decides the look, and its choices still meet the measurable floors in the principles (contrast, target size, room between controls, text at 200 %). When the project has a design-system skill, that skill runs the job: apply this one inside it and put the findings in its single report. When the filter would cut or move something a brand rule requires, the brand rule stands and the finding is recorded as a **tension**.

The yardstick is [`references/principles.md`](references/principles.md): the **simplicity filter** every element runs through, then the eight principles with their rules for the web.

## Jobs

- **Quick check**, one element or decision: run it through the filter and the matching principle's section. Done when you have answered with its fate or form finding, the rule and the fix, in a few lines.
- **Design**, a page, feature, flow or prototype designed or reshaped: follow [`references/design.md`](references/design.md).
- **Review**, an existing interface to audit or simplify: follow [`references/review.md`](references/review.md).
- **Maintenance**, refreshing `source/` or editing this skill: follow [`references/maintenance.md`](references/maintenance.md).

Before Design or Review, read `references/principles.md` in full and the crawl date on line 1 of `source/_index.tsv`; when it is over six months old, suggest a refresh to the user and carry on.

## Findings

Every job reports findings in one shape: surfaces, principle, what's wrong, evidence, rule, fix, severity.

- **Rule**: an HIG rule quoted word for word from `source/` (Apple's text behind the principles) with its page, or a web note from the principles, labelled as one. A rule the principles left out may come from `source/` when it holds for any design system.
- **Fix**: one concrete change to behaviour or structure.
- **Severity**: **Blocks**, the main task fails or stalls for some people (no keyboard path, a target under 24 px, an error without a remedy); **Hinders**, it gets slower or more error-prone (too many visible choices, a confirmation where undo would do); **Polish**, craft or consistency only.
- Rank by severity, then by reach (surfaces or traffic touched). One problem on several surfaces is one finding that lists them.
