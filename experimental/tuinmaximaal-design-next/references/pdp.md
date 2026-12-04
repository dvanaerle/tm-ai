# Product page (PDP)

## What the PDP is for

The visitor arrives after filtering a category and checks the fit. The PDP explains and the configurator chooses; the catalogue, the purchase path and the proof that exists are in [PRODUCT.md](../PRODUCT.md).

The PDP also replaces the separate product-information pages, so it carries landing-page depth: montage, montagepartners, manuals, videos, comparison with the other lines. Each of those blocks still passes the content audit below.

## Layout

Run `node scripts/block.mjs pdp-intro pdp-content-order` and choose the buy box from `pages/pdp.html` that matches the purchase path. Without Node, read the same markers in that file.

## Content audit

Before a block goes on the page, answer for it:

1. **Which buyer question does it answer?** Does it fit, what does it cost, can I build it, is it good, which line? A block without one goes.
2. **Is it already in the shell** ([PRODUCT.md → Shell](../PRODUCT.md#shell))? Then it goes.
3. **Does it duplicate another page?** The same text on many PDPs or on a category page is duplicate content; link to it instead.
4. **Does it work for every product line** ([PRODUCT.md → Catalogue](../PRODUCT.md#catalogue))? A block for one line only is a landing-page section.
5. **Who maintains it?** It stays when product data (Akeneo) or one shared CMS block fills it.
6. **Does the configurator already do it?** Then the PDP only explains and links.

Record the answers as a table (block, question, keep / drop / move, where to) in the rationale.
