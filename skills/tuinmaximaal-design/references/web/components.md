# Web: Figma components and their sheets

The Figma file **Tuinmaximaal Design System** (`ObDA0mHQgfb4iIb7YexV85`), page **02 Components**, holds the customised Hyvä components the Magento theme will be built from. Each one has a reusable HTML block in a component sheet, built with the skill's own theme stylesheet (`assets/theme.css`). Where Figma and the live theme differ, **Figma wins**: the sheet follows Figma and the difference is theme work (the list at the end).

## Use them in a prototype

1. `node scripts/block.mjs` lists every block with its use; `node scripts/block.mjs <marker>…` prints those blocks with their sheet's notes.
2. Copy the block whole, with its `<!-- COMPONENT: marker -->`. Change only the content, the placement and the spacing around it. The build inlines `assets/theme.css`, which defines every class the blocks use.
3. `check-prototype.mjs` lists the blocks a build copied (`components used`). A Figma component that a variant shows but that isn't on the list was hand-built: replace it with the block.

A difference between a sheet and the live site (white breadcrumbs, 40px buttons, the new alerts) is the Figma design the theme will follow: in a live-baseline comparison, name it as theme work, not as a fault. A Figma colour without a theme token uses the nearest token; never add a hex value.

A component without a Figma source (the price box, product tile, tables, the PDP parts) keeps the sheet built from the live theme; DESIGN.md → Components lists them all.

## Index

| Figma page → component (node) | Sheet |
|---|---|
| Buttons → Button (1286:12715), Base/_Button (1286:12548) | `button.html` |
| Input → Input field (1331:14308) | `form.html` |
| Input → Textarea input field (1333:20196) | `form.html` |
| Checkboxes and radiobuttons → Checkbox, Radiobutton (1420:31898), Checkcircle (1420:32473) | `form.html` |
| Checkboxes and radiobuttons → Product Card (6969:1109), Radiobutton in container | `choice-card.html` |
| Dropdowns → Dropdown button (1343:24202) | `form.html` |
| Dropdowns → Dropdown (open) (1343:44817), Dropdown list (1343:42962) | `dropdown.html` |
| Breadcrumbs → ui_breadcrumb (1995:1921) | `breadcrumbs.html` |
| Pagination → ui_pagination (1495:7515) | `pagination.html` |
| Cards → ui_card_a (3238:3097) | `content-card.html` |
| Cards → ui_card_b (3238:3347) | `content-card.html` |
| Cards → ui_card_c_upsell (6838:38528) | `link-card.html` |
| Cards → ui_card_c_upsell-on-surface (6842:32723) | `link-card.html` |
| Accordion → ui_accordion_a_simple (2255:4447), Dynamic/Accordion (642:7370) | `accordion.html`, `faq.html` |
| Alerts → Alerts (6792:663) | `message.html` |
| Modals → ui_modal (1495:12618) | `modal.html` |
| Pop-Ups → ui_pop-up_a_image (1495:13634) | `popup.html` |

Each block's comment names its exact Figma variant and node id. Not in Figma, kept from the theme: `form-field-required`, `choice-card-invalid`, `link-card-intro`, the checkbox's indeterminate state.

## Figma vs the live theme (theme work)

The sheets use prototype-only classes for these; the theme's own classes stay as they are until the theme follows Figma.

- **Buttons** (`button`, not `.btn`): 14px semibold label, Size=M 40px high (theme 16px, 48px); five sizes S–2XL; Tertiary is a grey outline (theme: a green link-like label); a new Transparent style; focus is a 4px halo (theme: fill swap). White on the #809700 primary is 3.3:1, below AA for 14px text.
- **Fields** (`input-field-*`, `check-*`): 15px text (theme 16px), padding inside the stroke, a grey focus ring, a triangle error icon, a Warning state, light-grey choice borders (theme medium grey).
- **Dropdown list:** `shadow-lg`.
- **Breadcrumbs:** white bar, green links, grey current page, solid grey chevrons, sideways scroll on phones (theme: brown on beige, wrapping).
- **Pagination:** the current page outlined green on a pale green fill (theme: solid #809700).
- **Upsell card:** a light-grey outline and no arrow; Figma's lg version spans 1024px.
- **Accordion:** `rounded-1` rows 8px apart, a grey plus/minus, 15px bold question, 14px grey answer (theme FAQ: `rounded-2`, a green chevron).
- **Alerts:** 16px padding, 12px gap, filled icons, plus an outlined variant (theme `.message`: 12px padding, no border).
- **Modals and pop-ups:** `shadow-xl`; the modal has no close button.
- **Colours without a token** (the nearest token is used): slate-800 #1E293B, slate-600 #475569, slate-700 #334155, slate-500 #64748B, slate-400 #94A3B8, yellow-400 #FACC15, gray-900 #111827, #09244B; and a 30px text size.

## When Figma changes

Rebuild the affected sheet from its node: `get_metadata` on the page, `get_design_context` and `get_screenshot` per component set, then compare the sheet's screenshot (`npm run sheets -- <sheet>`, `shoot.mjs`) with Figma's before replacing the block. Keep the marker names, so every `@components/…#marker` reference keeps working.
