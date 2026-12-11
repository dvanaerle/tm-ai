---
name: tuinmaximaal-email
description: Tuinmaximaal email design, built to paste-ready HTML - newsletters and promotions for Dynamics 365 Customer Insights, transactional templates for Magento, and the PDFs sent with them (order confirmation, invoice, offerte). Use for a new email, a redesign or a feedback round.
---

# Tuinmaximaal email

An email goes brief → build → review → check, then feedback rounds until the user accepts it. Settle the **platform** first; its reference holds the build, review, check and hand-over:

- **Customer Insights**: marketing emails to subscribers, usually asked for by a marketer in Claude on the web or desktop. [references/customer-insights.md](references/customer-insights.md): plain-language conversation, the section kit and the script that assembles and checks the email.
- **Magento**: transactional emails the webshop sends, worked on by a developer. [references/magento.md](references/magento.md): where a template lives, and building it in `tm-mjml` or by hand.
- **A PDF sent with an email** (order confirmation, invoice, offerte): [references/print.md](references/print.md): what dompdf renders, the A4 layout and its check.

Every file this skill names lives in a working folder and is delivered as a download; where there is no file system, it is an artifact.

Every fact in an email comes from the brief, the existing template, the user or the live shop; a missing one is a visible `[PLACEHOLDER: …]`. A value that differs per recipient is **personalisation**: the platform's variable, with a fallback. Copy is written with the `tuinmaximaal-copy` skill, and brand facts (USPs, guarantees, service) come from its `references/brand.md`, when it is installed; otherwise ask for them in the brief.

A **Voorstel** is a change the user decides on before it is made, such as changing the frame (the header, footer and company details the platform puts around every email) or removing an element the live template or an accepted version has. It goes in the hand-over as a Voorstel, and the email or PDF keeps what it has until the user says yes.

## 1. Brief

Read the request, everything attached and the email the new one replaces or builds on. Facts you can look up are yours to find; decisions are the user's.

Ask what is still open a few questions at a time: number each, give your recommended answer, and word it so "yes" accepts it. Recompute what is open from the answers and ask again.

Write `BRIEF.md`:

```markdown
# Brief: <name>

**Goal:** what the reader does after reading.
**Platform:** Customer Insights or Magento; for Magento the E-code and language variants.
**Audience:** who receives it and when.
**Content:** each text, image, link and price with its source. Unknowns: [PLACEHOLDER: …].
**Personalisation:** each per-recipient value and its fallback.
**Out of scope:** …
```

Done when every field is filled or marked open, and the user confirms the brief.

## 2. Build, review, check

Follow the platform reference. Done when every item of its check passes or is named on the `Not checked here` line.

## 3. Rounds

Each round of feedback, on an email or its PDF, follows [references/rounds.md](references/rounds.md): versioned files, `DECISIONS.md`, and a report the user can veto. Done when the user accepts a version.

## Hand-over

Deliver the files the platform reference names. The hand-over opens with decisions and open questions unless the platform reference orders it otherwise; its last line is always `Not checked here: <skipped checks and fallbacks, or none>`.
