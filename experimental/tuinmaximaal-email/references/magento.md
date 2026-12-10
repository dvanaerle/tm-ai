# Magento: transactional email templates

A transactional email is one the webshop sends on a customer event (order, account change, submitted form). Each template has an **E-code** (E311 is the order confirmation) and a **language variant** per store language: nl, be, fr, fr_FR, de, en_GB. It lives in Marketing → Communications → Email Templates and is pasted there on staging. Marketing Deploy's `Email Template` job then copies staging's whole table to production.

## Where it is built

The `tm-mjml` repository is the source of every template: MJML per E-code, strings per language, a build that compiles, checks and splits it into paste files. Where you can open it, build there and follow its `src/transactional/README.md` (layout, body design rules, build checks, paste steps) and `docs/adr/` (which texts a release may change). Its build checks replace the Magento items of the Check below.

Without it, deliver one table-HTML body per language variant using the conventions below, marked "Preview: a developer moves this into tm-mjml". The table's last column says where each variant's text came from.

## Template shape

- **Header and Footer are shared templates**, E001 and E002 per language (`design/email/header_template` / `footer_template`). A body sits between the two directives and holds only its own sections:

  ```
  {{template config_path="design/email/header_template"}}
  …body…
  {{template config_path="design/email/footer_template"}}
  ```

  A Header or Footer change reaches every email of that language, so it ships as a language's E001, E002 and all its bodies together.
- **The Footer is transactional**: customer-service contact and the legal bar (company details, KvK, VAT). It carries no unsubscribe link and no Dynamics placeholder.
- **Styles live in E001's head**; Template Styles stays empty. A class a body uses exists in E001's head, or the body styles inline.
- **Repeated address, order-line and total blocks** keep one position for each part across instances.
- **Text per language is final in the paste file**: one body per language variant, written out, without `{{trans}}`.

## Directives

The variables a template may use are the ones its original uses (Template Variables in admin, or the existing template's source); take them from there.

| Need | Directive |
|---|---|
| Order, customer or store value | `{{var order.increment_id}}`, `{{var customer.name}}`, as the original template uses them |
| Shop link, per store host | `{{store direct_url='klantenservice'}}` |
| Store info with a Magento field (phone, e-mail, address, base URL) | `{{config path="general/store_information/phone"}}` |
| Other per-store text (WhatsApp, KvK, VAT, service texts) | `{{customVar code=…}}`; inside an attribute only one whose value is bare text, never markup |
| Order items, totals, payment, pickup date | `{{layout handle="sales_email_order_items" order_id=$order_id}}` and the other handles the original calls: a `.phtml` renders them, so the body places the handle and the design goes to the developer as a reference snippet |
| Conditional text | `{{if …}}…{{else}}…{{/if}}`, `{{depend …}}…{{/depend}}`, never nested |

`{{for}}` loops can't format prices or show product images: order lines always come from a layout handle.

## Images

Upload to `/media/wysiwyg/tm/<locale>/<bucket>/<file>` (`global` when the image is the same in every store), lowercase kebab-case names, customer-facing images prefixed `tuinmaximaal-`. In the HTML, use the full shop URL of the upload.

## Build

Write `<name>-v1.html`: table HTML at 600px wide with inline styles, the way MJML outputs it. Where the `mjml` compiler runs, write `<name>-v1.mjml` instead, following [mjml.md](mjml.md), and compile it to the HTML.

**Design system:** the roles below name tokens; write each as its value from `../assets/tokens.css` (email clients drop classes and variables).

| Role | Tokens |
|---|---|
| Text, headings, header and footer band | `--green` |
| Headings, body | `--h1-…` to `--h6-…`, `--body-…` (size, line, weight) |
| Primary button | `--lighter-green`, white `--button-…` label, `--radius-1`, padding 12px 24px 8px, a 4px `--light-green` bottom border drawn so Outlook keeps it |
| Price box, heading highlight | `--orange` with white `--price-…` or `--highlight-…` text, square corners |
| Beige band (intro), sand block | `--beige`, `--sand` |
| Hairlines, card outlines | `--light-grey`, 1px |
| Muted text | `--grey` |
| Cards and images | `--radius-2`; spacing in 4px steps |
| Font | Open Sans (transactional), then Arial and Helvetica |

- **The −2° tilt** on the price box and highlights: Outlook and Gmail drop CSS transforms, so each gets a flat fallback that still reads as the brand chip.
- **Logo:** the hosted logo image of E001, on its green box. `../assets/logo.svg` (white) is for the review page only; email clients don't show SVG.
- **Limits:** up to three columns side by side; the HTML stays under about 100 KB, where Gmail clips.
- A new layout keeps every element of the current email. Text comes from the existing template; copy rewrites go through `tuinmaximaal-copy`, and `tm-mjml`'s ADRs say which a release may change.

Done when every brief item is in the email or listed as a placeholder.

## Review page

A transactional email has more combinations than variants (address type, guest or account, language, width). Build one review page that shows the email in an iframe per combination, with a switcher per axis (`?address=…&lang=…&width=375`). It opens by double-click: compile beforehand and inline the images as data URIs. Directives show sample values.

## Check (Magento)

- Every combination fits 600px and a true 375px viewport without horizontal overflow; with a browser, check in it, otherwise name it on the `Not checked here` line.
- Every tilted element still reads with transforms disabled.
- Every directive of the original template is still in the body, spelled the same; every new one is in the table above.
- Each language variant has its own complete text; French strings use a non-breaking space before `: ? ! ;`.
- The body renders between the live E001 and E002 at 600 and 375px.
- In admin, Preview Template shows the template with its directives in place; a test send from staging shows the real order data.

## Delivery (Magento)

Per language variant: the paste content, the Template Subject (with the original's directives), and the template ID it replaces (or "new"). Order data block changes go to the developer as reference snippets.
