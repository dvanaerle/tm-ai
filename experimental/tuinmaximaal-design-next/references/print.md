# Print: A4 documents

Order confirmations, receipts and invoices are rendered to PDF by dompdf (2.x) in Magento.

## Translate the tokens

- **Values, not classes:** colours, sizes and radii as hex, px or mm values from the front matter of [DESIGN.md](../DESIGN.md).
- **Layout:** tables only (dompdf lays out tables, not flexbox or grid), on a 178 mm content width (A4 minus the margins). Production renders at 110 dpi; check at that.
- **Font:** ArticulatCF works here, each heavy cut under its own `@font-face` name. dompdf draws it about 20% taller, so line-height drops to 1.2–1.25. dompdf loses a space before a bold run: put it inside the bold run.
- **Page numbers** ("Pagina x van y") come from dompdf's `page_script`.
- **Surfaces:** white only, since a printer leaves a white border around any coloured page; the beige intro and tinted bands become white. The logo sits on its rounded green box, as everywhere.

## Content

- Data and patterns come from the existing templates and the order data. The lowest-price-guarantee label stays: it is the main USP.
- Company details top right, the logo top left at a size that holds on paper.
- Tables match the email's table style, so the confirmation mail and its PDF read as one family.

## Prototype

Render the real PDF with dompdf and review it in a viewer page that shows the actual pages (pdf.js), switched with `?variant=` and the arrow keys.

Without PHP and dompdf, deliver the A4 pages as HTML within the limits above, one page box per page, as the template draft for the developer. Open the hand-over with "Browser preview: a developer renders the real PDF with dompdf", and list the page checks below on the `Not checked here` line.

Done when every variant's pages open in the viewer, or as HTML page boxes.

## Check

- Every page of every variant stays inside the content width and the page, keeps each row on one page, and numbers its pages right.
- The longest order (many lines, long product names in DE and FR) still lays out cleanly.
- Totals align on one right edge; the price box is sized for the document, not the web buy box.

Done when every item holds on every page, or the miss is in the hand-over. Feedback starts a round in [iterate.md](iterate.md).
