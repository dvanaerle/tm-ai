# Print: the PDF sent with an email

Order confirmations, invoices, receipts and offertes are A4 documents that Magento renders to PDF with dompdf (2.x). The brief and rounds run as for an email; this reference replaces the build, the review page and the check.

## Build

- **Values, not classes:** colours, sizes and radii as hex, px or mm from [tokens.md](tokens.md).
- **Layout:** tables only (dompdf has no flexbox or grid), on a 178 mm content width (A4 minus the margins). Production renders at 110 dpi; check at that.
- **Font:** ArticulatCF works here, each heavy cut under its own `@font-face` name. dompdf draws it about 20% taller, so line-height drops to 1.2–1.25. A space before a bold run gets lost: put it inside the bold run.
- **Page numbers** ("Pagina x van y") come from dompdf's `page_script`.
- **Surfaces:** white only. A printer leaves a white border around any coloured page, so the beige intro and tinted bands belong to the email. The logo sits white on its square green box (DESIGN.md › Logo).
- **Content:** data and patterns come from the existing templates and the order data. The lowest-price-guarantee label stays: it is the main USP. Company details top right, the logo top left at a size that holds on paper.
- **One family:** tables match the email's table style, so the email and its PDF read as one.

## Review

Render the real PDF with dompdf and review it in a viewer page that shows the actual pages (pdf.js), switched with `?variant=` and the arrow keys.

Without PHP and dompdf, deliver the A4 pages as HTML within the limits above, one page box per page, as the template draft for the developer. Open the hand-over with "Browser preview: a developer renders the real PDF with dompdf", and list the checks below as not checked.

## Check

- Every page of every variant: content stays inside the content width and the page, every row stays whole across a page break, page numbers are right.
- The longest order (many lines, long product names in DE and FR) still lays out cleanly.
- Totals align on one right edge; the price box is sized for the document, not the web buy box.

Done when every check holds for every variant and order, or the miss is in the hand-over.
