---
name: tuinmaximaal-magento-content
description: "Tuinmaximaal and Gumax Magento content: CMS and category pages, localisation, PageBuilder images (crop, resize, SVG, filenames, upload paths), search wording, email templates, campaigns, SEO/CRO and parity reviews. Excludes Catalog Products."
---

Image exports, filenames and CMS paths: follow [PageBuilder media](references/pagebuilder-media.md), and stop at delivery unless the task also asks for a Magento change.

Magento work runs in the user's signed-in browser. Catalog > Products (product records, galleries, assignments, listing order, pricing, stock) stays untouched.

- **Lean**: every page read returns the smallest answer that settles the question.
- **Fingerprint**: a field or file reduced to its length, short SHA-256 and hit counts for the strings in play.
- **Blast radius**: every store, page and rendering context a source reaches. Resolve it before the write, verify across it after; a sample names its URLs and the radius they stand for.
- **Market**: each store view stands on its own facts, links, contacts and claims, also when it shares a language or identical HTML with another.
- **Lead**: something to check, never evidence: a workbook value, a toast, a user's "saved". The live value and the reloaded fingerprint decide.
- **Handoff**: one report item with owner and a reproducible next action, after which the rest continues. For code, theme and JavaScript, infrastructure, caching and deploys, technical SEO (indexing, canonical, hreflang, robots, redirects, structured data), search ranking and placements, PIM- or import-owned fields, analytics instrumentation and experiments, email template selection and delivery rules, browser and account settings, access, business policy, moderation, and any structural change (URL keys, hierarchy, category deletion, retiring routes, shared assets) the task does not name.

## Environment

- **Staging** is any host matching `m2staging*.intern.systems`, and the default. Every other Magento host is **production**: write there only when the current task names production, which then covers its routine saves; check the active tab's host before each write.
- Admin, storefront and worklist URLs come from the open tabs. Admin URL keys are per action, not per record: start from a link read on the page, swap its ID segment (`block_id/<id>`, `page_id/<id>`, category `id/<id>`) to open other records of that type, and keep the admin path out of notes.
- Store views, codes and IDs: **Stores > All Stores**, read once per session.
- `~/.codex/magento-content/environment.json` holds the paths of the product-fact, terminology and custom-variable workbooks and the handover, plus the parity worklist URL when no tab has it open. Read it when the task needs one of these; when both tab and file lack it, ask the user.
- On an expired login, ask the user to sign in in the same browser.

## Lean reads

Climb this ladder only as far as the question needs:

1. **Page script** returning a number, boolean or short snippet: field values, fingerprints, attributes. Read-only; every mutation goes through the admin or worklist UI.
2. **Find** for one element or ref.
3. **Page text or tree scoped to a region** (`ref_id`, depth).
4. **Screenshot** only for layout, images or visual ambiguity, scaled down; after a layout or image change, one at desktop and one at narrow width per distinct template.

Batch predictable steps (navigate, script, click) into one call and read state again at navigation, dialog and save boundaries. Field HTML enters the conversation once at most; afterwards refer to it by its fingerprint.

Admin form fields live in Magento's `uiRegistry`. Field indexes: `content` (blocks, pages), `description` (categories), `storeviews` (block stores), `is_active`, `identifier`, `title`. Match strings against the stored HTML, entities included (`&nbsp;`).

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
({ id: val("block_id") ?? val("page_id") ?? val("entity_id"), active: val("is_active"), stores: val("storeviews"),
   len: v.length, sha: h, strings: Object.fromEntries(ss.map(s => [s, hits(s)])) })
