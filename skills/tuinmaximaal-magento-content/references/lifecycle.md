# Planning and release

## Backlog

Inventory within the assigned sites, stores and surfaces: stale facts, missing translations, broken links, inconsistent assets, journey friction. Order by customer/business harm and deadlines, then reach, confidence and effort. Done when every item carries issue, source/stores, evidence, owner and next action. Keep the list in the team's existing tool or the running note. When resuming the handover, check its date, read the relevant entries and keep their deferrals and history.

## Campaign and release

A campaign starts with its plan, done when it names owner, affected pages/blocks/assets/messages, dependencies, success criteria, and publish/expiry/review dates with timezone.

The `scheduled` stage is done when saved, start/end and the timezone Magento shows persisted, previews checked across the blast radius, and the activation check assigned to an owner with a date.

Content is made on staging and released to production with **Marketing Deploy** (Tuinmaximaal > Marketing Deploy). Each step below waits for the user's confirmation:

1. **Mark.** Per finished CMS page or block, choose **Ready for Production** in the Pages/Blocks grid's action menu. The mark snapshots the entity at that click, so mark after its last edit and mark again after any later one. Production matches on identifier and store view: keep both equal to production's. A wrong mark is withdrawn under Tuinmaximaal > MageFlow > Requests with **Remove** on its row, before the deploy; an entity already deployed is fixed on staging and marked again. Done when every page and block of the task is marked after its last edit.
2. **Pick jobs.** `Mageflow` carries the marked pages and blocks; `Media` the uploaded files; `FAQ`, `Blogs`, `Custom variables`, `Email templates` and `Webforms` copy their whole staging tables over production's, so they also release every other staging edit of that type. `Matrixrate` (shipping rates) stays with its owner. Done when the user has confirmed the job list.
3. **Deploy and verify.** Run the confirmed jobs; the deploy clears the changed media from Cloudflare and refreshes Magento's cache itself. Done when each entity meets the task's stage on the production storefront.

## Expiry and retirement

At campaign end or review date, recheck facts, translations, assets and links; restore evergreen copy or disable the exact campaign entity. Done when the storefront shows the evergreen state across the blast radius. Retiring a route needs inbound links, consumers, a redirect plan with owner and a verified destination.
