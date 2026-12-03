---
name: apple-hig
description: Apple's design principles (HIG) as the yardstick for what a responsive web UI shows, where it sits and how it behaves, on phone, tablet and desktop. Use when designing, prototyping, simplifying or reviewing a website's or browser tool's UX, deciding whether an element earns its place, or when the HIG or Apple's design principles come up. Next to a project design-system skill it supplies the behaviour rules; that skill decides the look. Not for native apps or visual styling.
---

# Apple's design principles for the web

The yardstick is the design-principles page of Apple's Human Interface Guidelines (`source/design-principles.md`), applied to responsive web projects: websites and browser-based tools that run on phone, tablet and desktop, by touch, mouse and keyboard. Read "app" in Apple's text as the site or tool.

The project's own design system decides the look: type, colour, spacing, components. The principles decide what is on the screen, where it sits and how it behaves. The measurable floors in the reference (contrast, target size, room between controls, text at 200 %) are conditions the design system's choices meet, not a style.

## Next to a design-system skill

When the project has its own design-system skill, that skill runs the job and decides the look. Apply this skill inside it: the principles and the simplicity filter are its yardstick for what shows, where and how it behaves, and the findings go into that skill's report, so one report comes out. When the filter would cut or move something a brand rule requires, the brand rule stands and the finding is recorded as a **tension**.

## The principles

Apple's eight principles, in Apple's words: the principle's line, then the rules under it. They are "tools to help you weigh competing priorities and make key decisions on the path to a great design."

- **Purpose**: "Make something meaningful." Create value. Keep focused. Find new ways to solve the problem.
- **Agency**: "Let people do things their own way." Stay out of the way. Give people the freedom to explore. Help people recover from mistakes.
- **Responsibility**: "Act in people's best interest." Be fully transparent about what your product does and why. Keep people's information safe.
- **Familiarity**: "Build on what people know." Use concepts that people know. Keep visuals and interactions consistent. Provide clear feedback.
- **Flexibility**: "Adapt to diverse contexts and needs." Design for everyone. Preserve a person's context. Consider a variety of input methods. Approach every platform with intention.
- **Simplicity**: "Be clear and direct." Include just what's necessary. Be concise. Establish hierarchy.
- **Craft**: "Care about every detail." Quality sets the tone. Experiment and iterate. Maintain your craft.
- **Delight**: "Make it human." Identify the emotion you want to inspire. Create defining moments. Don't mistake delight for decoration. Consider the whole.

[`references/principles.md`](references/principles.md) puts each principle into practice: the HIG's own rules for it, quoted with their page, and how each lands on a responsive website.

## The simplicity filter

Run every element (feature, control, panel, label, line of text) through it in two parts.

**Fate** decides whether and where the element appears:

1. **Purpose**: does it serve the product's purpose or a person's need on this surface? "Prioritize your app's most important features by aligning with how people want to use it" (`design-principles`). If not, its fate is **out**. If it does, note its importance: main task, secondary, or rare.
2. **Distance**: does it need to be on screen now? "keeps the important things close by and lets the others fall away" (`design-principles`); "Use progressive disclosure to make layouts cleaner and easier to interact with" (`layout`). Importance and frequency set the fate: frequent and important is **visible** next to its content; occasional is **one step away** (a menu, disclosure or panel); rare goes to **settings**. "Simplicity isn't minimalism": hiding what people need fails this step as much as clutter does. When you can't tell how often people use it, ask the user.

**Form** shapes what stays; each "no" is a finding with its fix:

3. **Words**: are these exactly the words it needs? "Choose exactly the words you need to convey a concept or label a control" (`design-principles`).
4. **Hierarchy**: is it the one primary thing on its surface, or clearly secondary? "Establish hierarchy" (`design-principles`); "Order content by relative importance" (`layout`).
5. **Familiarity**: does it look and behave the way the same kind of element does elsewhere in the project? "Once you establish a behavior or appearance for an element, apply it throughout your design." (`design-principles`)

## Findings

Every job reports what it finds in one shape: surface (or surfaces), principle, what's wrong, evidence, the rule, the fix, severity.

- **Rule**: an HIG rule quoted word for word with its page, or a web note from the reference, labelled as a web note (WCAG, CSS media features). Every quote comes from `source/`.
- **Fix**: one concrete change to behaviour or structure; the design system keeps the look.
- **Severity**:
  - **Blocks**: the main task fails or stalls for some people (no keyboard path, a target under 24 px, an error without a remedy).
  - **Hinders**: the task gets slower or more error-prone (too many visible choices, a confirmation where undo would do).
  - **Polish**: craft or consistency only.
- Rank by severity, then by reach: how many surfaces, or how much of the traffic, it touches.
- One problem on several surfaces is one finding that lists them.

## Pick the job

- **Quick check**: one element or one decision, such as whether a button belongs on a surface. Run the filter and the principle the question touches, and answer in a few lines: the verdict (its fate, or the form fix), the rule, the fix.
- **Design**: a page, feature, flow or prototype designed or reshaped. Read [`references/design.md`](references/design.md) and follow it.
- **Review**: an existing interface to audit or simplify. Read [`references/review.md`](references/review.md) and follow it.

Design and Review read `references/principles.md` in full. Before either, read the crawl date on the first line of `source/_index.tsv`; when it is more than six months old, tell the user and suggest a refresh. The user decides whether to run it.

## Source

`source/` holds Apple's current text for the design-principles page and the 18 pages behind `references/principles.md`, without the per-OS sections (except the tooltip rules on Offering help), Spotlight and Apple's developer links; open one for exact wording or a rule the reference left out. Rules there that depend on Apple's own interface (Liquid Glass, SF Symbols, TipKit tips, system colours, type sizes in points, Siri) don't carry over to the web; the design system covers those parts. `scripts/keep.txt` lists them; `source/_index.tsv` lists every HIG page as kept or skipped, with the crawl date.

To refresh, run `node scripts/crawl.mjs source` from this folder. It names the kept pages that changed (update their rules in `references/principles.md`), the pages new at Apple (add one to `keep.txt` only when it explains a principle without prescribing Apple's look) and kept pages gone at Apple. When a page fails to fetch, the crawl is incomplete: it updates only the kept pages it fetched, removes nothing, leaves `_index.tsv` as it was and exits 1; run it again later.

Run `node scripts/check-quotes.mjs` after every refresh and every edit to this file or `references/`: every quote must still appear word for word in `source/`. Web notes sit outside the crawl; check them by hand when a new WCAG version is published.
