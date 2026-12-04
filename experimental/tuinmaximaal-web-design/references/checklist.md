# Checklist: what every design is held against

<!-- The craft floor and the refine checklist are adapted from Impeccable v4.4.0 by Paul Bakaus (Apache-2.0). Modified for Tuinmaximaal; see ../NOTICE.md for what changed. -->

The one list behind [review.md](review.md) (your own build, before delivery) and [audit.md](audit.md) (an existing page). Done when every item has been checked on every screenshot or file in scope, and each miss is fixed or reported.

## Design system

- **Every section of [DESIGN.md](../DESIGN.md)** and every visual principle's flag. The misses feedback catches most: a radius above `rounded-2`, body text other than `text-3.75`, a colour that isn't a token, orange on a button or small text, no single focal point (on a product surface, the photo and price box lead).
- **Contrast** follows DESIGN.md → Contrast: its known pairs are a theme note; every other failure is a miss.
- **Every component against its sheet:** a pattern that has a sheet uses that sheet's block, with its `COMPONENT` marker and classes.
- **The purchase path** ([PRODUCT.md → Purchase path](../PRODUCT.md#purchase-path)): the primary action follows it and lands where it says.

## Craft floor

- **States:** every control has hover, focus and disabled states, and an error state where input can fail; lists and results have an empty state; focus is visible from the keyboard.
- **Copy:** controls name their action ("Configureer je veranda", not "Klik hier"); errors name the problem and how to recover.
- **Structure:** the page follows the content and the decision the visitor makes. Flag: a generic grid of equal cards where the content asks for a comparison, a sequence or one focal point; same-size icon-heading-text cards; the big-number-plus-stats hero; section numbers without meaning; a modal for a task that fits on the page.
- **Icons:** one drawn icon set, in one stroke and weight.
- **Images:** cropped where the subject is.
- **Placeholders:** real content, or visibly marked placeholders. Flag: soft-shadowed rectangles, sparklines or fake charts standing in for content.

## Refine

- **Polish:** same-role text styled the same, consistent icon sizes, image ratios fixed so nothing shifts, consistent terminology and capitalisation.
- **Harden:** text fits at the lengths DESIGN.md → Design principles → Multi-country sets: buttons grow with their label, flex and grid children can shrink (`min-w-0`), long product names clamp or wrap within the layout. Prices, dates and numbers use the market's format (`tuinmaximaal-copy` → Market, when installed).
- **Adapt to mobile:** the layout holds at every breakpoint; every interaction works by touch; multi-column layouts stack in a sensible order.
