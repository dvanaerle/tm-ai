# Verify and recover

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

## Recovery

Freeze writes to the entity and keep newer edits by others in every retry and rollback, then reload, run the [admin fingerprint](#admin-fingerprint) and match what you observe:

| Observed after reload | Action |
| --- | --- |
| Proposed content persisted | The save is done; continue at the route's output check ([fix.md](fix.md) step 5, [build.md](build.md) step 5) |
| Your change persisted, plus markup changes elsewhere in the edited element | Read that element's markup once; accept whitespace and entity normalisation and note it, revert anything else |
| Old content persisted | Find why (element dialog unsaved, editor reverted); fix the cause, then retry |
| Mixed or unexpected content | Someone else may be editing: apply only your delta to the current source |
| Source unreadable | Note `save unknown`; hold dependent writes and parity closures; continue independent work |
| Element keeps reverting | Keep your proposed text in the conversation; hand off as an editor defect or ask the user for one narrow action |

An upload error with apparent success follows [Assets in Magento](media.md#assets-in-magento).

After one failed retry without a new diagnosis, stop and report a reproducible blocker.

A browser timeout points at the connection first: check the tab with one small read. Maintenance mode, deploy/static-file errors or repeated 429/503 stop new writes; after recovery, one read-only check before resuming.

### Saved but storefront stale

Confirm URL, store and source owner, then climb only as far as needed:

1. Reload once.
2. System > Cache Management: select the types marked **INVALIDATED** and Refresh.
3. A media file overwritten at the same path: Cloudflare > Cache Management > **Clear Cloudflare Cache**. It purges the whole site's cache, so on production it waits for the user's confirmation.
4. Still stale: the storefront check stays pending and the caching question is a handoff.

Parity findings stay open while output is stale.

### Rollback

Restore only this task's change: the reverse replacements ([fix](fix.md)), the template backup or baseline ([build](build.md)), or disabling a new page. Verify persisted and storefront state again; report the rollback separately and leave the task open.
