---
name: tuinmaximaal-email
description: Tuinmaximaal emails in the design system, from brief to paste-ready HTML - marketing emails for Dynamics 365 Customer Insights - Journeys (newsletters, product promotions), transactional templates for Magento, and the PDFs sent with them (order confirmation, invoice, offerte). Use for new emails, redesigns and feedback rounds.
---

# Tuinmaximaal email

An email goes brief → build → review → check, then feedback rounds until the user accepts it. Settle the **platform** first; its reference holds the build, review, check and hand-over:

- **Customer Insights**: marketing emails to subscribers, usually asked for by a marketer in Claude on the web or desktop. [references/customer-insights.md](references/customer-insights.md): plain-language conversation, the section kit and the script that assembles and checks the email.
- **Magento**: transactional emails the webshop sends, worked on by a developer. [references/magento.md](references/magento.md).
- **A PDF sent with an email** (order confirmation, invoice, offerte): [references/print.md](references/print.md).

Every fact in an email comes from the brief, the existing template, the user or the live shop; a missing one is a visible `[PLACEHOLDER: …]`. Data that differs per recipient is the platform's personalisation, never a placeholder. Brand facts (USPs, guarantees, service hours) come from the `tuinmaximaal-copy` skill's `references/brand.md` when it is installed; otherwise ask in the brief.

## 1. Brief

Read the request, everything attached and the email the new one replaces or builds on. Facts you can look up are yours to find; decisions are the user's.

Ask what is still open in rounds: number each question, give your recommended answer, and word it so "yes" accepts it. Recompute what is open from the answers and ask the next round.

Write `BRIEF.md` in a working folder, or a Markdown artifact where there is no file system:

```markdown
# Brief: <name>

**Goal:** what the reader does after reading.
**Platform:** Customer Insights or Magento; for Magento the E-code and language variants.
**Audience:** who receives it and when; marketing (commercial) or transactional.
**Content:** each text, image, link and price with its source. Unknowns: [PLACEHOLDER: …].
**Personalisation:** each per-recipient value and its fallback.
**Out of scope:** …
```

Done when every field is filled or marked open, and the user confirms the brief.

## 2. Build, review, check

Follow the platform reference. Shared by both:

- **Design system.** Colours, type, shapes and the logo follow the web design skill's [DESIGN.md](../tuinmaximaal-web-design/DESIGN.md); every value is a variable from `assets/tokens.css`, generated from the theme, written out as its value where mail clients need it.
- **One goal per email:** beige holds the core message and the one primary button, labelled with its action; white holds the details.
- **The email reads with images off:** headlines and prices are live text, and every image has alt text that carries its message.
- **Contrast** meets WCAG AA, except white on `--lighter-green` (the brand's primary button) and white on `--orange` on heavy text.
- **Header, footer and company details** stay as the platform has them; a proposed change or omission is a **Voorstel** in the report.

Done when the platform's check holds, or each miss is in the hand-over.

## 3. Rounds

Each round of feedback, on an email or its PDF, follows [references/rounds.md](references/rounds.md): versioned files, `DECISIONS.md`, and a report the user can veto.

## Delivery

Deliver the files the platform reference names, as downloadable files where the environment has a file system, otherwise as artifacts. Decisions and open questions come first; the last line is always `Not checked here: <skipped checks and fallbacks, or none>`, in the developer block when the user is a marketer.
