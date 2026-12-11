# Fix

Five steps per entity; with several entities, each runs all five.

1. **Locate.** Grid-search the topic word and fingerprint each candidate by ID for the exact phrase with the [admin fingerprint](verify.md#admin-fingerprint). Done when the visible text is tied to one active entity with its ID, status and blast radius; otherwise resolve it with [build.md](build.md) step 1.
2. **Baseline.** Fingerprint `old` and `new`. Done when `old` hits equal the intended count and `ci` shows no unintended case variant; widen `old` with surrounding text until it is unique. Note the `new` baseline and `types`.
3. **Edit.** Open only the Page Builder element (or field) holding the text and change it in that element's form; a Text element also has a Mobile Text editor ([Forms](pagebuilder.md#forms)). Save the element dialog, confirm the Page Builder stage shows the new text, then save the entity once. Done when Magento confirms the entity save.
4. **Persisted check.** Reload and fingerprint `old` and `new`. Done when `old` hits are 0, `new` hits equal baseline plus count, the length changed by count × (`new` − `old` length), and `types` equals the baseline. Any other result goes to [recovery](verify.md#recovery) before another write.
5. **Output check.** Run the [storefront check](verify.md#storefront-check) on each URL in the blast radius (the preview, for a draft). Done when `new.shown` covers the count and `old.inDom` is 0 everywhere. A remaining `old` hit traced to another source is a separate item in the report.
