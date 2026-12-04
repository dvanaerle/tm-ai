# Email: transactional and marketing mail

Emails are built in MJML (the `tm-mjml` repo, or the `.phtml` templates in Magento where they live today).

## Translate the tokens

- **Values, not classes:** inline every colour, size and radius as a hex or px value from the front matter of [DESIGN.md](../DESIGN.md).
- **Font:** Open Sans, then Arial and Helvetica. Use 800 for headings.
- **Width:** 600px.
- **The −2° tilt:** Outlook and Gmail drop CSS transforms, so the price box and highlights get a flat fallback that still reads as the brand chip.
- **Primary button:** the 4px #6D8005 bottom border is drawn so Outlook keeps it.
- **Limits:** up to three columns side by side in one MJML section; the HTML stays under about 100 KB, where Gmail clips.

## MJML structure

<!-- Adapted from framix-team/skill-email-html-mjml (MIT); see ../NOTICE.md. -->

- Every visible element sits in an `mj-column` inside an `mj-section`; sections are siblings at the top level.
- `mj-group` keeps side-by-side items (a logo row, social icons) side by side on a phone; `gutter` on the section spaces columns evenly.
- Load the web font with `mj-font`, so Outlook keeps it instead of falling back to Times New Roman.
- A section background image always has `background-size` and a fallback `background-color`.
- Critical styles go in component attributes (`color`, `font-size`); custom CSS goes in `<mj-style inline="inline">`, which Gmail keeps.
- Compile with `--config.validationLevel=strict`, and deliver the `.mjml` source beside the HTML.

## Content

- Header, footer, company details and address blocks follow the live site's footer and existing templates. A new layout keeps every element of the current email.
- Repeated address, order-line and total blocks keep one position for each part across instances.
- Text comes from the existing template or the user. Copy rewrites go through `tuinmaximaal-copy`; without it, the old text stays.

## Prototype

An email has more combinations than variants (address types, footer, company block, copy, width). Build one review page that compiles the real MJML and shows the email in an iframe per combination, with a switcher per axis (`?address=…&footer=…&width=375`) instead of the 3–5 variant cap. It opens by double-click: compile beforehand and inline the images as data URIs.

Without the MJML compiler, write each email as the table HTML MJML would output, with inline styles. Every email review is a browser preview, so the hand-over says "Preview: a developer builds it in MJML and checks it in Outlook and Gmail".

Done when every axis combination opens in the review page.

## Check

- Every axis combination renders at 600px and in a true 375px viewport without overflow.
- Contrast meets AA apart from DESIGN.md's documented exceptions; a heading that fails at its size goes up a step and keeps its colour.
- Every tilted element still reads with transforms disabled.
- Company details are mandatory. Record any other proposed omission from the live email as a Voorstel in the rationale.

Done when every item holds for every combination, or the miss is in the hand-over. Feedback starts a round in [iterate.md](iterate.md).
