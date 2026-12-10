---
name: tuinmaximaal-magento-content
description: "Magento content for Tuinmaximaal and Gumax: CMS pages and blocks, Page Builder elements, categories, FAQ, blog posts, webforms, custom variables and email templates. Use to fix or build content, build landing pages with SEO/CRO, localise, word site search, export images with upload paths, decide parity findings, or plan and release with Marketing Deploy. Excludes Catalog Products."
---

Magento work runs in the user's signed-in browser. Catalog > Products (product records, galleries, assignments, listing order, pricing, stock) stays untouched.

- **Lean**: every page read returns the smallest answer that settles the question.
- **Element**: one Page Builder content type, filled through its own form. Every section a write adds is an element, so an editor without technical knowledge can change it, and a design, screenshot or HTML in the request is rebuilt as elements beside the page's existing ones; details in [pagebuilder.md](references/pagebuilder.md).
- **Fingerprint**: a field or file reduced to its length, short SHA-256 and hit counts for the strings in play.
- **Blast radius**: every store, page and rendering context a source reaches. Resolve it before the write, verify across it after; a sample names its URLs and the radius they stand for.
- **Market**: one store view with its own facts, links, contacts, units and claims, also when it shares a language or identical HTML with another. Content is true for every market it reaches.
- **Lead**: something to check, never evidence: a workbook value, a toast, a user's "saved". The live value and the reloaded fingerprint decide.
- **Handoff**: one report item with owner and a reproducible next action, after which the rest continues. For code, theme, technical SEO (redirects, structured data), fields Akeneo owns (product data, labels, the category Mega menu fieldset), Cloudflare Maintenance, access, business policy, and a structural change the task does not name (URL keys, hierarchy, category deletion, retiring routes, shared assets); a named URL key or hierarchy change carries a redirect plan.

## Environment

- **Staging** is any host matching `m2staging*.extern.systems`, and the default. Every other Magento host is **production**: write there only when the current task names production, which then covers its routine saves; check the active tab's host before each write. FAQ, blog posts, custom variables, email templates and webforms are written on staging only, since Marketing Deploy replaces production's whole tables.
- Admin, storefront and worklist URLs, the product-fact, terminology and custom-variable workbooks, and the handover come from the open tabs; ask the user for one the task needs and no tab holds. Admin URL keys are per action, not per record: start from a link read on the page, swap its ID segment (`block_id/<id>`, `page_id/<id>`, category `id/<id>`) to open other records of that type, and keep the admin path out of notes.
- **Admin grids:** search in Blocks/Pages matches title and identifier only. Pages grid: open records through the actions column (Select > Edit); scroll right in a narrow pane. Filters persist per admin user: note any active filter before changing it and restore it when done.
- Store views, codes and IDs: **Stores > All Stores**, read once per session.

## Lean reads

Climb this ladder only as far as the question needs:

1. **Page script** returning a number, boolean or short snippet: field values, fingerprints, attributes. Read-only; every mutation goes through the admin or worklist UI.
2. **Find** for one element or ref.
3. **Page text or tree scoped to a region** (`ref_id`, depth).
4. **Screenshot** only for layout, images or visual ambiguity, scaled down.

Batch predictable steps (navigate, script, click) into one call and read state again at navigation, dialog and save boundaries. Field HTML enters the conversation once at most; afterwards refer to it by its fingerprint.

## Stages

| Stage | Done when |
| --- | --- |
| `review` | Observations and proposals reported; nothing mutated |
| `draft` | Saved disabled where supported, confirmed unpublished, rendered preview checked across the blast radius |
| `published` | Saved, the actual storefront shows it across the blast radius, planned parity decisions persisted |

Use the stage the task names; without one, `published` on staging. `scheduled` and the release to production: [lifecycle.md](references/lifecycle.md#campaign-and-release).

## Routes

- **Exact spelling, punctuation, approved wording/link/alt or small metadata fix in an existing CMS block/page, FAQ record or category field:** [quick-route.md](references/quick-route.md), the whole route. Read it before any Magento content write: its scripts and its persisted and output checks verify every route's writes.
- **New pages, landing pages with SEO/CRO, page settings, structure/layout, custom variables, media and assets, unclear ownership:** [edit.md](references/edit.md), with elements per [pagebuilder.md](references/pagebuilder.md).
- **Image exports, filenames, upload paths:** [pagebuilder-media.md](references/pagebuilder-media.md); stop at delivery unless the task also asks for a Magento change.
- **Parity worklist:** [parity.md](references/parity.md).
- **Category, FAQ, blog posts, webforms, email templates, localisation, search wording:** [content-operations.md](references/content-operations.md).
- **Backlog, campaign, schedules, production release, retirement:** [lifecycle.md](references/lifecycle.md).
- **Uncertain save, revert, stale output or cache, timeout:** [recovery.md](references/recovery.md).

## Rules

- Proceed without asking when source, blast radius, wording and recovery are known. Ask only for what blocks the next step and finish independent work meanwhile.
- Copy, page titles, meta descriptions and localisation are written with the `tuinmaximaal-copy` skill (titles and descriptions by its web reference); without it installed, ask the user for approved wording. Quick-route fixes take the wording the task gives.
- Tuinmaximaal > Category Clean Up deletes every category: leave that page closed.
- Writes run serially: one writer and one edit in flight per entity, all its changes in one save cycle, each entity verified before the next.
- Preserve commercial and transactional conditions, warranty limits, technical qualifications, URL keys, identifiers, variables, directives, template placeholders and technical names. Write `Gumax®` with exactly one ®.
- Internal links: `href="{{store direct_url=<url-key>}}"` in every store, so a link survives staging → production and copying between stores, BE-FR's `/fr/` prefix included. Leave a plain URL key unquoted; a path with a query string takes single quotes inside the double-quoted attribute: `href="{{store direct_url='tuinhuizen?kleur=groen'}}"`. A field that rejects the directive takes `/<url-key>` on stores without a path prefix.
- Test forms, CTAs and messages up to the submit, order or send step and report that limit; customer messages stay unsent and forms unsubmitted.

## Report

Keep a running note, one line per item:

- Edit: `block 412 · NL, BE-NL · saved · NL ✓ BE-NL ✓ · undo: "gelijkvloers"→"gelijksvloers"`
- Parity: `F-1234 · NL · /tuinhuizen · Dismiss · "Ontbrekende spatie hersteld."`

End with that list, each item marked saved, verified, pending or blocked, plus the storefront URLs.
