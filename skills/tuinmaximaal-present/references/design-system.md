# Design system

Colours are variables from `assets/tokens.css`; the type scale, radii and stone steps are there too.

<!-- brand-style: copied from tuinmaximaal-web-design/DESIGN.md by npm run design:brand; edit it there -->
## Brand & Style

The house style on every medium: screen, slide, email and print. Each colour names its web class, then its `tokens.css` variable.

- **Green** (`tmx-primary-green`, `--green`) is structure: body text, the header, the footer, links and secondary buttons.
- **Lighter green** (`tmx-primary-lighterGreen`, `--lighter-green`) is the one action colour: the primary button, checked controls, selected cards, link hover and the USP checks. **Light green** (`tmx-primary-lightGreen`, `--light-green`) is its shadow: the primary button's bottom border and its hover fill.
- **Orange** (`tmx-primary-orange`, `--orange`) is an accent: the price box, heading and paragraph highlights, badges, and selected filter or step states. Actions and small text stay green.
- **Surfaces** are white, beige (`tmx-secondary-beige`, `--beige`) and sand (`tmx-secondary-sand`, `--sand`), plus green for an emphasis block. On white: beige, then sand for a stronger step. On beige: white. On sand: white or green. On green, text is white; on the warm surfaces, green.
- **Contrast.** The lighter-green primary button and the orange highlight fall below 4.5:1 by brand choice; use them at their own colours.
- **Separation:** whitespace first, then a change of surface, then a 1px hairline only where it does work, such as between rows of data. Depth comes from tone.
- **Type:** one family, ArticulatCF; hierarchy comes from weight and size. A weight names the cut Figma names: 500 Medium, 600 DemiBold, 700 Bold, 900 Heavy.
- **Highlights** put white text on the tilted orange chip: at most one per section, on a short phrase or a standalone label.
- **The −2° tilt** is the signature detail, exactly on heading and paragraph highlights, price boxes and promo labels. A badge that labels data ("Deze overkapping" on a comparison column, a count) stays flat, white on orange. Every tilted chip has square corners and white text, and clears the neighbouring words.
- **Corners:** boxes, cards and images round 8px at most.
- **Logo.** Always white. On a green surface it stands bare; on any other surface or a photo it sits on its green box: the hanging tab in the header on screens, a free-standing square box in print and on slides.
- **Motion:** 100–300ms, ease-out or ease-in-out, on transform, opacity and colour.
<!-- /brand-style -->
