# Magento without tm-mjml: a body built by hand

Deliver one table-HTML body per language variant, marked "Preview: a developer moves this into tm-mjml", and name, per variant, where its text came from.

## Template shape

- **The frame is two shared templates**, Header E001 and Footer E002 per language (`design/email/header_template` / `footer_template`). A body sits between the two directives and holds only its own sections:

  ```
  {{template config_path="design/email/header_template"}}
  …body…
  {{template config_path="design/email/footer_template"}}
  ```

  A Header or Footer change reaches every email of that language, so it ships as a language's E001, E002 and all its bodies together.
- **Styles live in E001's head**; Template Styles stays empty. A class a body uses exists in E001's head, or the body styles inline.
- **Repeated address, order-line and total blocks** keep one position for each part across instances.
- **Text per language is final in the paste file**: one body per language variant, each string written out in its language in place of the original's `{{trans}}`.

## Directives

The variables a template may use are the ones its original uses (Template Variables in admin, or the existing template's source); take them from there.

| Need | Directive |
|---|---|
| Order, customer or store value | `{{var order.increment_id}}`, `{{var customer.name}}` |
| Shop link, per store host | `{{store direct_url='klantenservice'}}` |
| Store info with a Magento field (phone, e-mail, address, base URL) | `{{config path="general/store_information/phone"}}` |
| Other per-store text (WhatsApp, KvK, VAT, service texts) | `{{customVar code=…}}`; inside an attribute only one whose value is bare text, never markup |
| Order items, totals, payment, pickup date | `{{layout handle="sales_email_order_items" order_id=$order_id}}` and the other handles the original calls: a `.phtml` renders them with formatted prices and product images, which `{{for}}` can't, so the body places the handle |
| Conditional text | `{{if …}}…{{else}}…{{/if}}`, `{{depend …}}…{{/depend}}`, never nested |

## Images

Upload to `/media/wysiwyg/tm/<locale>/<bucket>/<file>` (`global` when the image is the same in every store), lowercase kebab-case names. In the HTML, use the full shop URL of the upload.

## Build

Write `<name>-v1.html`: table HTML at 600px wide with inline styles, the way MJML outputs it.

- **One goal per email:** it opens with the beige intro, which holds the core message and the one primary button, labelled with its action; the details follow on white.
- **The email reads with images off:** headlines and prices are live text, and every image has alt text that carries its message.
- **The −2° tilt** on the price box and highlights: Outlook and Gmail drop CSS transforms, so each gets a flat fallback that still reads as the brand chip.
- **Logo:** the hosted logo image of E001, on its green box. `../assets/logo.svg` (white) is for the review page only; email clients don't show SVG.
- **Font:** Open Sans, then Arial and Helvetica.
- **Limits:** up to three columns side by side; the HTML stays under about 100 KB, where Gmail clips.

Done when every **Content** item of the brief is in each language variant or is a `[PLACEHOLDER: …]`.

### In MJML

<!-- Adapted from framix-team/skill-email-html-mjml (MIT); see ../NOTICE.md. -->

Where the `mjml` compiler runs, write `<name>-v1.mjml` instead and compile it to the HTML:

- Every visible element sits in an `mj-column` inside an `mj-section`, and each `mj-section` sits directly in `mj-body` or an `mj-wrapper`.
- `mj-group` keeps side-by-side items (a logo row, social icons) side by side on a phone; `gutter` on the section spaces columns evenly.
- Load the web font with `mj-font`, so Outlook keeps the font stack instead of falling back to Times New Roman.
- A section background image always has `background-size` and a fallback `background-color`.
- Critical styles go in component attributes (`color`, `font-size`); custom CSS goes in `<mj-style inline="inline">`, which Gmail keeps.
- Compile with `--config.validationLevel=strict`, and deliver the `.mjml` source beside the HTML.

## Review page

A transactional email has more combinations than variants (address type, guest or account, language, width). Build one review page that shows the email in an iframe per combination, with a switcher per axis (`?address=…&lang=…&width=375`). It opens by double-click: compile beforehand and inline the images as data URIs. Directives show sample values.

## Check

- Every combination fits 600px and a true 375px viewport without horizontal overflow; with a browser, check in it, otherwise name it on the `Not checked here` line.
- Every tilted element still reads with transforms disabled.
- Every directive of the original template other than `{{trans}}` is still in the body, spelled the same; every new one is in the table above.
- Each language variant has its own complete text; French strings use a non-breaking space before `: ? ! ;`.
- The body renders between the live E001 and E002 at 600 and 375px.
- In admin, Preview Template shows the template with its directives in place; a test send from staging shows the real order data.
