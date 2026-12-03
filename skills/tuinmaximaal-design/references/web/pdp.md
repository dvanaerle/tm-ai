# Product page (PDP)

Facts about the product page that the design has to fit. Each one cost a prototype round when it was missed.

## What the PDP is for

The visitor arrives from a category page, usually after filtering, and validates this product. The PDP explains and reassures; the configurator chooses. Foundation, walls, lighting, glass type and style are picked in the configurator, so the PDP explains them in a line or a table row and links on, without pickers, configurator-like option grids or an all-in price calculator. A veranda's one action is the configurator, its only buy path (SKILL.md → Brand core).

The PDP also replaces the separate product-information pages, so it carries landing-page depth: montage, montagepartners, manuals, videos, comparison with the other lines. Each of those blocks still passes the content audit below.

## Product data

- **The H1 is the catalogue name**, e.g. "Moderne terrasoverkapping in mat antraciet van 6.06 x 4 meter met glazen dak". It is long and stays as it is: design for it (it wraps, balanced), and leave out an extra product line, model or SKU line.
- **Every size and colour is its own simple product with its own URL** (a sibling SKU). Width, depth and colour pickers are links between siblings, and a pick loads the sibling page. Product data comes from Akeneo, and that structure doesn't change: a design that needs new attributes or a configurable product is not feasible.
- **Proof that exists:** the shop score from Klantenvertellen (already in the header), specs, guarantee, manuals, information and assembly videos, the samplepakket (no colour samples), 10 showrooms. There are no reviews per product.
- **Real images only**, from the product gallery, the configurator or the site. Icons are fine; a drawn SVG illustration only stands in for an existing illustration that has no image.

## Layout

The layout is the sheet `pages/pdp.html` (DESIGN.md → Components → Product page): the beige intro with the gallery and buy box, the section nav, the sticky buy bar and the content order, with the reason for each choice in its comments. Read it before building a product page.

## Content audit

Before a block goes on the page, answer for it:

1. **Which buyer question does it answer?** Does it fit, what does it cost, can I build it, is it good, which line? A block without one goes.
2. **Is it already in the shell?** The header carries the shop score, the footer the showrooms, payment and service. A block that repeats them goes.
3. **Does it duplicate another page?** The same text on many PDPs or on a category page is duplicate content and hurts SEO; link to it instead.
4. **Does it work for every product line?** Glass Line, Poly Line, Heavy Duty, sun shading, glass sliding doors: more colours, more styles, other specs. A block that only works for one product is a landing-page section, not a PDP block.
5. **Who maintains it?** A block filled by hand per product breaks when a product is added. Content comes from product data (Akeneo) or one shared CMS block.
6. **Does the configurator already do it?** Then the PDP only explains and links.

Record the answers as a table (block, question, keep / drop / move, where to) in the rationale.
