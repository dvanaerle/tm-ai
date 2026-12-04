# MJML structure

<!-- Adapted from framix-team/skill-email-html-mjml (MIT); see ../NOTICE.md. -->

- Every visible element sits in an `mj-column` inside an `mj-section`; sections don't nest.
- `mj-group` keeps side-by-side items (a logo row, social icons) side by side on a phone; `gutter` on the section spaces columns evenly.
- Load the web font with `mj-font`, so Outlook doesn't fall back to Times New Roman.
- A section background image always has `background-size` and a fallback `background-color`.
- Critical styles go in component attributes (`color`, `font-size`); custom CSS goes in `<mj-style inline="inline">`, which Gmail keeps.
- Compile with `--config.validationLevel=strict`, and deliver the `.mjml` source beside the HTML.
