# Parity decisions

## Worklist

The worklist's All Stores view lists every finding; filter it by page and store label. Parity store labels differ from Magento store IDs. Decide only the assigned stores; report a shared change's effect on other stores in one line.

- **Page pass** (a page is named): every open occurrence of every finding type for that page and its assigned stores. Done when each is Dismissed, Marked corrected or left open with its missing evidence, each re-read after acting until reason and result show persisted, with the whole page's reachable content checked, FAQ included. Only then set page-reviewed status.
- **General pass** (no page named): start with Copy changed, Alt text changed, Description changed, Title changed and Case or punctuation; add other types when requested. Done when every open occurrence of those types in the assigned stores is Dismissed, Marked corrected or left open with its missing evidence, each re-read as persisted. Page status stays as it is.
- **Resumed scope**: continue the scope the task or handover gives.

Decide per **finding ID + store + page occurrence**, each store on its own output and [market](../SKILL.md): one shared change can mean Mark corrected in NL and Dismiss in BE-NL. A group count differs from an occurrence count. `Sibling` findings compare two stores of the new site: decide them on accuracy alone, without Production as reference. Read one row or comparison at a time. Read the full paragraph around a highlighted fragment, since a qualifier may sit outside it. Existing proof stays valid while content, source, market and time-sensitive facts are unchanged; a historical dismissal covers only the string it was made on.

## Outcome

| Evidence | Action |
| --- | --- |
| New site correct or better, intentional difference | Dismiss, with a short Dutch reason |
| Relevant current content matches Production | Mark corrected |
| Needs a CMS fix | Fix and verify first ([fix.md](fix.md) or [build.md](build.md)), then one of the above |
| Fact, scope or function uncertain | Leave open with the exact missing evidence |
| Product record, listing content or application code | Leave open as a handoff, with product SKU/ID or component |

Production is a comparison; what decides is whether the new site is true for its market. **Text missing** can be dismissed when the content and function are still reachable under a changed structure; describe the observed equivalence. For Mark corrected, note both compared values as exact strings (an observed `alt=""` counts).

## Execute

Act on occurrences whose actual output you verified. Ambiguous result → [recovery](verify.md#recovery). Each decision is one running-note line, `F-1234 · NL · /tuinhuizen · Dismiss · "Ontbrekende spatie hersteld."`; broken functionality is its own item.
