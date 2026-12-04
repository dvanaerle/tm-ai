# Web: Figma components and their sheets

## Sources

Use the Figma sheet wherever **Tuinmaximaal Design System** (`ObDA0mHQgfb4iIb7YexV85`), page **02 Components**, covers the pattern. Otherwise use the live-theme sheet. Report a sheet’s intentional divergence from live as theme work. Map an untokenised Figma colour to the nearest theme token.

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

For the alerts sheet (`message.html`), start at Alerts node `6792:663`. Rebuild the affected sheet from its node: `get_metadata` on the page, `get_design_context` and `get_screenshot` per component set, then compare the sheet's screenshot (`npm run sheets -- <sheet>`, `shoot.mjs`) with Figma's before replacing the block. Keep the marker names, so every `@components/…#marker` reference keeps working.
