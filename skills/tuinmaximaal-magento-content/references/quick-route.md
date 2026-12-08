# Quick route

Five steps per entity; with several entities, each runs all five.

1. **Locate.** Grid-search the topic word and fingerprint each candidate by ID for the exact phrase with the [admin script](#admin-fingerprint). Done when the visible text is tied to one active entity with its ID, status and blast radius; otherwise use [edit.md](edit.md) §1.
2. **Baseline.** Fingerprint `old` and `new`. Done when `old` hits equal the intended count and `ci` shows no unintended case variant; widen `old` with surrounding text until it is unique. Note the `new` baseline and `types`.
3. **Edit.** Open only the Page Builder element (or field) holding the text and change it in that element's form; a Text element also has a Mobile Text editor ([Forms](pagebuilder.md#forms)). Save the element dialog, confirm the Page Builder stage shows the new text, then save the entity once. Done when Magento confirms the entity save.
4. **Persisted check.** Reload and fingerprint `old` and `new`. Done when `old` hits are 0, `new` hits equal baseline plus count, the length changed by count × (`new` − `old` length), and `types` equals the baseline. Any other result goes to [recovery.md](recovery.md) before another write.
5. **Output check.** Run the [storefront check](#storefront-check) on each URL in the blast radius (the preview, for a draft). Done when `new.shown` covers the count and `old.inDom` is 0 everywhere. A remaining `old` hit traced to another source is a separate item in the report.

## Admin fingerprint

Admin form fields live in Magento's `uiRegistry`. Field indexes: `content` (blocks, pages), `description` (categories; the All Store Views default unless the store switcher selects a store-specific value), `storeviews` (block stores), `is_active`, `identifier`, `title`. Match strings against the stored HTML, entities included (`&nbsp;`).

```js
// Admin: fingerprint of one field + hits per string (ci > hits means a case variant exists)
const reg = await new Promise(r => require(["uiRegistry"], r));
const val = i => reg.get(c => c.index === i && typeof c.value === "function")?.value();
const v = val("content"); // "description" on categories
const ss = ["OLD TEXT", "NEW TEXT"];
const h = [...new Uint8Array(await crypto.subtle.digest("SHA-256", new TextEncoder().encode(v)))]
  .map(b => b.toString(16).padStart(2, "0")).join("").slice(0, 16);
const hits = s => ({ hits: v.split(s).length - 1, ci: v.toLowerCase().split(s.toLowerCase()).length - 1,
  ctx: (i => i < 0 ? null : v.slice(Math.max(0, i - 80), i + s.length + 80))(v.indexOf(s)) });
const types = {}; // Page Builder elements per type; parsed, because HTML Code stores its markup as text
new DOMParser().parseFromString(v, "text/html").querySelectorAll("[data-content-type]")
  .forEach(e => types[e.dataset.contentType] = (types[e.dataset.contentType] ?? 0) + 1);
({ id: val("block_id") ?? val("page_id") ?? val("entity_id"), active: val("is_active"), stores: val("storeviews"),
   len: v.length, sha: h, types, strings: Object.fromEntries(ss.map(s => [s, hits(s)])) })
```

## Storefront check

Decline the Cookiebot banner (Deny) on first load.

```js
// Storefront: visible vs present-but-hidden (closed accordion/tab), as counts
const n = x => x.replace(/\s+/g, " "), shown = n(document.body.innerText), dom = n(document.body.textContent);
const q = s => ({ shown: shown.split(s).length - 1, inDom: dom.split(s).length - 1 });
({ new: q("NEW TEXT"), old: q("OLD TEXT") })
```

For a changed link, also read the rendered `href` of its anchor in each store. `inDom` above `shown` means a closed accordion or tab: open it, then check again. FAQ widget answers sit in `.faq-item`, the first one open; a script click on `.faq__title` opens the others.
