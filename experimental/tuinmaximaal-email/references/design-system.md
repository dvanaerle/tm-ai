# Design system in HTML you write

Colours, type, shapes and the logo follow the web design skill's [DESIGN.md](../../tuinmaximaal-web-design/DESIGN.md). Every value is a token from `../assets/tokens.css`, written out as its value, since mail clients and dompdf don't resolve CSS variables. Contrast meets WCAG AA, except white on `--lighter-green` (the brand's primary button) and white on `--orange` on heavy text.

**Tokens per role:**

| Role | Tokens |
|---|---|
| Text, headings, header and footer band | `--green` |
| Headings, body | `--h1-…` to `--h6-…`, `--body-…` (size, line, weight) |
| Primary button | `--lighter-green`, white `--button-…` label, `--radius-1`, padding 12px 24px 8px, a 4px `--light-green` bottom border drawn so Outlook keeps it |
| Price box, heading highlight | `--orange` with white `--price-…` or `--highlight-…` text, square corners |
| Beige intro, sand block | `--beige`, `--sand` |
| Hairlines, card outlines | `--light-grey`, 1px |
| Muted text | `--grey` |
| Cards and images | `--radius-2`; spacing in 4px steps |
