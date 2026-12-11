# Media

**Filename.** Use the visible subject in concise English, lowercase ASCII kebab-case. Include a brand only when it identifies the subject. Distinguish similar views by detail, then number.

## Exports

- **Frame.** Orient originals using EXIF. Crop each subject proportionally to W × H. One dimension scales the whole image. Compression alone preserves framing and dimensions.
- **Encode.** Use optimized JPEG for photos or lossless PNG for transparency, text and flat artwork. Apply a byte ceiling only when requested. For compression alone, retain a smaller suitable original.
- **SVG.** Optimize as vector. Size via viewport, crop via viewBox. Preserve proportions, references and accessible text. Compare renders.
- **Deliver.** Reopen each export to verify framing, dimensions, format and bytes. Return each named file (a batch with its original-to-export mapping) with its **Upload to** path; upload it yourself when the browser can attach the file, otherwise the user uploads it there. Name blocked inputs, including subjects that cannot fit, and deliver the rest.

## Placement

Build `/media/wysiwyg/tm/<locale>/<bucket>/<filename>`. For a requested path, ask for missing placement details.

- **Locale.** Use `global` for identical assets across stores. Otherwise use the relevant `nl-nl`, `be-nl`, `be-fr`, `fr-fr`, `de-de` or `en-gb`.
- **Bucket.** One page uses `pages/<verbatim-url-key>`. Shared assets use `images` (photos or illustrations), `icons` (UI SVGs), `logos` (brand or partner logos) or `documents` (PDFs).

Return **Upload to** (full path), **Config form** (strip `/media/`) and **Why** (locale, bucket, filename and assumptions). For validation, give the first broken rule and corrected path. Flag legacy Dutch buckets for deliberate migration.

## Assets in Magento

- **New asset:** settle use, locale, consumers, rights owner and licence/expiry; confirm [placement](#placement); check alt text before upload.
- **Replacement:** fingerprint the original by URL (page script: `fetch` it, report size, type and short SHA-256). Prefer **upload-and-switch**: upload under a new name, repoint the content, and the old file stays as recovery; a new name also sidesteps Cloudflare's cache. Overwriting the same path needs a user-held copy and known consumers, and a stale result follows [Saved but storefront stale](verify.md#saved-but-storefront-stale).
- **Verify:** fetch the file on each storefront host and match its fingerprint to the intended one; view changed images/PDF pages once; check link destinations per market.
- **Upload error but apparent success:** fetch the file and compare its fingerprint. Matches at the right URL in all contexts → record the warning and the verified result. Missing or different → switch back to the original file (or the user's copy) when the state still matches this task, and verify. Troubleshooting touches only this task's files.
- **Retire:** needs known consumers and updated links; a shared file outlives the campaign that used it.
- Technical and legal PDFs keep the source owner's requirements; a newer file still needs that owner's substance.
