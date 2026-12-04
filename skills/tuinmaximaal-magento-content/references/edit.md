# Full editing route

For work beyond the quick route in SKILL.md: new pages, structure/layout, variables, media, schedules, production promotion or unclear ownership. Lean reads, fingerprints and the quick route's checks still apply; this file adds what these cases need.

## 1. Resolve the active source

Tie the visible text to the entity that actually renders it: enabled status, URL key, store assignment and a fingerprint hit. Titles mislead; visible category content may come from a block while a similarly titled CMS page is disabled. When the text sits outside the page body, trace the owner:

- Category → CMS block or Page Builder content.
- CMS page → FAQ widget; question and answer may be separate FAQ records. Note record ID, category, position, status and stores before changing one.
- Header/footer block → its blast radius may be a whole store; list its stores and rendering contexts.
- Widget/calculator labels → often application code: leave a precise developer item.

Done when the output is tied to one source and its blast radius is known. When the blast radius stays unknown, leave an active entity unsaved and report the missing radius as the blocker; a new or disabled entity may be saved disabled.

## 2. Recovery before the write

- **Structural Page Builder change or variable conversion:** save a named **Save as Template** backup and confirm it appears in the template list. Templates hold layout only, so note the entity fields (title, identifier, stores, status, metadata) separately. Without templates, read the full field once and keep it in the conversation as the baseline. Without any recovery path, the change stays a draft.
- **New page:** confirm the URL key is free (storefront 404 and pages grid), then note its identifier and stores; recovery is disabling it.

## 3. Edit and save

Edit through the admin UI, one Page Builder element at a time, with simple markup and deployed classes; a text change keeps the element's existing markup apart from the text. **The element dialog's Save and the entity Save are separate operations:** after closing the dialog, confirm the change shows in the Page Builder stage, then save the entity once. Reload and compare fingerprints; when the editor rewrote HTML, read the changed element's markup once to inspect it. Unexpected results go to [recovery.md](recovery.md).

## 4. Custom variables

Reuse a variable when its meaning and per-store value match the intended content: check its code, HTML/plain values and store overrides under System > Custom Variables. The live value decides; a workbook only points to it. Changing a definition is a separate change with its own blast radius.

```html
{{customVar code=Tel}}
<a href="mailto:{{customVar code=email}}">Envoyez-nous un e-mail</a>
```

Keep code casing and keep channels distinct; a display value may break inside `tel:` or an attribute. Close nested quotes carefully when a directive sits in an attribute. Verify the rendered link target per store, as well as its text.

## 5. Media and PDFs

- **New asset:** confirm placement via [PageBuilder media](pagebuilder-media.md#placement) and identify consumers.
- **Replacement:** fingerprint the original by URL (page script: `fetch` it, report size, type and short SHA-256). Prefer **upload-and-switch**: upload under a new name, repoint the content, and the old file stays as recovery. Overwriting the same path needs a user-held copy and known consumers.
- **Verify:** fetch the file on each storefront host and match its fingerprint to the intended one; view changed images/PDF pages once. Check each market's link destination separately, since identical block HTML can point one market wrong.
- Technical and legal PDFs keep the source owner's requirements; a newer file still needs that owner's substance.

## 6. Verification

Done per the stage table in SKILL.md. For layout or image changes, one scaled screenshot at desktop and one at narrow width per distinct template. Check headings, alt text, link targets and metadata where they changed. FAQ text counts once it is reachable through the visible tabs/accordion. For sitewide blocks, name the sampled URLs and the blast radius they stand for.
