# Content operations

## Category content

Confirm category ID, store-view scope and inherited vs overridden values, then edit the content fields or the owning block. Done per store when the content renders above or below the unchanged listing.

Description and "Add CMS Block" render above the listing, "Add Bottom CMS Block" below it. Both blocks render only when Display Settings > Display Mode is "Static block only" or "Static block and products"; with "Products only" they stay hidden whatever they hold. "Add Heb je hier aan gedacht? Block" renders on the product pages of the category's products. The block dropdowns list CMS blocks by title, so give each block a title that names its store. Amasty meta templates may override the category's meta fields: read the rendered head.

## FAQ

FAQ records live under Tuinmaximaal > FAQ. The FAQ [widget](pagebuilder.md#widgets) lists the active questions of its chosen FAQ categories whose Store View includes the current store: a question's own Status and Store View show or hide it, whatever its category's. Questions linked to products (Products tab) also show on those product pages.

1. **Category.** Manage Categories: reuse a category whose questions belong together, or add one (Title, Store View, Status). Note its ID. Done when the category exists with its ID.
2. **Questions.** Manage Questions > Add: Question Title, Category, Store View, Answer, Status Enabled. Write the answer as inline text, links and `<strong>`; it renders inside a `<p>`. A question in several languages is one record per store, or one on All Store Views. Done when each question is saved with its category and stores.
3. **Order.** Manage Categories > the category > Questions tab: set the position column; the question's own Position field does not order the widget. Done when the positions follow the intended order.
4. **Place.** In the page or block, insert the widget in a Text element with the category IDs; one FAQ widget per page, since each emits its own FAQPage structured data. Done when the element is saved and the page saves.
5. **Check.** Run the [storefront check](verify.md#storefront-check) on each store in the blast radius, with every question opened. Done when every planned question shows in order, in the right stores only.

## Blog posts

Blog posts are written in the Magefan Blog menu > Posts > Add New Post:

- **Content** is a Page Builder field: build it with [build.md](build.md) steps 2–5; a new post's baseline is an empty `types`.
- **Short Content** feeds the post card's excerpt as plain text (without it, the start of Content does). Fill **Meta Description** with the same summary.
- **Featured List Image** is the card image, shown at 16:9 (640×360); without it the **Post Image** is used. Alt text: Featured List Image Alt, else Featured Image Alt, else the title.
- **Categories:** the first category shows as the card's chip and filters the blog overview.
- **Store View** and **Publish Date** decide where and from when the post appears: the blog overview and a post's related posts list only enabled posts of the current store view whose publish date has passed. Set **Author** and **URL Key** too.

Done per store: the post shows on `/blog` with its card image, chip and excerpt, and the post page renders its title, content and meta description.

## Custom variables

System > Custom Variables. Create one for a value that repeats across content and changes over time (rating, phone number, shipping cost); write one-off text directly. Reuse an existing variable when its meaning and per-store values match. Converting existing content to a variable takes [build.md](build.md) step 2's backup first.

- **New variable:** Variable Code in English lowercase snake_case, `<subject>_<attribute>` (`trustedshops_rating`); Variable Name its readable form (`Trusted Shops rating`). Both stay market-neutral: each store view's value is set through the Scope switcher.
- **Values:** Plain Value always; HTML Value only when the value needs markup, since without it Magento renders the escaped Plain Value.
- **Insert** through the editor's **(x)** Insert Variable button. Keep channels distinct: a display value may break inside `tel:` or an attribute.

```html
{{customVar code=Tel}}
<a href="mailto:{{customVar code=email}}">Envoyez-nous un e-mail</a>
```

Changing a definition is a separate change with its own blast radius; `Adres`, `Postcode`, `Land`, `Telnrplanning`, `email`, `KvK`, `BTW` and `E003_nl_GCHRL` also fill every order PDF of their store. Done when the rendered text and link targets are right in every store of the blast radius.

## Localisation

Fix the source version and target stores, then localise with the copy skill's per-language glossaries. Resolve a glossary conflict with Marketing before publishing the term.

For batches, list each source/field/store with its proposed text, then write. Done per target: persisted text, working variables, content true for its market, visible layout. A missing language version goes on the backlog as missing.

## Search wording

Base wording on query data the user supplies, with its date; otherwise label choices as hypotheses. For synonyms: check store/language scope and expected results; keep distinct products distinct. Done when, in each affected store, every changed term's queries return the expected products and none returns a product the term does not mean. Search ranking and placements are a handoff.

## Webforms

MageMe WebForms (the admin header's WebForms menu) holds forms, fieldsets, fields, logic and messages. Place a form on a page through the [WebForms form widget](pagebuilder.md#widgets) in a Text element. A change to who receives a form's notification emails is a business decision: report the proposed recipients as a handoff.

Done per store: the form renders with its fields, labels, logic and messages, and every required field and validation message is checked.

## Email templates

The `tm-mjml` repository builds the email templates, since hand-written HTML rarely survives older mail clients.

- **New template, layout or structure change:** a handoff to `tm-mjml`, with the brief: purpose, store, subject, copy, variables.
- **Text change in an existing template:** Marketing > Communications > Email Templates. Find the active template, its store, locale and variables, and edit its content fields. Report one line: "copy into tm-mjml, or its next build overwrites this".

Done when the saved source and the admin preview with sample data show the right subject, links and variables, also at narrow width. An unavailable preview is a reported limitation, and the template stays unverified.
