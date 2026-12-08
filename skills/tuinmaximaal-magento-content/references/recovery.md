# Recovery by observed state

Freeze writes to the entity and keep newer edits by others in every retry and rollback, then reload, run the [admin fingerprint](quick-route.md#admin-fingerprint) and match what you observe:

| Observed after reload | Action |
| --- | --- |
| Proposed content persisted | Continue to the [output check](quick-route.md); the save is done |
| Your change persisted, plus markup changes elsewhere in the edited element | Read that element's markup once; accept whitespace and entity normalisation and note it, revert anything else |
| Old content persisted | Find why (element dialog unsaved, editor reverted); fix the cause, then retry |
| Mixed or unexpected content | Someone else may be editing: apply only your delta to the current source |
| Source unreadable | Note `save unknown`; hold dependent writes and parity closures; continue independent work |
| Element keeps reverting | Keep your proposed text in the conversation; hand off as an editor defect or ask the user for one narrow action |

After one failed retry without a new diagnosis, stop and report a reproducible blocker.

## Connection and server

A browser timeout points at the connection first: check the tab with one small read. Maintenance mode, deploy/static-file errors or repeated 429/503 stop new writes; after recovery, one read-only check before resuming.

## Saved but storefront stale

Confirm URL, store and source owner, then climb only as far as needed:

1. Reload once.
2. System > Cache Management: select the types marked **INVALIDATED** and Refresh.
3. A media file overwritten at the same path: Cloudflare > Cache Management > **Clear Cloudflare Cache**. It purges the whole site's cache, so on production it waits for the user's confirmation.
4. Still stale: the [storefront check](quick-route.md#storefront-check) stays pending and the caching question is a handoff.

Parity findings stay open while output is stale.

## Media

Upload error but apparent success: fetch the file and compare its fingerprint. Matches at the right URL in all contexts → record the warning and the verified result. Missing or different → switch back to the original file (or the user's copy) when the state still matches this task, and verify. Troubleshooting touches only this task's files.

## Rollback

Restore only this task's change: the reverse replacements ([quick route](quick-route.md)), the template or baseline (full route), or disabling a new page. Verify persisted and storefront state again; report the rollback separately and leave the task open.
