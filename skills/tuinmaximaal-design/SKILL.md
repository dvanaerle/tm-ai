---
name: tuinmaximaal-design
description: Design Tuinmaximaal or Gumax web prototypes, emails, print, decks and bento sheets. Use for design reviews, feedback rounds and new design-system components.
---

# Tuinmaximaal design

## Brand core

Source prices, specs, proof and photos from the request, user or live shop. Keep the event and product in the brief. If the shop lacks matching facts, mark those gaps visibly as `[PLACEHOLDER: …]`. Give the page one focal point and each block one buyer question to answer.

**Purchase path.** Verandas and structures open the configurator. Add the secondary “Standaard in winkelwagen” only when the store enables it. Other products go to the cart. “Offerte” is a checkout payment method.

## Output

- **Web prototype** · [Build](references/web/build.md). For a product page, use [PDP](references/web/pdp.md) and its sheet.
- **Email** · [Email](references/email.md).
- **Print** · [Print](references/print.md).
- **Deck** · [Deck](references/deck.md).
- **Bento** · [Bento](references/bento/bento.md).
- For email, print, deck and bento, read the brand sections with `node scripts/design.mjs Overview Colors Typography Shapes`.

## Job

- **New** · Resolve open design decisions with the user after checking the request and shop.
- **Feedback** · Use the previous source and follow [iterate](references/iterate.md). If only the artifact survives, rebuild the source and say so.
- **Add a component** · Follow [iterate → Proposals for the skill](references/iterate.md#proposals-for-the-skill). For Figma provenance and theme differences, see [component sheets](references/web/components.md).
- **Review** · Follow [audit](references/web/audit.md) and the output reference. Review first when the user asks for both findings and fixes.

## Delivery

Use the closest live page as baseline. If unavailable, fetch its markup or use a supplied screenshot. Embed product photos at up to 1600 px on the long side and about 300 KB each. Preserve the crop with a labelled placeholder when the photo is unavailable.

Deliver the self-contained HTML as an artifact or file. Where the output is native to the environment, include the HTML as source. Put files, decisions, open questions and feedback invitations before the final line. Close with `Not checked here: <skipped checks and fallbacks, or none>`.
