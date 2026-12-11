# Magento: transactional email templates

Each template has an **E-code** (E311 is the order confirmation) and a **language variant** per store language: nl, be, fr, fr_FR, de, en_GB. It lives in Marketing → Communications → Email Templates and is pasted there on staging. Marketing Deploy's `Email Template` job then copies staging's whole table to production.

**Text** comes from the existing template; `tm-mjml`'s `docs/adr/` say which texts a release may change. A design you write follows [design-system.md](design-system.md): Brand & Style, the tokens per role and the contrast rule.

## In tm-mjml

The `tm-mjml` repository is the source of every template: MJML per E-code, strings per language, a build that compiles, checks and splits it into paste files. Where you can open it, build there: its `src/transactional/README.md` (layout, body design rules, build checks, `overview.html`, the steps for changing or adding a template) is the build, review and check.

Done when the build runs clean, `overview.html` shows the change in every language variant at 600 and 375px with the rest unchanged, and the README's test send is done or named on the `Not checked here` line.

## Without tm-mjml

Where you can't open it, build each body by hand following [magento-without-tm-mjml.md](magento-without-tm-mjml.md): the template shape, directives, images, build, review page and check.

## Hand-over (Magento)

Per language variant: the paste content, the Template Subject (with the original's directives), and the template ID it replaces (or "new"). Order data block changes go to the developer as reference snippets.
