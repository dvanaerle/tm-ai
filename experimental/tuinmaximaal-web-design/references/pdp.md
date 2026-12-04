# Product page (PDP)

## What the PDP is for

The visitor arrives after filtering a category and checks the fit. The PDP explains and the configurator chooses; the catalogue, the purchase path and the proof that exists are in [PRODUCT.md](../PRODUCT.md).

The PDP also replaces the separate product-information pages, so it carries landing-page depth: montage, montagepartners, manuals, videos, comparison with the other lines. Each of those blocks still passes the [block audit](block-audit.md).

## Layout

Run `node scripts/block.mjs pdp-intro pdp-content-order` and choose the buy box from `pages/pdp.html` that matches the purchase path. Without Node, read the same markers in that file.