```

```js
// Storefront: visible vs present-but-hidden (closed accordion/tab), as counts
const n = x => x.replace(/\s+/g, " "), shown = n(document.body.innerText), dom = n(document.body.textContent);
const q = s => ({ shown: shown.split(s).length - 1, inDom: dom.split(s).length - 1 });
({ new: q("NEW TEXT"), old: q("OLD TEXT") })
```

`inDom` above `shown` means a closed accordion or tab: open it, then check again.

## Site facts

- **Grid search** in Blocks/Pages matches title and identifier only. Pages grid: open records through the actions column (Select > Edit); scroll right in a narrow pane.
- **Grid filters persist** per admin user: note any active filter before changing it and restore it when done.
- **Category values** default to All Store Views; store-specific values need the store switcher.
- **Storefront:** decline the Cookiebot banner (Deny) on first load. FAQ categories live at `/faq/<category>` as `.faq-item`; a script click on `.faq__title` opens an answer.

## Stages

| Stage | Done when |
| --- | --- |
| `review` | Observations and proposals reported; nothing mutated |
| `draft` | Saved disabled where supported, confirmed unpublished, rendered preview checked across the blast radius |
| `scheduled` | Saved, start/end and the timezone Magento shows persisted, previews checked across the blast radius, activation check assigned to an owner with a date |
| `published` | Saved, the actual storefront shows it across the blast radius, planned parity decisions persisted |

`published` means visible in the named environment, staging included. Use the stage the task names; without one, `published` on staging.

## Quick route

For an exact spelling, punctuation, approved wording/link/alt or small metadata fix in an existing CMS block/page, FAQ record or category field. Several entities run one after another, each through all five steps.

1. **Locate.** Grid-search the topic word and fingerprint each candidate by ID for the exact phrase. Done when the visible text is tied to one active entity with its ID, status and blast radius; otherwise use [edit.md](references/edit.md) §1.
2. **Baseline.** Fingerprint `old` and `new`. Done when `old` hits equal the intended count and `ci` shows no unintended case variant; widen `old` with surrounding text until it is unique. Note the `new` baseline.
3. **Edit.** Open only the Page Builder element (or field) holding the text and change it there, in its own editor or HTML view. Save the element dialog, confirm the Page Builder stage shows the new text, then save the entity once. Done when Magento confirms the entity save.
4. **Persisted check.** Reload and fingerprint `old` and `new`. Done when `old` hits are 0, `new` hits equal baseline plus count, and the length changed by count × (`new` − `old` length). Any other result goes to [recovery.md](references/recovery.md) before another write.
5. **Output check.** Run the storefront check on each URL in the blast radius (the preview, for a draft). Done when `new.shown` covers the count and `old.inDom` is 0 everywhere. A remaining `old` hit traced to another source is a separate item in the report.

## Other routes

- **New pages, structure/layout, variables, media and assets, unclear ownership:** [edit.md](references/edit.md).
- **Parity worklist:** [parity.md](references/parity.md).
- **Landing page / SEO / CRO:** [pages-seo-cro.md](references/pages-seo-cro.md).
- **Category, localisation, search wording, email templates:** [content-operations.md](references/content-operations.md).
- **Backlog, campaign, schedules, production release, retirement, measurement:** [lifecycle.md](references/lifecycle.md).
- **Uncertain save, revert, stale output, timeout:** [recovery.md](references/recovery.md).

## Rules

- Proceed without asking when source, blast radius, wording and recovery are known. Ask only for what blocks the next step and finish independent work meanwhile. A missing companion skill or access holds only the part that needs it: name it and continue the rest.
- Copy and localisation follow `tuinmaximaal-copy`; layout follows `tuinmaximaal-design`, built from deployed theme components. A quick-route fix needs neither.
- One writer and one edit in flight per entity, all its changes in one save cycle.
- Preserve commercial and transactional conditions, warranty limits, technical qualifications, URL keys, identifiers, variables, directives, template placeholders and technical names. Write `Gumax®` with exactly one ®.
- Test forms, CTAs and messages up to the submit, order or send step and report that limit; customer messages stay unsent and forms unsubmitted.
- Diagnose stale output or editor trouble through reads only.

## Report

Keep a running note, one line per item:

- Edit: `block 412 · NL, BE-NL · saved · NL ✓ BE-NL ✓ · undo: "gelijkvloers"→"gelijksvloers"`
- Parity: `F-1234 · NL · /tuinhuizen · Dismiss · "Ontbrekende spatie hersteld."`

End with that list, each item marked saved, verified, pending or blocked, plus the storefront URLs.
