# Email: transactional and marketing mail

Emails are built in MJML (the `tm-mjml` repo, or the `.phtml` templates in Magento where they live today). Mail clients know no Tailwind and no theme classes, so the design system arrives as values.

## Translate the tokens

- **Values, not classes:** every colour, size and radius from DESIGN.md goes in as an inline hex or px value (`rounded-1` → 4px, `text-3.75` → 15px).
- **Font:** Open Sans, then Arial and Helvetica. ArticulatCF comes from Adobe Fonts and doesn't load in mail. Open Sans has no 900, so headings use 800.
- **Widths:** 600px, checked at a true 375px viewport as well.
- **The −2° tilt:** Outlook and Gmail drop CSS transforms, so the price box and highlights get a flat fallback that still reads as the brand chip.
- **Primary button:** the 4px #6D8005 bottom border is drawn so Outlook keeps it. White on #809700 is DESIGN.md's documented exception.
- **Limits:** at most three columns side by side in one MJML section (four 50% columns break Outlook); keep the HTML under about 100 KB, where Gmail clips.

## Content

- Header, footer, company details and address blocks follow the live site's footer and the existing templates; a new layout keeps every element the current email has (web/build.md → Shape → Live baseline). The company details are never dropped.
- Repeated blocks (address, order line, totals) keep one position for each part on every instance, as on the website (web/build.md → Placement).
- Text comes from the existing template or the user. Copy rewrites go through `tuinmaximaal-copy`; without it, the old text stays.

## Prototype

An email has more combinations than variants (address types, footer, company block, copy, width). Build one review page that compiles the real MJML and shows the email in an iframe per combination, with a switcher per axis (`?address=…&footer=…&width=375`) instead of the 3–5 variant cap. It opens by double-click: compile beforehand and inline the images as data URIs.

Without the MJML compiler, write each email as the table HTML MJML would output, with inline styles. Every email review is a browser preview, so the hand-over says "Preview: a developer builds it in MJML and checks it in Outlook and Gmail".

## Check

- Every axis combination renders at 600 and 375 without overflow.
- Contrast meets AA apart from DESIGN.md's documented exceptions; headings that fail at their size go up a step rather than change colour.
- The flat fallback of every tilted element still reads correctly.
- Every element of the live email is present, or its absence is a Voorstel in the rationale.
