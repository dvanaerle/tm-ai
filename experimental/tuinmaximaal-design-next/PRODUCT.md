# What the shop can show

The shop and data constraints a design has to fit. DESIGN.md decides how things look; this file decides what exists. Company and brand facts (showroom count, USPs, guarantees, service hours) live in the `tuinmaximaal-copy` skill's `references/brand.md`; without that skill, ask for them during the grill.

## Markets

Tuinmaximaal sells in the Netherlands, Belgium, Germany, France and the UK; Gumax is the own brand. Every layout carries German and French strings, 30–40% longer than Dutch.

## Purchase path

- **Verandas and structures** open the configurator. The secondary “Standaard in winkelwagen” appears only where the store enables it.
- **Every other product** goes to the cart.
- **Offerte** is a payment method in the checkout, never a call to action on a page.

## Catalogue

- Product data comes from **Akeneo**. Every size and colour is its own simple product with its own URL (a sibling SKU); width, depth and colour pickers are links between siblings. A design that needs new attributes or a configurable product is not feasible.
- The H1 is the catalogue name, verbatim.
- Product lines differ in colours, styles and specs: Glass Line, Poly Line, Heavy Duty, sun shading, glass sliding doors. A block that works for one line only belongs on a landing page.
- Content is maintained in Akeneo or one shared CMS block; a block filled by hand per product breaks when a product is added.

## Configurator

The product page explains, the configurator chooses. Foundation, walls, lighting and glass get a line or a table row on the product page; selection and the configured price stay in the configurator.

## Proof that exists

The shop score from Klantenvertellen, specs, guarantee, manuals, information and assembly videos, the samplepakket (no colour samples) and the showrooms. There are no reviews per product: review cards show shop reviews.

## Shell

The header carries the shop score; the footer carries the showrooms, payment and service. A block that repeats them is redundant.
