---
name: tuinmaximaal-asset-path
description: Upload paths and filenames for Magento CMS and PageBuilder assets. Choose or validate a /media/wysiwyg/tm/ path. Excludes product galleries.
---

Build or check `/media/wysiwyg/tm/<locale>/<bucket>/<filename>`. Ask for any path detail you cannot infer.

1. **Locale** — `global` for an identical asset across all store views. For market-specific content (translated text, prices, local claims), choose the matching `nl-nl`, `be-nl`, `be-fr`, `de-de` or `en-gb`.
2. **Bucket** — For an asset confined to one page, copy its URL key verbatim under `pages/`. For reuse across pages, use `images` for photos or illustrations, `icons` for UI SVGs, `logos` for brand or partner logos, and `documents` for PDFs.
3. **Filename** — Write descriptive English filenames in ASCII lowercase kebab-case. Prefix only customer-facing or downloadable assets with `tuinmaximaal-`. Leave UI chrome unprefixed.

Return the path as **Upload to** (full CMS URL path) and **Config form** (strip `/media/` for code or `config.xml`). In one **Why** line, justify all three choices and state any assumptions.

When validating, identify the first broken rule and give the corrected path. Flag legacy Dutch bucket names such as `afbeeldingen` for deliberate migration only.
