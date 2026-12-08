# PageBuilder media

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
