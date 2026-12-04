---
name: tuinmaximaal-design
description: Design Tuinmaximaal or Gumax web prototypes, emails, print, decks and bento sheets. Use for design reviews, feedback rounds and new design-system components.
---

<!-- Frozen: DESIGN.md, sheets and components change in experimental/tuinmaximaal-design-next until it replaces this skill. -->

# Tuinmaximaal design

## Brand core

Source prices, specs, proof and photos from the request, user or live shop, keeping the requested event and product. Mark facts the shop lacks visibly as `[PLACEHOLDER: …]`. Give the page one focal point and each block one buyer question to answer.

**Purchase path.** Verandas and structures open the configurator. Add the secondary “Standaard in winkelwagen” only when the store enables it. Other products go to the cart. “Offerte” is a checkout payment method.

## Output

- **Web prototype** · [build](references/web/build.md); a product page adds [PDP](references/web/pdp.md).
- **[Email](references/email.md), [print](references/print.md), [deck](references/deck.md) or [bento](references/bento/bento.md)** · first read the brand sections with `node scripts/design.mjs Overview Colors Typography Shapes`.

## Job

- **New** · Check the request and the shop, then settle the open design decisions with the user.
- **Feedback** · Use the previous source and follow [iterate](references/iterate.md). If only the artifact survives, rebuild the source and say so.
- **Add a component** · Follow [iterate → Proposals for the skill](references/iterate.md#proposals-for-the-skill). When Figma changes a component, follow [components](references/web/components.md).
- **Review** · Follow [audit](references/web/audit.md) and the output reference.

## Delivery

Use the closest live page as baseline; if it is unreachable, fetch its markup or use a supplied screenshot. Embed product photos at up to 1600 px on the long side and about 300 KB each. Preserve the crop with a labelled placeholder when the photo is unavailable.

Deliver the self-contained HTML as an artifact or file. Where the output is native to the environment, include the HTML as source. Put files, decisions, open questions and feedback invitations before the final line. Close with `Not checked here: <skipped checks and fallbacks, or none>`.
