# Full editing route

## 1. Resolve the active source

Tie the visible text to the entity that actually renders it: enabled status, URL key, store assignment and a fingerprint hit. Titles mislead; visible category content may come from a block while a similarly titled CMS page is disabled. When the text sits outside the page body, trace the owner:

- Category → CMS block or Page Builder content.
- CMS page → FAQ widget → FAQ question record ([FAQ](content-operations.md#faq)).
- Theme-wired blocks, by identifier: `header-*` and `footer_*` reach every page of the store (`footer_social` renders twice), `pop-usps` every category listing, `product_buy_box_usp` and `product_service_block` every product page, `succes_betaling_<payment method>` the order success page, `bdc_info_*` and `ssc_info_*` the configurator info texts.
- Widget/calculator labels → often application code: a handoff.

Done when the output is tied to one source and its blast radius is known. When the blast radius stays unknown, leave an active entity unsaved and report the missing radius as the blocker; a new or disabled entity may be saved disabled.

## 2. Recovery before the write

- **Structural Page Builder change or variable conversion:** save a named **Save as Template** backup and confirm it appears in the template list. Templates hold layout only, so note the entity fields (title, identifier, stores, status, metadata) separately. Without templates, read the full field once and keep it in the conversation as the baseline. Without any recovery path, the change stays a draft.
- **New page:** copy the Layout of a sibling page of the same kind (without one: `Page -- Full Width` when rows set their own width, `1 column` for content in the theme container), confirm the URL key is free (storefront 404, pages grid, redirects), note its identifier and stores, and build it disabled. Recovery is disabling it; publishing is enabling it after checks, then checking the real route.

## 3. Edit and save

New sections and layout follow [Compose](pagebuilder.md#compose). A text change stays inside its element's form and keeps the rest of the element as it is. Check headings, alt text, link targets and metadata where they changed.

## 4. Custom variables

Reuse a variable when its meaning and per-store value match the intended content: check its code, HTML/plain values and store overrides under System > Custom Variables. Changing a definition is a separate change with its own blast radius; `Adres`, `Postcode`, `Land`, `Telnrplanning`, `email`, `KvK`, `BTW` and `E003_nl_GCHRL` also fill every order PDF of their store.

```html
{{customVar code=Tel}}
<a href="mailto:{{customVar code=email}}">Envoyez-nous un e-mail</a>
```

Keep code casing and keep channels distinct; a display value may break inside `tel:` or an attribute. Close nested quotes carefully when a directive sits in an attribute. Verify the rendered link target and text per market.

## 5. Media, assets and PDFs

- **New asset:** settle use, locale, consumers, rights owner and licence/expiry; confirm placement via [PageBuilder media](pagebuilder-media.md#placement); check alt text before upload.
- **Replacement:** fingerprint the original by URL (page script: `fetch` it, report size, type and short SHA-256). Prefer **upload-and-switch**: upload under a new name, repoint the content, and the old file stays as recovery. Overwriting the same path needs a user-held copy and known consumers.
- **Verify:** fetch the file on each storefront host and match its fingerprint to the intended one; view changed images/PDF pages once; check link destinations per market.
- **Retire:** needs known consumers and updated links; a shared file outlives the campaign that used it.
- Technical and legal PDFs keep the source owner's requirements; a newer file still needs that owner's substance.
