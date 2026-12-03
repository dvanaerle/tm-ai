# Planning, release and measurement

## Backlog

Inventory within the assigned sites, stores and surfaces: stale facts, missing translations, broken links, inconsistent assets, journey friction. Order by customer/business harm and deadlines, then reach, confidence and effort. Each item: issue, source/stores, evidence, owner, next action. Routine fixes proceed; new policy questions or out-of-scope surfaces become separate items. Keep the list in the team's existing tool or the running note. When resuming the handover, check its date, read the relevant entries and keep their deferrals and history.

## Campaign and release

Name owner, affected pages/blocks/assets/messages, dependencies, success criteria, and publish/expiry/review dates with timezone. Build drafts disabled where supported.

Production release (only when the task names production):

1. Compare staging and production content side by side per entity; reconcile edits made on production meanwhile, and map IDs, URLs, variables and assets, since each environment has its own.
2. Confirm the blast radius, complete content and a recovery path per entity.
3. Apply one entity at a time. With native scheduling, note start/end and the timezone Magento shows; without it, name the release owner and time.
4. Reload. Immediate release: storefront check across the blast radius. Scheduled: done per the `scheduled` row of the stage table in SKILL.md.

A staging-only task ends with a release handoff. Production scope covers its routine saves without per-save approval. Future checks are follow-ups with owner and date, reported as pending.

## Expiry and retirement

At campaign end or review date, recheck facts, translations, assets and links; restore evergreen copy or disable the exact campaign entity. Retiring a route needs inbound links, consumers, a redirect plan with owner and a verified destination. Category routes, hierarchy and shared assets need structural scope.

## Measurement

Before a material optimisation, define question, baseline period, pages/stores and metric (CTA progression, internal-search success, organic landing performance), with source, definition and tracking gaps. After a comparable period, compare like segments and account for seasonality, campaigns and tracking changes; report values, uncertainty and attribution limits. Analytics is read-only; experiments and instrumentation need their own scope. Without data, deliver the content plus a measurement handoff.
