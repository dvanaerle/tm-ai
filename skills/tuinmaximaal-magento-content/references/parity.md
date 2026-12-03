# Parity decisions

## Worklist

The worklist's All Stores view lists every finding; filter it by page and store label. Parity store labels differ from Magento store IDs. Decide only the assigned stores; report a shared change's effect on other stores in one line.

Scope sets the pass:

- **Page pass** (a page is named): every open occurrence of every finding type for that page and its assigned stores. Done when each is Dismissed, Marked corrected or left open with its missing evidence, each re-read after acting, with the whole page's reachable content checked, FAQ included. Only then set page-reviewed status.
- **General pass** (no page named): start with Copy changed, Alt text changed, Description changed, Title changed and Case or punctuation; add other types when requested. Page status stays as it is.
- **Resumed scope**: continue the scope the task or handover gives.

Decide per **finding ID + store + page occurrence**; a group count differs from an occurrence count. `Sibling` findings compare two stores of the new site: decide them on accuracy alone, without Production as reference. Read one row or comparison at a time (find or scoped read). Read the full paragraph around a highlighted fragment, since a qualifier may sit outside it. Existing proof stays valid while content, source, market and time-sensitive facts are unchanged; a historical dismissal covers only the string it was made on.

## Outcome

| Evidence | Action |
| --- | --- |
| New site correct or better, intentional difference | Dismiss, with a short Dutch reason |
| Relevant current content matches Production | Mark corrected |
| Needs a CMS fix | Fix and verify first (quick route or [edit.md](edit.md)), then one of the above |
| Fact, scope or function uncertain | Leave open with the exact missing evidence |
| Product record or listing content | Leave open; owner catalog/PIM, with product SKU or ID |
| Owned by application code | Leave open with component and reproducible developer action |

Production is a comparison, and accuracy decides: the new site's claim must be true for its market. **Text missing** can be dismissed when the content and function are still reachable under a changed structure; describe the observed equivalence. One shared change can mean Mark corrected in NL and Dismiss in BE-NL: decide each store on its own output. For Mark corrected, note both compared values as exact strings (an observed `alt=""` counts).

## Execute

Routine decisions need no approval. Act on occurrences whose actual output you verified. Reason example: “Ontbrekende spatie hersteld. Formulering als voordeel behouden.” After acting, reopen and confirm reason and result persisted; on a timeout, read the state before repeating. Ambiguous result → [recovery.md](recovery.md). Report broken functionality as its own item.
