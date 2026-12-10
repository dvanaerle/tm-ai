# Full editing route

## Landing pages, SEO and CRO

A landing page, SEO or CRO task adds these to the steps below:

- **Brief**, before § 1: settle audience, market, product, intent and conversion destination from the request and the live site. Done when the brief names the customer's question, the evidenced answer and the next action (an existing configurator, cart, contact or info flow), with factual gaps listed apart from editorial choices.
- **CRO:** tie each change to an observed friction, and claim gains only from data the user supplies.
- **Check**, after § 4, per assigned store (preview for drafts, live URL for published). Done when persisted fields, head values, headings, images and CTA targets are right in each, and a new page also shows its uniqueness, enabled state and recovery action.

## 1. Resolve the active source

Tie the visible text to the entity that actually renders it: enabled status, URL key, store assignment and a fingerprint hit. Titles mislead; visible category content may come from a block while a similarly titled CMS page is disabled. When the text sits outside the page body, trace the owner:

- Category → CMS block or Page Builder content.
- CMS page → FAQ widget → FAQ question record ([FAQ](content-operations.md#faq)).
- Theme-wired blocks, by identifier: `header-*`, `header_*` and `footer_*` reach every page of the store (`footer_social` renders twice), `pop-usps` every category listing and search result, `product_buy_box_usp`, `product_footer_usp` and `product_service_block` every product page, `shopping_cart_usp` the cart, `succes_betaling_<payment method>` the order success page, `bdc_info_*` and `ssc_info_*` the configurator info texts.
- Widget/calculator labels → often application code: a handoff.

Done when the output is tied to one source and its blast radius is known. When the blast radius stays unknown, leave an active entity unsaved and report the missing radius as the blocker; a new or disabled entity may be saved disabled.

## 2. Recovery before the write

- **Structural Page Builder change or variable conversion:** save a named **Save as Template** backup and confirm it appears in the template list. Templates hold layout only, so note the entity fields (title, identifier, stores, status, metadata) separately. Without templates, read the full field once and keep it in the conversation as the baseline. Without any recovery path, the change stays a draft.
- **New page:** confirm the URL key is free (storefront 404, pages grid, redirects), fill the [page form](#3-page-form), and build it disabled. Recovery is disabling it; publishing is enabling it after checks, then checking the real route.

## 3. Page form

- **Page in Websites:** one page may serve the store views of one language (NL + BE-NL, FR + BE-FR) when it is true for each [market](../SKILL.md); a value that differs per market becomes a [custom variable](#5-custom-variables) with per-store values, and copy that differs becomes one page per store view.
- **Search Engine Optimization:** Meta Title and Meta Description take the title and description `tuinmaximaal-copy` writes (its SEO rules); after the save, read the rendered head with one page script (`title`, meta description, `h1`, canonical, robots). Meta Keywords and Canonical Link stay empty: the theme builds the canonical from the store's base URL plus the URL key. Robots stays `Default`. **Amasty Xml Sitemap UUID for Hreflangs** links a page's language versions: a localised page takes its source page's UUID. Ready for Production leaves the UUID behind, so its production value is a report item.
- **Design:** Layout `Page -- Full Width` for a new page; Row appearance sets each section's width. Custom Layout Update and Custom Design Update keep their values; a change to them is a handoff.

## 4. Edit and save

New sections and layout follow [Compose](pagebuilder.md#compose); a text change follows [quick-route.md](quick-route.md) step 3.

## 5. Custom variables

System > Custom Variables. Create one for a value that repeats across content and changes over time (rating, phone number, shipping cost); write one-off text directly. Reuse an existing variable when its meaning and per-store values match.

- **New variable:** Variable Code in English lowercase snake_case, `<subject>_<attribute>` (`trustedshops_rating`); Variable Name its readable form (`Trusted Shops rating`). Both stay market-neutral: each store view's value is set through the Scope switcher.
- **Values:** Plain Value always; HTML Value only when the value needs markup, since without it Magento renders the escaped Plain Value.
- **Insert** through the editor's **(x)** Insert Variable button. Keep channels distinct: a display value may break inside `tel:` or an attribute.

```html
{{customVar code=Tel}}
<a href="mailto:{{customVar code=email}}">Envoyez-nous un e-mail</a>
```

Changing a definition is a separate change with its own blast radius; `Adres`, `Postcode`, `Land`, `Telnrplanning`, `email`, `KvK`, `BTW` and `E003_nl_GCHRL` also fill every order PDF of their store. Done when the rendered text and link targets are right in every store of the blast radius.

## 6. Media, assets and PDFs

- **New asset:** settle use, locale, consumers, rights owner and licence/expiry; confirm placement via [PageBuilder media](pagebuilder-media.md#placement); check alt text before upload.
- **Replacement:** fingerprint the original by URL (page script: `fetch` it, report size, type and short SHA-256). Prefer **upload-and-switch**: upload under a new name, repoint the content, and the old file stays as recovery; a new name also sidesteps Cloudflare's cache. Overwriting the same path needs a user-held copy and known consumers, and a stale result follows [recovery](recovery.md#saved-but-storefront-stale).
- **Verify:** fetch the file on each storefront host and match its fingerprint to the intended one; view changed images/PDF pages once; check link destinations per market.
- **Retire:** needs known consumers and updated links; a shared file outlives the campaign that used it.
- Technical and legal PDFs keep the source owner's requirements; a newer file still needs that owner's substance.
