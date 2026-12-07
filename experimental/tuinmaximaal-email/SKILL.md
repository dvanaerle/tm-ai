---
name: tuinmaximaal-email
description: Design Tuinmaximaal emails and the transactional PDFs sent with them in the design system, from a brief to a reviewable prototype and finished table HTML (MJML where available). Use for campaign, service and transactional emails, their PDFs (order confirmation, invoice, offerte), redesigns and feedback rounds.
---

# Tuinmaximaal email

An email goes brief → build → review page → check, then feedback rounds until the user accepts it. A PDF sent with an email follows [references/print.md](references/print.md) for build, review and check. Every step works without Node or a browser; use the MJML compiler and a browser where the environment has them.

Every fact in an email comes from the brief, the existing template, the user or the live shop; a missing one is a visible `[PLACEHOLDER: …]`. Brand facts (USPs, guarantees, service hours) come from the `tuinmaximaal-copy` skill's `references/brand.md` when it is installed; otherwise ask in the brief.

## 1. Brief

Read the request, everything attached and the existing email the new one replaces or builds on; ask for its HTML or a screenshot when you can't open it. Facts you can look up are yours to find; decisions are the user's.

Ask what is still open in rounds: number each question, give your recommended answer, and word it so "yes" accepts it. Recompute what is open from the answers and ask the next round.

Write `BRIEF.md` in a working folder, or a Markdown artifact where there is no file system:

```markdown
# Brief: <name>

**Goal:** what the reader does after reading.
**Type:** campaign, service or transactional; when it is sent and to whom.
**Base:** the existing email or template it builds on; what of it holds.
**Content:** each text, image, link and price with its source. Unknowns: [PLACEHOLDER: …].
**Combinations:** the axes the review page switches (address type, footer, company block, copy, market, width).
**Out of scope:** …
```

Done when every field is filled or marked open, and the user confirms the brief.

## 2. Build

Write `<name>-v1.html`: table HTML at 600px wide with inline styles, the way MJML outputs it. Where the `mjml` compiler runs, write `<name>-v1.mjml` instead, following [references/mjml.md](references/mjml.md), and compile it to the HTML.

**Design system**, as values (email clients drop classes and variables); the rest are in [references/tokens.md](references/tokens.md):

| Role | Value |
|---|---|
| Text, headings, header and footer band | `#003017` |
| Primary button | `#809700`, white 16px label at 600, 4px radius, padding 12px 24px 8px, a 4px `#6D8005` bottom border drawn so Outlook keeps it |
| Price box, heading highlight | `#FF8000` with white text, on heavy text only |
| Beige band (intro), sand block | `#FFF5ED`, `#F5E6D7` |
| Hairlines, card outlines | `#E3E3E3`, 1px |
| Muted text | `#636363` |
| Cards and images | 8px radius; spacing in 4px steps |
| Font | Open Sans, then Arial and Helvetica; 800 for headings |

- **The −2° tilt** on the price box and highlights: Outlook and Gmail drop CSS transforms, so each gets a flat fallback that still reads as the brand chip.
- **Logo:** the hosted logo image of the existing template, on its green box. `assets/logo.svg` (white) is for the review page only; email clients don't show SVG.
- **Limits:** up to three columns side by side; the HTML stays under about 100 KB, where Gmail clips.

**Content:**

- Header, footer, company details and address blocks follow the existing templates and the live site's footer. A new layout keeps every element of the current email.
- Repeated address, order-line and total blocks keep one position for each part across instances.
- Text comes from the existing template or the user. Copy rewrites go through `tuinmaximaal-copy` when it is installed; without it, the old text stays.

Done when every brief item is in the email or listed as a placeholder.

## 3. Review page

An email has more combinations than variants. Build one review page that shows the email in an iframe per combination, with a switcher per axis (`?address=…&footer=…&width=375`). It opens by double-click: compile beforehand and inline the images as data URIs.

Done when every combination in the brief opens in the review page.

## 4. Check

- Every combination fits 600px and a true 375px viewport without horizontal overflow.
- Contrast meets WCAG AA, except white on `#809700` (the brand's primary button) and white on `#FF8000` on heavy text; a heading that fails at its size goes up a step and keeps its colour.
- Every tilted element still reads with transforms disabled.
- Company details are present. Record any other proposed omission from the live email as a **Voorstel** in the report.

With a browser, check in it; without one, ask the user for screenshots at 600 and 375, or name the check on the `Not checked here` line. Every review is a browser preview: the hand-over says "Preview: a developer builds it in MJML and checks it in Outlook and Gmail".

Done when every item holds for every combination, or the miss is in the hand-over.

## 5. Rounds

Keep, beside `BRIEF.md`, one file per round (`-vN` in the name; the previous version stays untouched) and `DECISIONS.md`: one line per decision under **Accepted**, **Rejected** or **Open**, each with the version it was made in.

Each round:

1. Read the brief and the decisions before touching the email.
2. Split the feedback into numbered items, one per point; ask before building where an item is ambiguous.
3. Build the next version from the previous one. Done when every item has a change or a reason it has none.
4. Check that every Accepted decision is still in the new version, then run the check above.
5. Report each item with what changed and where to see it, then a separate **My own calls (veto any)** list for changes the user didn't ask for. Removing an element the user accepted, or one the live email has, is a Voorstel: the email keeps it until the user says yes.
6. Update `DECISIONS.md`.

## Delivery

Deliver the HTML (and the `.mjml` source where it compiled) and the review page as files or artifacts. Decisions and open questions come first; the last line is always `Not checked here: <skipped checks and fallbacks, or none>`.
