# Product page (PDP)

## What the PDP is for

The visitor arrives after filtering a category and checks the fit. Explain foundation, walls, lighting and glass in a line or a table row. Leave selection and the configured price to the configurator.

The PDP also replaces the separate product-information pages, so it carries landing-page depth: montage, montagepartners, manuals, videos, comparison with the other lines. Each of those blocks still passes the content audit below.

## Product data

- **H1** · Use the catalogue name verbatim and let it wrap. It already identifies the product.
- **Every size and colour is its own simple product with its own URL** (a sibling SKU). Width, depth and colour pickers are links between siblings, and a pick loads the sibling page. Product data comes from Akeneo, and that structure doesn't change: a design that needs new attributes or a configurable product is not feasible.
- **Proof that exists:** the shop score from Klantenvertellen (already in the header), specs, guarantee, manuals, information and assembly videos, the samplepakket (no colour samples), 10 showrooms. There are no reviews per product.

## Layout

Run `node scripts/block.mjs pdp-intro pdp-content-order` and choose the matching buy box from `pages/pdp.html` using the purchase path in [SKILL.md](../../SKILL.md).

## Content audit

Before a block goes on the page, answer for it:

1. **Which buyer question does it answer?** Does it fit, what does it cost, can I build it, is it good, which line? A block without one goes.
2. **Is it already in the shell?** The header carries the shop score, the footer the showrooms, payment and service. A block that repeats them goes.
3. **Does it duplicate another page?** The same text on many PDPs or on a category page is duplicate content and hurts SEO; link to it instead.
4. **Does it work for every product line?** Glass Line, Poly Line, Heavy Duty, sun shading, glass sliding doors: more colours, more styles, other specs. A block that only works for one product is a landing-page section, not a PDP block.
5. **Who maintains it?** A block filled by hand per product breaks when a product is added. Content comes from product data (Akeneo) or one shared CMS block.
6. **Does the configurator already do it?** Then the PDP only explains and links.

Record the answers as a table (block, question, keep / drop / move, where to) in the rationale.
