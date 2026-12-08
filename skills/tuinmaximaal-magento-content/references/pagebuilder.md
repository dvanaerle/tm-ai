# Page Builder elements

A layout request is built as elements on the stage, also when it arrives as a design, a screenshot or HTML: the design is a picture to rebuild, and its markup stays outside Magento. HTML Code is the one element an editor cannot maintain: it holds only an embed that no other element or [widget](#widgets) renders, and each one is a report item naming why.

## Compose

1. **Baseline.** For an existing page or block, take the template backup ([edit.md §2](edit.md#2-recovery-before-the-write)) and note `types` from the [admin fingerprint](quick-route.md#admin-fingerprint). Done when the backup is in the template list and `types` is noted.
2. **Plan.** Name the sections the task changes, and give each new section an element tree from the [element map](#element-map), with its required fields, assets and the content that differs on mobile. Every other section stays as it is. A `tuinmaximaal-design` prototype or brief, when present, sets the sections, their order and their content; the map sets the elements. Done when every changed section has an element tree and the HTML Code list is empty or names, per entry, the embed nothing else covers.
3. **Build.** Work on the stage, section by section. When a saved Page Builder template matches a new section, apply it and edit its elements. Otherwise drag each element from the panel and fill its form; text goes in form fields, layout in Row, Columns and Group settings. Containers create their first child on drop; add more with the child toolbar button ("Add", "Add Item", "Add Topic", "Add Child"). Mobile content goes in through the stage's **Mobile** view (767px), which opens an element's [mobile form](#forms). Done when the stage shows every planned section with its content, beside the untouched ones.
4. **Check.** Save, reload and fingerprint again, then view every changed section in the stage's Desktop (1024px) and Mobile (767px) views and on the storefront. Done when `types` holds every planned element, every baseline element outside the changed sections is still counted, `types.html` equals the baseline plus the HTML Code list, and each changed section reads right in both views. Any other result: restore the template backup ([rollback](recovery.md#rollback)) and rebuild.

A field that opens as one HTML Code element holds content from outside Page Builder. Rebuilding it as elements is a structural change ([edit.md §2](edit.md#2-recovery-before-the-write)) the task has to name.

## Element map

| Section | Element (panel section) | Notes |
| --- | --- | --- |
| Page section, background band | Row (Layout) | `contained` by default; `full-width`/`full-bleed` for edge-to-edge backgrounds |
| Side-by-side cells | Columns (Layout) | Column/Row Gap presets; "Column Link" makes a whole column clickable |
| Image beside text | Columns + "Enable image with text styling" | Layout horizontal or stacked |
| Heading, text and buttons in one line | Group (Tuinmaximaal) | `horizontal` (stacks on mobile) or `stacked`; justify, align, gaps |
| Tabbed content | Tabs (Layout) | Tabs Type Base or Image Gallery |
| Hero of a page or category | Main Banner (Tuinmaximaal) | Image, Image Additional, Mobile Image, Mobile Image Additional; two buttons; mobile "Show more" folds the subtitle |
| Promo tile | Promo Banner (Tuinmaximaal) | Image required (620×360); whole tile is the link; several in Columns with "Promo Banners Grid" |
| USP bar | Usps (Tuinmaximaal) | One Usps Item per USP: `<p><strong>Laagste prijs</strong> garantie</p>` |
| Image + text cards | Image Text Content (Tuinmaximaal) | Per item: image 280×280, title, plain-text description, link |
| Photo grid with lightbox | Image Gallery (Tuinmaximaal) | Its items show as "Image Text Item" on the stage |
| Questions and answers for this page only | Accordion (Tuinmaximaal) | First item open; "Add collapse button on Mobile" shows 3 + "View all FAQs" |
| FAQ from FAQ records, with FAQPage data | Text + FAQ [widget](#widgets) | [content-operations.md → FAQ](content-operations.md#faq) |
| Links to FAQ topics | FAQ Topics (Tuinmaximaal) | Label, icon (SVG allowed) and link required |
| Long SEO copy | Read more block (Tuinmaximaal) | `default` + "Enable Read More Toggle" folds after the first paragraph; `fixed-height` clips at "Height" (a max-height) |
| Body copy | Text (Elements) | |
| Heading | Heading (Elements) | Heading Type h1–h6, default h2 |
| Call to action | Buttons (Elements) | Per button: text, type Primary/Secondary/Link, link |
| Product grid or carousel | Products (Add Content) | By category, SKU or condition; carousel adds a title and slides per view |
| Shared content | Block (Add Content) | Reuses a CMS block; its blast radius is every consumer of that block |
| Single image | Image (Media) | Desktop and mobile image, alt, link, caption |
| Video | Video (Media) | YouTube/Vimeo URL; a background image becomes a click-to-play poster |
| Divider | Divider (Elements) | |
| Category filter slider | Content Slider (Tuinmaximaal POP Slider) | Category pages; per slide: label, title, list, "View products" link, "More info" link. "View products" applies the category filter in place, so it links to a filtered URL of that category |
| Images inside a content slide | Image Slider (Tuinmaximaal POP Slider) | Per item: image 320×200, alt |
| Colour swatches and price inside a content slide | Swatches and Price (Tuinmaximaal POP Slider) | Price as `<p>price name<strong>variable</strong></p>`; per swatch: image, background colour, product link |

- **Content Slider slides** are added with the slider's "Add" button; dragging a slide in may be refused.
- **Banner, Slider, Map** are stock Magento elements; Main Banner and Promo Banner carry the house style. Map needs a Google Maps key.

## Widgets

A widget goes into a Text element through its editor's **Insert Widget** dialog, which fills and encodes the parameters; the widget holds IDs and settings, and its heading and copy sit in elements around it.

| Widget | Use | Parameters |
| --- | --- | --- |
| Tuinmaximaal FAQ: Latest Questions | FAQ list from FAQ records | Categories (required, or it shows nothing), items per page, optional title |
| Category List Widget | Cards of the current category's active subcategories | None; renders on category pages only |
| WebForms form | A MageMe webform ([webforms](content-operations.md#webforms)) | The form |

For another widget in the dialog, read its parameters there and verify its storefront output.

## Forms

- **rem, not px:** margins, padding, border width/radius and Promo Banner title sizes are in rem. `16` means 16rem; use `1` for 16px.
- **Mobile form:** Heading, Buttons, Text, Image and about ten more elements keep mobile settings in a second form, opened by editing the element in the stage's Mobile view; phones use its values. The Text form's "Content View: Mobile" switch shows a second editor: when it holds text, phones show it instead of the desktop text, so read and edit both.
- **Mobile Image** on the Image element (Main Banner always gets both of its own): phones load it instead of the desktop image, and an empty field gives phones the desktop file. Fill it when phones need a different crop, or when an export at twice the image's mobile display width weighs at most half the desktop file; otherwise it stays empty. The export follows [PageBuilder media](pagebuilder-media.md).
- **Plain-text fields:** Heading text, Promo Banner title, gallery and image-text titles, the image-text description, FAQ topic label and button texts escape HTML. The Accordion question stores raw HTML; keep it plain text. WYSIWYG fields take HTML.
- **Required fields** block the form's save: Main Banner (Image, Image Additional), Promo Banner (Image), FAQ topic (label, icon, link). Main Banner also gets both mobile images, so phones show a mobile crop.
- **Row toggles** (Vice Versa Column Mobile, rounded corners) persist on the `contained` appearance only.
- **Uploads:** jpg, jpeg, gif and png everywhere; webp also on Main and Promo Banner; svg on FAQ topic icons. Paths follow [PageBuilder media](pagebuilder-media.md#placement).
- **HTML Code** rejects emoji and other 4-byte characters.

## Registry

When the panel and this reference disagree, list the registered elements with a page script after the Page Builder stage has loaded:

```js
// Admin: registered Page Builder elements (is_system false = child-only)
await new Promise(r => require(["Magento_PageBuilder/js/config"], c => {
  r(Object.values(c.getConfig("content_types")).map(t => [t.name, t.label, t.menu_section, t.is_system]));
}))
```
