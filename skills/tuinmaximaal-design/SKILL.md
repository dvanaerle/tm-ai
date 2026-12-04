---
name: tuinmaximaal-design
description: Design Tuinmaximaal or Gumax web prototypes, emails, print, decks and bento sheets. Use for design reviews, feedback rounds and design-system components.
---

<!-- Frozen: DESIGN.md, sheets and components change in experimental/tuinmaximaal-web-design until it replaces this skill. -->

# Tuinmaximaal design

## Brand core

Source prices, specs, proof and photos from the request, user or live shop, keeping the requested event and product. Mark facts the shop lacks visibly as `[PLACEHOLDER: …]`. Give the page one focal point and each block one buyer question to answer.

**Purchase path.** Verandas and structures open the configurator. Add the secondary “Standaard in winkelwagen” only when the store enables it. Other products go to the cart. “Offerte” is a checkout payment method.

## Output

- **Web prototype** · [web/build](references/web/build.md); a product page adds [web/pdp](references/web/pdp.md).
- **[Email](references/email.md), [print](references/print.md), [deck](references/deck.md) or [bento](references/bento/bento.md)** · first read the brand sections with `node scripts/design.mjs Overview Colors Typography Shapes`.

## Job

- **New** · Check the request and the shop, settle the open design decisions with the user, then follow the output reference.
- **Feedback** on an earlier version · follow [iterate](references/iterate.md) with the output reference.
- **Review** · A web page, screenshot or snippet: follow [web/audit](references/web/audit.md). Another output: run its reference's rules and Check on it and report as in [web/audit → Report](references/web/audit.md#6-report).
- **Add or update a component** · From a prototype or a Figma change: follow [web/components](references/web/components.md).

## Delivery

Write files to the feature's ignored scratch folder (`.scratch/<feature>/` where the repo has one), the workspace's `tmp/prototypes/` or the environment's output folder. In a Git checkout, verify `git check-ignore -q <path>`; if the path is tracked or unignored, use `tuinmaximaal-prototypes/` in the system temp folder.

Deliver once every item of the output reference's **Check** holds or is named on the final line. Deliver the self-contained HTML as an artifact or file. Where the output is native to the environment, include the HTML as source. Put files, decisions, open questions and feedback invitations before the final line. Close with `Not checked here: <skipped checks and fallbacks, or none>`.
