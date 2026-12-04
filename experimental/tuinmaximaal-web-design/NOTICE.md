# Notice

## Impeccable

Parts of [references/checklist.md](references/checklist.md) (the craft floor and the refine checklist) and [references/audit.md](references/audit.md) (the ranked report) are adapted from **Impeccable** v4.4.0.

- Original work: https://github.com/pbakaus/impeccable
- Copyright 2025 Paul Bakaus
- Licence: Apache License 2.0; the full text is in [LICENSE-Apache-2.0.txt](LICENSE-Apache-2.0.txt)
- Source files: `reference/craft-floor.md` (Verify and Refuse), `reference/audit.md`, `reference/polish.md`, `reference/harden.md` and `reference/adapt.md`

Our changes:

- Condensed into one checklist for Tuinmaximaal, shared by the review of a build and the audit of an existing page; Impeccable's commands, scripts, detector, hooks and context loading are not used.
- The Refuse defaults are rewritten as positive targets, each followed by the pattern to flag.
- Dropped items that conflict with the Tuinmaximaal design system or don't apply to it: sourcing and self-hosting a display face, theming browser surfaces, one authored motion moment and effects beyond transform and opacity, geometric masks, light or dark per use scene, the display-size and tracking thresholds.
- Thresholds adjusted to DESIGN.md: the 28px type ceiling, 100–300ms motion, the theme's breakpoints, 16:9 product media.
- The 0–4 dimension scores are replaced by findings ranked P0–P3, each with the rule it breaks and a fix in theme classes.
- Added the Tuinmaximaal design-system checks, long DE/FR strings in the harden step (pointing to DESIGN.md → Multi-country), and a CRO lens (CTA visibility, trust signals, friction) that benchmarks against DESIGN.md → Overview → References.
- Added craft-floor items of our own: the border rule, one big moment per page, the logo-swap test, 16:9 for product media only, and generic card grids under Structure; later the container width, the beige intro, borders on coloured boxes, and eyebrow labels as their own Headings item.
- The nested-cards rule allows one level of nesting when the inner box changes surface, and flags one wrapper around everything.
- Craft-floor targets that DESIGN.md already sets (contrast ratios, spacing, type measure, motion) are replaced by pointers to it, and the composition items keep their flag lines with the DESIGN.md section that holds the rule.

## Other sources

Adapted, condensed and rewritten for Tuinmaximaal; none of their scripts or tooling is used. The Apache-2.0 sources share the licence text in [LICENSE-Apache-2.0.txt](LICENSE-Apache-2.0.txt). Like our own text, the adapted parts follow one writing standard: every step ends on a completion criterion (the grill's end is every branch answered or listed as open), rules are stated as the target rather than a ban, and each rule has one home (Coolblue in DESIGN.md → Overview → References, long strings in DESIGN.md → Multi-country, the review and the audit in one checklist).

| Source | Licence | Used in |
|---|---|---|
| [mattpocock/skills](https://github.com/mattpocock/skills): `grilling`, `prototype` (UI branch) | MIT, © Matt Pocock | [grill.md](references/grill.md): rounds with recommended answers, facts looked up; [prototype.md](references/prototype.md): the question decides the shape, radically different variants in context, the switcher |
| [emilkowalski/skills](https://github.com/emilkowalski/skills): `prototype` | MIT, © Emil Kowalski | The switcher's number keys in `assets/prototype-skeleton.html` |
| [julianoczkowski/designer-skills](https://github.com/julianoczkowski/designer-skills): `design-brief`, `design-review` | Apache-2.0 | [grill.md](references/grill.md): the brief file and its fields; [review.md](references/review.md): screenshots at fixed widths, asking for them without a browser; the review now runs the shared [checklist.md](references/checklist.md) |
| [addyosmani/agent-skills](https://github.com/addyosmani/agent-skills): `interview-me` | MIT | [grill.md](references/grill.md): state your reading first; stop when you can predict the answers |
| [anthropics/knowledge-work-plugins](https://github.com/anthropics/knowledge-work-plugins): `design-system` (extend) | Apache-2.0, © Anthropic | [promote.md](references/promote.md): problem, nearest component, tokens, states and open questions in the proposal |
| [pbakaus/impeccable](https://github.com/pbakaus/impeccable): `shape` | Apache-2.0, © Paul Bakaus | [grill.md](references/grill.md): state the likely reading and invite correction |
