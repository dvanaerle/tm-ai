---
name: tuinmaximaal-design
description: Design Tuinmaximaal or Gumax web prototypes, emails, print, decks and bento sheets. Use for design reviews, feedback rounds and new design-system components.
---

# Tuinmaximaal design

## Brand core

Source prices, specs, proof and photos from the request, user or live shop, keeping the requested event and product. Mark facts the shop lacks visibly as `[PLACEHOLDER: …]`. Give the page one focal point and each block one buyer question to answer.

**Purchase path.** Verandas and structures open the configurator. Add the secondary “Standaard in winkelwagen” only when the store enables it. Other products go to the cart. “Offerte” is a checkout payment method.

## Output

- **Web prototype** · [build](references/web/build.md); a product page adds [PDP](references/web/pdp.md).
- **[Email](references/email.md), [print](references/print.md), [deck](references/deck.md) or [bento](references/bento/bento.md)** · first read the brand sections with `node scripts/design.mjs Overview Colors Typography Shapes`.

## Job

- **New** · Check the request and the shop, then settle the open design decisions with the user.
- **Feedback** · Follow [iterate](references/iterate.md).
- **Add or update a component** · From a prototype or a Figma change: follow [components](references/web/components.md).
- **Review** · Follow [audit](references/web/audit.md) and the output reference.

## Delivery

Deliver the self-contained HTML as an artifact or file. Where the output is native to the environment, include the HTML as source. Put files, decisions, open questions and feedback invitations before the final line. Close with `Not checked here: <skipped checks and fallbacks, or none>`.
