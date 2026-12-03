# Print: A4 documents

Order confirmations, receipts and invoices are rendered to PDF by dompdf (2.x) in Magento. dompdf is a limited CSS engine, so the design system arrives as values and tables.

## Translate the tokens

- **Values, not classes:** colours, sizes and radii from DESIGN.md as hex, px or mm values.
- **Layout:** tables only (dompdf has no flexbox or grid), on a 178 mm content width (A4 minus the margins). Production renders at 110 dpi; check at that.
- **Font:** ArticulatCF works here, each heavy cut under its own `@font-face` name. dompdf draws it about 20% taller, so line-height drops to 1.2–1.25. A space before a bold run gets lost: put it inside the bold run.
- **Page numbers** ("Pagina x van y") come from dompdf's `page_script`.
- **Surfaces:** white only. A printer leaves a white border around any coloured page, so the beige intro and tinted bands stay out. The logo sits on its rounded green box, as everywhere.

## Content

- Minimal and spacious: use the width, keep it calm. A document is read, not browsed.
- Data and patterns come only from the existing templates and the order data; nothing is invented (SKILL.md → Sourced content). The lowest-price-guarantee label stays: it is the main USP.
- Company details top right, the logo top left at a size that holds on paper.
- Tables match the email's table style, so the confirmation mail and its PDF read as one family.

## Prototype

Render the real PDF with dompdf and review it in a viewer page that shows the actual pages (pdf.js), switched with `?variant=` and the arrow keys. A browser render of the HTML is not the PDF: what dompdf draws is the design.

Without PHP and dompdf, deliver the A4 pages as HTML written within the limits above (tables, values, white pages), one page box per page, as the template draft for the developer. Open the hand-over with "Browser preview: a developer renders the real PDF with dompdf", and list the page checks below as not checked.

## Check

- Every page of every variant: no overflow past the content width or the page, no row split across a page break, page numbers right.
- The longest order (many lines, long product names in DE and FR) still lays out cleanly.
- Totals align on one right edge; the price box is sized for the document, not the web buy box.
