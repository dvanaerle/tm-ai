# Sources of the design skill's sheets

For maintainers, in this repository; not shipped with the skill. Where each sheet in the design skill (folder in [../design-skill.mjs](../design-skill.mjs)) comes from, and the theme notes the skill no longer carries. [FIGMA.md](FIGMA.md) rebuilds a sheet from Figma; [figma-nodes.json](figma-nodes.json) maps each marker to its Figma node.

## Theme notes

Where the live theme differs from the sheets; each is theme work, or a note for an audit of a live page.

- **Checkout** runs on a separate LESS theme; judge it against its own styles.
- **PDP configurator button:** the theme uses #8BA407 and adds `bg-tmx-primary-lighterGreenSecond` (a theme bug); prototypes use #809700.
- **Blog links:** the theme's orange text is legacy, not a pattern.
- **Flat homepage highlight:** a theme bug.
- **Theme-built differences** the sheets follow: the blog post card, the blog filter pills, the product page H1 (`font-bold`), the sibling switcher and the buy-box hairlines.
- **Icons:** the sheets draw MingCute (`data-icon="mingcute:…"`) where the live theme and Figma use Heroicons, Remix and the theme's own SVGs (slider-arrow.svg); bringing the theme and Figma along is theme work. The accordion and product-page toggle bars and the sibling switcher's spinner are drawn shapes, not icons.
- **Direct add to cart** (`pdp-buy-box-direct-add`, issue 232): only where Stores > Configuration > Tuinmaximaal > Configurator > Direct Add to Cart is on (off by default).

### Contrast

The linter's contrast warnings on DESIGN.md come from the live theme and are known; the skill keeps one line (the lime primary and the orange highlight are below 4.5:1 by brand choice).

| Component | Pair | Ratio | Note |
|---|---|---|---|
| `button-primary` | white on #809700 | 3.31:1 | Brand standard and Figma's primary, at every size. |
| `button-primary-hover` | white on #6D8005 | 4.43:1 | As above. |
| `button-tertiary-hover` | #809700 on white | 3.31:1 | The live theme's link-like tertiary only. |
| `form-choice-checked` | #E3E3E3 glyph on white | 1.28:1 | The disabled checked state, which WCAG exempts. |
| `heading-highlight`, `paragraph-highlight`, `price-box` | white on #FF8000 | 2.52:1 | Heavy text only: headings, the paragraph highlight and the price box at its component's size. The product tile's 16px black-weight price and the flat data badges are theme exceptions. |
| `breadcrumbs` | #8A7B6C on #FFF5ED | 3.81:1 | The live theme only; the sheet follows Figma's breadcrumbs. |

### Left out of DESIGN.md

On purpose; keep them out when the sync or a sheet tempts you to add them.

| Left out | Why |
|---|---|
| Font sizes `text-6.5` and `text-7.5` to `text-15`, and `aspect-11/5` | The cheatsheet lists them, but `tokens.css` doesn't define them, so they don't compile. |
| PageBuilder and content-type styles; module skins (Amasty, Mirasvit, Fancybox, Swiper, the bamboo decking calculator) | Out of scope; their colours are covered as tokens. |
| Image utilities (`bg-right-arrow`, `bg-close`, `bg-search`, the `content-chevron` family) | They point at theme image files a prototype can't load. |
| New tokens | The dev rules allow one only after agreement with the DEV/FED lead, recorded in the cheatsheet. |

## Sheet notes

Each sheet's comments as they stood before the trim: Figma nodes, theme templates and CSS files, PRs and issues, and where the sheet follows Figma over the live theme. The sheets keep only what a designer needs.

### components/accordion.html

```html
<!-- SHEET: accordion
     Use: DESIGN.md → Components → Content patterns.
     Theme classes: none.
     Prototype-only classes (tools/design-sync/components/accordion.css): accordion, accordion-plain, accordion-summary, accordion-title,
     accordion-icon, accordion-toggle, accordion-toggle-bar, accordion-content.
     Source: Figma Tuinmaximaal Design System → 02 Components → Accordion (2255:4447 ui_accordion_a_simple, rows 642:7370 closed,
     642:7411 open, 642:7392 with icon, 642:7404 plain; 2255:4456 sm and 2255:4551 lg are the same rows at 640 and 1024 wide).
     No JS: each row is a <details>. The toggle is a grey plus while closed and a minus while open; the content opens by grid rows
     (Motion), off under reduced motion. Hover turns the toggle green and focus-visible draws the 2px green outline round the summary:
     both are CSS states, and Figma draws neither. Rows stack with gap-2. -->
<!-- COMPONENT: accordion-open
     One outlined row, open (the open attribute): minus toggle, grey 14px content 12px under the title. -->
<!-- COMPONENT: accordion-plain-icon
     A plain row (no border, no padding) with a 20px grey outline icon before the title: inside a panel that already frames it. -->
```

### components/blog-tile.html

```html
<!-- SHEET: blog-tile
     Use: DESIGN.md → Components → Content patterns.
     Theme classes: post-card-grid, post-card, post-card__image, post-card__body, post-card__chip, post-card__title, post-card__link,
     post-card__excerpt, post-card__more.
     Prototype-only classes (tools/design-sync/components/blog-tile.css): none (it only inlines the theme's arrow icon);
     image-placeholder from components.css.
     Source: the theme's Post card on main (Tuinmaximaal_Blog post-cards.phtml, theme/components/post-card.css): up to four columns of
     17rem or more, 16:9 image, category chip, title link stretched over the card, excerpt (2 lines, 3 from two columns), "Lees verder".
     The theme wins over DESIGN.md on the chip (square, tinted green), the shadow-md hover and rounded-lg.
     Each card holds one link: the title's ::after covers the card and "Lees verder" is its visual cue only (aria-hidden).
     A live photo replaces the .image-placeholder div with <img class="post-card__image" src="…" alt="…" width="640" height="360" loading="lazy">.
     A post without an image keeps an empty <div class="post-card__image"></div>: the theme's beige 16:9 box. A post without a category has no chip. -->
<!-- COMPONENT: post-card-grid
     Outlined Post cards on white, as on the Blog overview and under a Blog post. Repeat the li per post. -->
<!-- a post without an image: the theme's empty beige box -->
```

### components/breadcrumbs.html

```html
<!-- SHEET: breadcrumbs
     Use: DESIGN.md → Components → Navigation.
     Theme classes: none.
     Prototype-only classes (tools/design-sync/components/breadcrumbs.css): breadcrumbs, breadcrumbs-row, breadcrumbs-trail,
     breadcrumbs-list, breadcrumbs-link, breadcrumbs-separator, breadcrumbs-current, breadcrumbs-back, breadcrumbs-back-icon,
     breadcrumbs-trail-end, breadcrumbs-trail-middle, breadcrumbs-trail-start.
     Source: Figma Tuinmaximaal Design System → 02 Components → Breadcrumbs (ui_breadcrumb 1995:1921). Figma wins over the
     theme's brown-on-beige bg-breadcrumbs/text-breadcrumbs: Figma's bar is white with green links, a grey current page and
     mediumGrey chevrons. The breakpoints are Figma's: xs below 640px, sm from 640px (the nav is the query container). -->
<!-- COMPONENT: breadcrumbs
     Every page below the home page. sm: the whole trail on one line (wrapping when long). xs: the trail scrolls sideways
     under 60px fades with the current page pinned right; it opens scrolled to its end (nearest parents visible, Home
     faded) and a light-grey divider appears before the current page while the trail's end is cut off. A long current
     page truncates at 60% of the row at xs (Figma's examples are short) and wraps at sm. Hover: the link
     turns link green with a 1px underline (Figma shows it on "Clothing"); focus: the green 2px outline. -->
<!-- COMPONENT: breadcrumbs-back
     The xs alternative where only the way up matters (a product page): a chevron-left and the parent page, medium weight.
     From sm the whole trail shows, as in breadcrumbs. -->
```

### components/button.html

```html
<!-- SHEET: button
     Use: DESIGN.md → Components → Buttons.
     Theme classes: none; the theme's btn, btn-primary, btn-secondary, btn-tertiary and btn-size-* differ from Figma (16px label,
     48px high, a link-like tertiary), so the Figma button is the class family below and becomes theme work.
     Prototype-only classes (tools/design-sync/components/button.css): button, button-primary, button-secondary, button-tertiary,
     button-transparent, button-s, button-l, button-xl, button-2xl, button-icon, button-round, button-hover, button-focus, button-pressed.
     Source: Figma Tuinmaximaal Design System → 02 Components → Buttons (Button 1286:12715, Base/_Button {base} 1286:12548).
     Figma wins over the theme's .btn: 14px semibold label, Size=M 40px high with 20px side padding, a grey outline Tertiary, a Transparent style,
     and focus as a 4px halo instead of the prototype's 2px green outline. Figma has no loading state.
     .button alone is Size=M and inline-flex: no w-fit needed. With an icon, wrap the label in a <span>; an icon-only button takes aria-label. -->
<!-- COMPONENT: button-transparent
     A link-weight action with no box, such as "Lees verder" with a trailing arrow; replaces the theme's link-like btn-tertiary. -->
<!-- COMPONENT: button-sizes
     Every style in S, M, L, XL and 2XL (36, 40, 42, 46 and 60px high). M is the default; L and XL switch to a 15px bold label, 2XL to 18px. -->
<!-- COMPONENT: button-icon-leading
     An icon that says what the action does, before the label. Icon 20px (24px at 2XL), 6px gap. -->
<!-- COMPONENT: button-icon-only
     A square icon button where the icon says it all; the label goes in aria-label. 40px at M; 24px icon from L, 32px at 2XL. -->
<!-- COMPONENT: button-icon-round
     The round icon button: the same sizes as button-icon-only, fully rounded. -->
<!-- COMPONENT: button-icon-sizes
     Icon-only and round in every size (36, 40, 44, 48 and 60px square), shown in Secondary. -->
<!-- COMPONENT: button-pair
     A block that offers two actions: primary beside secondary, wrapping on narrow screens. -->
<!-- COMPONENT: button-full-width
     The product page's main action: a full-width primary with a leading cart icon, Size=L. -->
```

### components/buy-box-row.html

```html
<!-- SHEET: buy-box-row
     Use: DESIGN.md → Components → Product page.
     Theme classes: none.
     Prototype-only classes (tools/design-sync/components/buy-box-row.css): buy-box-row, buy-box-row-body, buy-box-row-title,
     buy-box-row-action, buy-box-usps, delivery-check,
     matrix-rate-widget (from PR #277), link (the theme's typography.css class, not in the sync
     yet); from tools/design-sync/components/info-disclosure.css: info-toggle, disclosure, buy-box-copy; from button.css:
     button, button-secondary; from form.css: input-field, input-field-label, input-field-box, input-field-control,
     input-field-chevron, input-field-hint; from message.css: alert, alert-success.
     Source: PR #277 (feature/249-pdp-buy-box): Valantic_Catalog product/view/delivery.phtml (delivery and pick-up rows, the
     shipping-cost and postcode disclosures), Tuinmaximaal_Matrixrate widget/postcode.phtml (the postcode check), and the
     CMS block product_buy_box_usp (Page Builder USPs) for the USP rows, all styled by product-page.css. Alpine toggles
     aria-expanded and data-open, and writes the check's result; the blocks below show each state as static markup.
     The postcode check uses the Figma field, button and alert (form.html, button.html, message.html) instead of the theme's
     form input, secondary button and message: Size=M secondary button, the 44px input field, the Success alert.
     The theme's ids are shipping-costs, postcode-check, matrix_rate_country, matrix_rate_code and matrix_message; the
     blocks suffix them so they can share this sheet. -->
<!-- COMPONENT: buy-box-rows
     The whole group under the actions, in one wrapper so the buy box's gap doesn't split it: delivery (with the
     shipping-cost (i) and "Controleer uw postcode"), pick-up, then the USP rows. -->
<!-- COMPONENT: buy-box-row-delivery
     The delivery row on its own, both disclosures closed. "Controleer uw postcode" is a text link (a button that opens the
     check in place) on the right of the title line; in a row too narrow for both (a phone) it moves under the delivery
     time, left-aligned. The (i) opens the delivery-cost text. -->
<!-- COMPONENT: buy-box-row-delivery-postcode
     The postcode check open under the delivery row (the theme focuses the country select on open): country, postcode and
     "Controleer". Enter submits; the check runs without a page load and validates the postcode. -->
<!-- COMPONENT: buy-box-row-delivery-postcode-result
     After the check: the theme's success message under the field (warning when the address is outside the delivery area,
     error when the check failed). An invalid postcode instead fills the red line under the field ("Vul een geldige postcode
     in."), sets aria-invalid and points aria-describedby at it. -->
<!-- COMPONENT: buy-box-row-pickup
     The pick-up row: the store icon, "Afhalen in Venlo" and the pick-up time. -->
<!-- COMPONENT: buy-box-row-usps
     The USP rows from the CMS block: a check-circle (or the item's own icon), the title, and an optional grey second line.
     The last row has no bottom padding, so the box's own padding ends the buy box. -->
```

### components/carousel-arrows.html

```html
<!-- SHEET: carousel-arrows
     Use: DESIGN.md → Components → Content patterns.
     Theme classes: none as markup; the arrow is the theme's .swiper-button look (size-12, bg-white/90, rounded-1, shadow-arrow) as a class.
     Prototype-only classes (tools/design-sync/components/carousel-arrows.css): carousel, carousel-track, carousel-arrow, carousel-arrow-prev,
     carousel-arrow-next, image-placeholder.
     Source: the theme's page-builder-blog-posts.css (.swiper-button, -prev left-4, -next right-4, hidden when disabled) and its
     slider-arrow.svg icon in green (the sheet draws MingCute arrow-left-line instead; see Theme notes → Icons).
     The track scrolls and snaps without JS (swipe, trackpad, keyboard); the buttons need the slider's script to move it,
     and get disabled (hidden) at either end. The carousel is its own size container: under 30rem wide (a phone) the
     arrows shrink from 48px to 40px and sit 8px from the edge instead of 16px, so they don't cover the photo. -->
<!-- COMPONENT: carousel-arrows-gallery
     Product media: one 16:9 slide per view with an arrow on each side. -->
<!-- COMPONENT: carousel-arrows-row
     A row of editorial photos, at the start: the prev arrow is disabled and hidden, the next arrow shows there is more. -->
```

### components/choice-card.html

```html
<!-- SHEET: choice-card
     Use: DESIGN.md → Components → Forms.
     Theme classes: heading-6.
     Prototype-only classes (tools/design-sync/components/choice-card.css; check-radio, check-radio-circle and input-field-info
     from form.css, image-placeholder from components.css): choice-card, choice-card-media, choice-card-row, choice-card-content,
     choice-card-head, choice-card-text, choice-card-label, choice-card-hint, choice-card-logo, choice-card-trailing,
     choice-card-error, product-card, product-card-media, product-card-body, product-card-head, product-card-row,
     product-card-label, product-card-hint, product-card-trailing, product-card-horizontal, check-radio, input-field-info,
     image-placeholder.
     Source: Figma Tuinmaximaal Design System → 02 Components → Checkboxes and radiobuttons (Radiobutton in container 1426:30850,
     Product Card 6969:1655). Figma wins over the theme's .olc-card (OrderLineConfigurator): a #E3E3E3 border, the container at
     rounded-1.5 with 16px padding, the product card at rounded-2 with a full-bleed 16:9 image and a semibold label, the
     selected card #F8FCE6 with a 2px #809700 border.
     A card is a <label> around the input, so everything in it is a span. A card with an info button is a div: a button
     can't sit inside a label, and the product card's label stretches over the card so a click anywhere still ticks it.
     Hover and keyboard focus darken the border to #636363 (CSS states); the container's radio also shows its focus ring. -->
<!-- COMPONENT: choice-card-image
     One choice from several, each with a photo: the vertical product card, 16:9 image full bleed. The first is selected. -->
<!-- COMPONENT: choice-card-price
     A product choice with its "starting from" price as the trailing text: 14/20 regular grey, never the orange sticker
     (that is the summary total's). "Vanaf" only when the prices behind it differ; no price line when none is available. -->
<!-- COMPONENT: choice-card-checkbox-info
     Options the shopper may combine: checkboxes. The info button (only when the Info text has content) sits at the end of
     the label row and opens the Info text's slide-out; aria-controls names the slide-out's dialog id. -->
<!-- COMPONENT: choice-card-horizontal
     A compact product choice in a list: 160px 16:9 image left, name and caption, the trailing text (price) bottom left
     and the checkbox bottom right. -->
<!-- COMPONENT: choice-card-radio
     A text option in a bordered container: payment, delivery or assembly method. Label, hint, an optional logo top right
     and an optional trailing line (price, delivery time). The first is selected, the last disabled. -->
<!-- COMPONENT: choice-card-illustration
     The configurator draws its own illustration (board direction, number of posts) instead of a photo: the container with
     its media slot, 16:9 at rounded-2 inside the padding. The first card is selected. -->
<!-- COMPONENT: choice-card-invalid
     Not in Figma; kept from the configurator. A required group the shopper skipped: aria-invalid on every input gives the
     cards a red border; the error under the group names the fix and every input points at it with aria-describedby. -->
<!-- COMPONENT: choice-card-disabled
     An option the configuration can't use: the input is disabled and the whole card drops to 50%. The second card is disabled. -->
```

### components/content-block.html

```html
<!-- SHEET: content-block
     Use: DESIGN.md → Components → Content patterns.
     Theme classes: none.
     Prototype-only classes (tools/design-sync/components/content-block.css): content-block, content-block-body, content-block-title,
     content-block-media, image-placeholder; from tools/design-sync/components/button.css: button, button-primary, button-secondary.
     The actions are the Figma buttons (button.html#button-pair, Size=M), not the theme's .btn.
     The box is its own size container: side by side from 40rem of box width, stacked under it. Stacked (a phone) the
     photo is 16:9; side by side it fills its half (size-full object-cover), at least min-h-72. The title is 24px in a
     narrow box and 28px from 30rem; the padding grows from 24px to 48px (48rem) and 80px (64rem). -->
<!-- COMPONENT: content-block
     The one block that needs emphasis, with an image: text left, photo flush to the right edge. -->
<!-- COMPONENT: content-block-image-left
     The same box with the photo flush to the left edge; on phones the photo comes first. -->
```

### components/content-card.html

```html
<!-- SHEET: content-card
     Use: DESIGN.md → Components → Content patterns.
     Theme classes: none.
     Prototype-only classes (tools/design-sync/components/content-card.css; image-placeholder from components.css): content-card,
     content-card-text, content-card-title, content-card-copy, content-card-link, content-card-stacked, content-card-stacked-media,
     content-card-stacked-body, content-card-thumb, content-card-thumb-body, content-card-thumb-media, image-placeholder.
     Source: Figma Tuinmaximaal Design System → 02 Components → Cards (ui_card_a 3238:3097, ui_card_b 3238:3347). Both sets
     have one property, breakpoint (xs 376px, sm 640px, lg 1024px wide); the sheet follows them with a container query on the
     card. Figma wins over the theme's .btn-tertiary for the link (Bold 15/22 olive and a 20px arrow, not semibold 16px green).
     The link's ::after stretches over the card, so the whole card is the hit area; keep other links out of it.
     A live photo replaces the .image-placeholder div with <img src="…" alt="">. -->
<!-- COMPONENT: content-card-stacked
     A card that leads with a photo: a theme, a collection or an inspiration story, in a row of two or three.
     The photo is 16:9; title, copy and the link with the arrow below it. -->
<!-- COMPONENT: content-card-stacked-row
     Stacked cards side by side: one column, two from md, three from lg. Each card stays one link. -->
<!-- COMPONENT: content-card-thumb
     A text-led card with a small square photo top right: a guide, a service or a related page.
     16px padding and gap; the thumbnail is 96px in a card under 24rem (a phone), 124px from 24rem and 150px from 30rem of
     card width (Figma xs keeps 124px, which leaves the text a 170px column on a phone); the link sits at the bottom. -->
```

### components/dropdown.html

```html
<!-- SHEET: dropdown
     Use: DESIGN.md → Components → Forms.
     Theme classes: none.
     Prototype-only classes (tools/design-sync/components/dropdown.css; input-field, input-field-label, input-field-box,
     input-field-chevron, input-field-icon from form.css, image-placeholder from components.css): dropdown, dropdown-button,
     dropdown-value, dropdown-trailing, dropdown-image, dropdown-list, dropdown-item, dropdown-item-name, dropdown-item-trailing,
     input-field, input-field-label, input-field-box, input-field-chevron, input-field-icon, image-placeholder.
     Source: Figma Tuinmaximaal Design System → 02 Components → Dropdowns (Dropdown (open) 1343:44817, Dropdown list
     1343:42718, Dropdown list item 1343:42177, Dropdown button 1343:22101). Figma wins over DESIGN.md's shadow-arrow for
     dropdowns: the list uses shadow-lg.
     The plain select is form.html#form-select. The button is a <summary>, the list a radio group: it opens and selects without a
     script; a script writes the chosen option into the button and closes the <details>.
     Item states: hover and selected get the container fill (bg-container), selected a semibold name, disabled 50%. Keyboard focus on an item
     adds a grey outline (not in Figma). Error, warning and success on the button work as on form.html's fields. -->
<!-- COMPONENT: dropdown-open
     Open: the button's border darkens and the chevron points up; the list sits 4px below, white, rounded-2, 8px padding.
     The fourth option is selected, the eighth out of stock. -->
<!-- COMPONENT: dropdown-closed
     Closed, with a 24px leading image (rounded-0.5) and a trailing note. Hover darkens the border; focus adds the grey ring. -->
<!-- COMPONENT: dropdown-list-images
     List items with a 24px leading image (colours, materials): 44px high. -->
<!-- COMPONENT: dropdown-list-icons
     List items with a 24px grey leading icon and a trailing note. -->
```

### components/faq.html

```html
<!-- SHEET: faq
     Use: DESIGN.md → Components → Content patterns.
     Theme classes: none.
     Prototype-only classes (tools/design-sync/components/accordion.css): accordion, accordion-summary, accordion-title, accordion-toggle,
     accordion-toggle-bar, accordion-content.
     Source: Figma Tuinmaximaal Design System → 02 Components → Accordion (2255:4447; rows 642:7370 closed, 642:7411 open).
     No JS: each row is a <details>, built from the accordion sheet (components/accordion.html); hover and focus are described there. -->
<!-- COMPONENT: faq-list
     Below the grid or the product sections, on white: one outlined row per question, gap-2. All rows start closed. -->
<!-- COMPONENT: faq-item-open
     One row, open (the open attribute): the minus toggle and the answer under the question. -->
```

### components/filter-drawer.html

```html
<!-- SHEET: filter-drawer
     Use: DESIGN.md → Components → Filters, and Elevation & Depth → Category grid.
     Theme classes: sidebar-main, block-filter, filter-sheet, block-title, filter-content, filter-option, filter-options-title, title,
     filter-options-content, items, item, amshopby-link-selected, filter-row, label, am-filter-state, filter-actions,
     am_shopby_apply_filters, am-show-button, amshopby-button, filter-bar, filter-bar-button, filter-bar-label,
     filter-bar-label-short, heading-5. Amasty's script hooks without CSS
     (am-filter, filter-current, amshopby-remove-item, filter-value, block-actions, block-content) are left out.
     Prototype-only classes (tools/design-sync/components/filter-drawer.css): filter-drawer-demo (the sheet's box for the fixed drawer);
     from tools/design-sync/components/button.css: button, button-primary, button-secondary.
     Source: theme on main (PRs 195 and 196, slimmed in 206 and 207): Amasty_ShopbyHyvaCompatibility/templates/layer/view.phtml,
     Amasty_Shopby/templates/layer/state.phtml, Amasty_Shopby/templates/navigation/apply_button.phtml,
     Magento_Catalog/templates/product/list/toolbar/filter-button.phtml, theme/components/category.css, components/forms.css (.filter-row);
     the option row is Amasty's layer/filter/default.phtml (the theme copy went in PR 207); labels from the theme's nl_NL.csv. The bar's button and the footer's primary are the Figma buttons (button.html, Size=M), not
     the theme's .btn; the footer button drops amshopby-button, whose theme rule (.sidebar-main .amshopby-button: py-3, 15px)
     would override the Figma size.
     Template utilities that category.css overrides (Hyvä's card, p-2, shadow-lg, fixed, border-container …) are left out:
     on this sheet category.css sits in a layer below the utilities, so they would win. The theme's .card gives a group
     its p-4 and isn't in theme.css; the group carries p-4 instead.
     Keyboard focus on a checkbox is the 2px green outline from forms.css, never on a tap. -->
<!-- COMPONENT: filter-drawer-bar
     Mobile only (md:hidden): sticky under the fixed header, at the top of the product list. The result count left, the drawer's
     button right. Below a 324px bar the label shortens to "Filteren" by a container query. -->
<!-- COMPONENT: filter-drawer-group
     An open filter group: an outlined box (light grey, rounded-lg), one per filter, the same in the drawer and the desktop sidebar.
     Each option is a .filter-row: a 24px checkbox and the label; a selected option is ticked and bold. No counts. -->
<!-- COMPONENT: filter-drawer-chips
     Active filters: a plain block (bold heading, no box, no chevron). Each chip is a 32px green-bordered pill and the whole pill
     is the remove link. "Alle filters wissen" sits under the chips on desktop; in the drawer it moves to the footer. -->
<!-- COMPONENT: filter-drawer-sheet
     The open drawer. Below md a bottom sheet: rounded top over a dark backdrop that closes it, a "Filteren & sorteren" header
     with ✕, the active filters and the groups scrolling, the footer fixed at the bottom. From md the same markup is the
     sidebar: no header, no footer. The live drawer adds filters-opened (stacking, the page's scroll lock, the open
     animation); it's left off here so the sheet stays scrollable. The sort select (moved in by Amasty) isn't shown. -->
<!-- COMPONENT: filter-drawer-footer-count
     The drawer's footer (mobile only, md:hidden): "Alle filters wissen" beside the one primary, which shows the live count
     ("Bekijk 1 resultaat" for one; 24 stands in for the count, as a placeholder would overflow the button) and only closes the drawer; the filters already apply on each tick. -->
<!-- COMPONENT: filter-drawer-footer-empty
     A selection with 0 results: the button is disabled and reads "Geen resultaten"; the chips and "Alle filters wissen" keep working. -->
<!-- COMPONENT: filter-drawer-footer-error
     A failed count request: the spinner stops and the button reads "Opnieuw proberen", which retries the latest selection. -->
```

### components/filter-pills.html

```html
<!-- SHEET: filter-pills
     Use: DESIGN.md → Components → Content patterns.
     Theme classes: blog-filter (theme/components/blog.css, which the sync doesn't compile: copied as is into the partial).
     Prototype-only classes (tools/design-sync/components/filter-pills.css): blog-filter.
     Source: the theme's Blog category navigation on main (Magefan_Blog/templates/category/navigation.phtml, theme/components/blog.css):
     secondary-button pills, rounded-1, the current filter filled through aria-current="page", "Alle" first.
     Each pill is a link to its category page; exactly one carries aria-current="page" ("Alle" on the unfiltered overview). -->
<!-- COMPONENT: filter-pills-blog-intro
     The Blog overview's beige intro: the page title and the filters in one band, the Post cards below on white. -->
```

### components/form.html

```html
<!-- SHEET: form
     Use: DESIGN.md → Components → Forms.
     Theme classes: heading-6.
     Prototype-only classes (tools/design-sync/components/form.css): input-field, input-field-label, input-field-required,
     input-field-info, input-field-hint, input-field-box, input-field-box-textarea, input-field-box-prefixed, input-field-control,
     input-field-icon, input-field-status, input-field-chevron, input-field-prefix, input-field-inset, input-field-addon,
     input-field-error, input-field-warning, input-field-success, check-radio, check-radio-sm, check-radio-lg, check-radio-circle,
     check-field, check-field-sm, check-field-lg, check-field-text, check-field-label, check-field-hint; from
     tools/design-sync/components/button.css: button, button-primary (the fieldset's submit, Size=M).
     Source: Figma Tuinmaximaal Design System → 02 Components → Input (Input field 1331:14308, Textarea input field 1333:20196),
     Checkboxes and radiobuttons (Base/_CheckRadio 1412:30587, Checkbox 1420:30806, Radiobutton 1420:31898, Checkcircle 1420:32473)
     and Dropdowns (Dropdown button 1343:22101). Figma wins over the theme's .field, .form-input, .form-select, .form-textarea and
     .field.choice: 15/22 field text, a grey 4px focus ring, Warning feedback, a triangle error icon, plain hint text with no icon,
     a #E3E3E3 choice border and the grey focus ring on choices.
     Every input has a label with a matching for/id; ids in a copied block must stay unique on the page.
     Hover, focus and active are CSS states, not blocks: hover and active darken the border to #636363, focus adds the 4px ring
     (grey, or the status colour at 20% on a field with feedback). -->
<!-- COMPONENT: form-field-filled
     The same box with an entered value: green text at 90%. -->
<!-- COMPONENT: form-field-error
     .input-field-error: red border, the red triangle in the field, the message in red under it. aria-invalid and
     aria-describedby tie the message to the input; the message names the fix. Focus draws a red ring at 20%. -->
<!-- COMPONENT: form-field-warning
     .input-field-warning: the value is accepted but worth a second look. Orange border, the orange alert circle, the note
     in orange under the field. A plain hint is form-field's grey hint, not this. -->
<!-- COMPONENT: form-field-success
     .input-field-success: a field that passed validation. Green border, the green check circle, the note in green. -->
<!-- COMPONENT: form-field-disabled
     The whole field at 50%, label and hint included. A dimmed hint fails contrast, so a disabled field drops its hint. -->
<!-- COMPONENT: form-field-required
     Not in -->
<!-- COMPONENT: form-field-icons
     A leading icon (24px grey) says what goes in; the trailing help icon (20px info blue) and the label's info button
     open an explanation. Both icons are optional; use them only when they help. -->
<!-- COMPONENT: form-field-prefix
     Leading text: a fixed start the shopper doesn't type (https://, €). The input part carries the feedback border. -->
<!-- COMPONENT: form-select
     A native select in the dropdown box: value 15/22 green, grey chevron 20px. The first option asks the question.
     Error, warning and success work as on form-field (border and hint colour; no status icon in a dropdown).
     The open list with images, icons or trailing text: components/dropdown.html. -->
<!-- COMPONENT: form-textarea
     A 160px box. Feedback works as on form-field, without an icon. -->
<!-- COMPONENT: form-checkbox
     M (20px), the default: unchecked, checked, with a hint, disabled unchecked, disabled checked. The label is 14/20
     medium, semibold once checked. Indeterminate is not in -->
<!-- COMPONENT: form-checkbox-sizes
     S (16px, 8px gap) for dense lists such as filters, L (24px, 15/22 label) for a single consent line. Unchecked, then checked. -->
<!-- COMPONENT: form-checkbox-info
     An info button after the label opens an explanation. A button can't sit inside a label, so the row is a div and
     the label points at the input with for/id. -->
<!-- COMPONENT: form-radio
     One choice from a few: a fieldset with a legend. M radios with the green dot; the last option is disabled. -->
<!-- COMPONENT: form-radio-sizes
     S and L radios, checked and unchecked; a disabled checked radio keeps a pale dot. -->
<!-- COMPONENT: form-check-circle
     A checkbox drawn round with a check: for picking several items in a visual list (extras, colours). It is a checkbox,
     so it toggles on its own; never use it for one-of-many. -->
<!-- COMPONENT: form-fieldset
     A short form: one fieldset with a legend, fields at gap-4, one primary action. Cap the width at a reading column. -->
```

### components/image-tile.html

```html
<!-- SHEET: image-tile
     Use: DESIGN.md → Components → Content patterns.
     Theme classes: none.
     Prototype-only classes (tools/design-sync/components/image-tile.css; promo-price* from price-box.css, image-placeholder from components.css): image-tile, image-tile-media, image-tile-content, image-tile-body, image-tile-title,
     promo-price, promo-price-from, promo-price-amount, image-placeholder; from tools/design-sync/components/button.css: button,
     button-primary.
     Source: the homepage's category entries; the price chip is the theme's promo-banner label (24px amount, py-1.5).
     The action is the Figma primary button (button.html#button-primary, Size=M), not the theme's .btn.
     A live photo replaces the .image-placeholder div with <img src="…" alt="…">; the scrim stays. -->
<!-- COMPONENT: image-tile
     Heading, price chip at the image-tile size, one primary action bottom left. -->
<!-- COMPONENT: image-tile-plain
     A tile without a price ("Losse onderdelen", "Zelf monteren of via partner?") keeps the heading and the action. -->
<!-- COMPONENT: image-tile-intro
     Two (or six) tiles in the intro: the focal point of a home or category page. -->
```

### components/info-disclosure.html

```html
<!-- SHEET: info-disclosure
     Use: DESIGN.md → Components → Product page.
     Theme classes: none on main.
     Prototype-only classes (tools/design-sync/components/info-disclosure.css): info-toggle, disclosure, price-info, buy-box-copy
     (all from PR #277).
     Source: PR #277 (feature/249-pdp-buy-box): product-info.phtml (the price info) and Valantic_Catalog delivery.phtml (the
     delivery cost), styled by product-page.css. Alpine toggles aria-expanded on the button and data-open on the panel; the
     blocks below show each state as static markup.
     The button sits right after the text it explains, and the panel opens in place under that line: no popover, no tooltip.
     The panel's text is a CMS block (price info: product_buy_box_price_info, plus …_configurator on a configurator product). -->
<!-- COMPONENT: info-disclosure
     Closed: the 32px (i) button after a label, the panel collapsed (it stays in the DOM, hidden). Label and button are
     one group, so the button never wraps onto a line of its own; it centres on the label's first line. -->
<!-- COMPONENT: info-disclosure-open
     Open: the button turns green with aria-expanded="true", and the panel has data-open. -->
<!-- COMPONENT: info-disclosure-table
     Open, with a table in the CMS text: the delivery row's "Wat kost bezorgen?" (24px button inside a 16px line). -->
```

### components/link-card.html

```html
<!-- SHEET: link-card
     Use: DESIGN.md → Components → Content patterns.
     Theme classes: container.
     Prototype-only classes (tools/design-sync/components/link-card.css): intro-link-card, intro-link-card-body, intro-link-card-title,
     intro-link-card-link, intro-link-card-media, upsell-link-card, upsell-link-card-body, upsell-link-card-link,
     upsell-link-card-text, upsell-link-card-media, upsell-link-card-drawing, upsell-link-card-on-surface, upsell-link-card-pair,
     image-placeholder.
     Source: Figma Tuinmaximaal Design System → 02 Components → Cards (ui_card_c_upsell 6838:38528, ui_card_c_upsell-on-surface
     6842:32723; property breakpoint xs 376px, sm 640px, lg 1024px wide, followed with a container query on the card).
     Figma's card has no arrow after the title and a #E3E3E3 (tmx-neutral-lightGrey) outline. Figma shows no states: hover
     (darker border, underlined title, photo zoom), pressed, the focus outline and the line-drawing variant come from the
     accepted PDP prototype.
     The intro link card has no Figma component: it is the theme's image-text content type (content-types/image-text-content.css:
     sand contentBlock border, 138px photo from sm, min-h-33). DESIGN.md wins over the theme's 1px all-round border and its
     #8BA407 resting link colour (2.7:1 on beige: hover only).
     The card's link's ::after stretches over the card, so the whole card is the hit area; keep other links out of it. -->
<!-- COMPONENT: link-card-intro
     One intro link card: beige, sand border on three sides, photo flush right. Only inside the beige intro. -->
<!-- COMPONENT: link-card-intro-row
     The beige intro band (full width, content contained) with the H1, the intro text and the link cards, three in a row from lg. -->
<!-- COMPONENT: link-card-upsell
     One upsell link card to a related page or offer (samplepakket, showroom, vergunning, inmeethulp, montagepartner) inside
     the section it belongs to, on white: a 1px light-grey outline, text left, a 140px photo flush right at full card height,
     at least 108px tall. The olive title is the link; its ::after covers the card. 16px padding and a 14/20 title; from 30rem
     of card width 20px and 15/22. Hover darkens the border, underlines the title and zooms the photo; pressed fills the card.
     The card fills its column; max-w-xl keeps it at most 36rem, as DESIGN.md asks (never full width). -->
<!-- COMPONENT: link-card-upsell-drawing
     The same card with a line drawing instead of a photo (vergunning, inmeethulp): contained on white with 8px padding.
     Not in Figma (v14 PDP); the card itself is ui_card_c_upsell (6838:38528). -->
<!-- COMPONENT: link-card-upsell-on-surface
     The upsell link card on a beige or sand band: white without an outline, the change of surface separates it. -->
<!-- COMPONENT: link-card-upsell-pair
     Two upsell link cards side by side, each at most 36rem and left aligned; they stack without a breakpoint once a card
     would drop under 22rem. -->
```

### components/list.html

```html
<!-- SHEET: list
     Use: DESIGN.md → Components → Lists.
     Theme classes: list-usps, list-base, list-text.
     Prototype-only classes (tools/design-sync/components/list.css): list-points, list-points-plus, list-points-minus.
     Source: the theme's list styles (ul.list-usps, ul.list-base in typography); markers are the theme's ::before, never an inline icon. -->
<!-- COMPONENT: list-usps
     USPs and selling points: a #809700 check-circle marker, gap-2, 14px. -->
<!-- COMPONENT: list-base
     What is included ("Altijd meegeleverd"): dash markers, gap-1, 14px. -->
<!-- COMPONENT: list-plus-minus
     Plus and minus points: a "+" and a "−" icon, not a check. Pluses first, in one list or two side by side. -->
```

### components/message.html

```html
<!-- SHEET: message
     Use: DESIGN.md → Components → Messages.
     Theme classes: none.
     Prototype-only classes (tools/design-sync/components/message.css): alert, alert-info, alert-success, alert-warning, alert-error,
     alert-outline.
     Source: Figma Tuinmaximaal Design System → 02 Components → Alerts (6814:5244: Style=Neutral, Info, Success, Warning, Error and
     Default × Variant=Color, Outline). Figma wins over the theme's .message (messages.css): p-4 not p-3, gap-3 not gap-2, a 20px line
     not 21px, text at 90% opacity, no mb-2, Figma's Remix line icons (the sheet draws MingCute fill; see Theme notes → Icons), a #f9fafb neutral tint not #f5f5f5,
     and an Outline variant with a 1px light-grey border. Emphasis inside the text is font-semibold (Figma's Demi Bold).
     Color is the default; Outline is the quieter one, for a message inside a white card or next to another tinted block.
     Figma has no title, action button or close button: a link inside the text is the only action (message-with-link). -->
<!-- COMPONENT: message-info
     Information the shopper should know before going on: blue tint, blue (i). -->
<!-- COMPONENT: message-success
     Confirms an action went through: green tint, green check. -->
<!-- COMPONENT: message-warning
     Something needs a look but does not block: amber tint, amber triangle. -->
<!-- COMPONENT: message-error
     Something blocks the next step: red tint, red (!). role="alert" only for an error that appears after an action; a static error can stay role="status". -->
<!-- COMPONENT: message-info-outline
     Outline: white with a light-grey border and grey text; the icon keeps its info colour. -->
<!-- COMPONENT: message-success-outline
     Outline: white with a light-grey border and grey text; the icon keeps its success colour. -->
<!-- COMPONENT: message-warning-outline
     Outline: white with a light-grey border and grey text; the icon keeps its warning colour. -->
<!-- COMPONENT: message-error-outline
     Outline: white with a light-grey border and grey text; the icon keeps its error colour. -->
<!-- COMPONENT: message-with-link
     Inline text with a semibold value and an underlined follow-up link: here the configurator's height warning. -->
```

### components/modal.html

```html
<!-- SHEET: modal
     Use: DESIGN.md → Components → Overlays.
     Theme classes: none.
     Prototype-only classes (tools/design-sync/components/modal.css): modal-backdrop, modal, modal-body, modal-icon, modal-message,
     modal-title, modal-text, modal-actions; from tools/design-sync/components/button.css: button, button-primary, button-secondary.
     Source: Figma Tuinmaximaal Design System → 02 Components → Modals (ui_modal 1495:12618: Breakpoint=lg 1495:12615,
     Breakpoint=sm 1495:12617, Breakpoint=xs 1495:12616). Figma wins over DESIGN.md's shadow-arrow for overlays: the box carries
     Figma's Shadow/xl (shadow-xl). Figma's slate-800 title and slate-600 text have no theme token: tmx-primary-black and
     tmx-neutral-grey stand in. Figma has no close button: the two actions close the modal, and Escape does too.
     The actions are the Figma buttons (button.html, Size=M secondary and primary), not the theme's .btn.
     One responsive modal: the backdrop is a query container, so the layout follows Figma's breakpoints by its width
     (xs: stacked full-width actions; sm, from 672px: centred, two equal actions; lg, from 1024px: icon left, actions right).
     Shown statically: in a page the backdrop is a <dialog> opened with showModal() (its ::backdrop dims the page) or a fixed
     inset-0 layer; here it is a relative box so it stays in the gallery.
     Ids in a copied block must stay unique on the page. -->
<!-- COMPONENT: modal
     A short confirmation or warning that needs a decision before the visitor goes on: warning icon, title, one or two lines,
     a secondary and a main action. Never for content that fits in the page. -->
```

### components/pagination.html

```html
<!-- SHEET: pagination
     Use: DESIGN.md → Components → Navigation.
     Theme classes: none.
     Prototype-only classes (tools/design-sync/components/pagination.css): pagination, pagination-nav, pagination-list,
     pagination-count, pagination-page, pagination-arrow, pagination-limiter, pagination-limiter-field,
     pagination-limiter-select, pagination-limiter-icon.
     Source: Figma Tuinmaximaal Design System → 02 Components → Pagination (ui_pagination 1495:7515). Figma wins over the
     theme's pager (bg-pager, a solid lighterGreen current page): Figma's current page is lighterGreenSubtle with a 2px
     lighterGreen border and green text; the other pages and the arrows are outlined light grey with grey bold numbers.
     Breakpoints are Figma's: xs below 640px, sm from 640px, lg from 1024px. -->
<!-- COMPONENT: pagination
     Under a product or blog list on its first page: the previous arrow is disabled (50%), the pages run 1, 2, 3, …, last.
     xs drops page 3. Below lg the buttons sit centred over the count and the limiter; from lg the count is left, the
     buttons centred and the limiter right. Figma defines no hover; focus is the green 2px outline. -->
<!-- COMPONENT: pagination-middle
     On a later page: both arrows active, the current page first and the next ones after it (4, 5, 6, 7, 8); xs drops the last. -->
<!-- COMPONENT: pagination-buttons
     Only the buttons, without the count and the limiter (a blog list): Figma's showItemCount off. -->
```

### components/popup.html

```html
<!-- SHEET: popup
     Use: DESIGN.md → Components → Overlays.
     Theme classes: none.
     Prototype-only classes (tools/design-sync/components/popup.css; image-placeholder from components.css): popup-backdrop, popup,
     popup-media, popup-content, popup-message, popup-title, popup-text, popup-actions, popup-close, image-placeholder; from
     tools/design-sync/components/form.css: input-field, input-field-box, input-field-control; from
     tools/design-sync/components/button.css: button, button-primary.
     Source: Figma Tuinmaximaal Design System → 02 Components → Pop-Ups (ui_pop-up_a_image 1495:13634: Breakpoint=lg 1495:13628,
     Breakpoint=sm 1495:13631). Figma wins over DESIGN.md's shadow-arrow for overlays: the box carries Figma's Shadow/xl
     (shadow-xl). Figma's 30/36 title has no theme token: text-7 (28px) with leading-9 stands in; its slate-800 title and
     slate-600 text: tmx-primary-black and tmx-neutral-grey. The e-mail field and the action are the Figma input field
     (form.html#form-field) and primary button (button.html#button-primary, Size=M), not the theme's .form-input and .btn.
     One responsive pop-up with a photo: the backdrop is a query
     container, so the layout follows Figma's breakpoints by its width (sm: photo on top, centred text, full-width action;
     lg, from 1024px: photo left, text left, action right). Figma has no xs: below 640px the sm layout fills the width.
     Shown statically: in a page the backdrop is a <dialog> opened with showModal() or a fixed inset-0 layer; here it is a
     relative box so it stays in the gallery.
     A live photo replaces the .image-placeholder div with <img src="…" alt="">. Ids in a copied block must stay unique on the page. -->
<!-- COMPONENT: popup-image
     An unasked-for offer, such as the newsletter sign-up: photo, title, one line, one field and one action, and the orange
     close button top right. -->
```

### components/price-box.html

```html
<!-- SHEET: price-box
     Use: DESIGN.md → Components → Price box.
     Theme classes: price-box, special-price, old-price, price-container, price, price-label,
     final-price, product-info-main, buy-box-wrapper.
     Prototype-only classes (tools/design-sync/components/price-box.css): promo-price, promo-price-from, promo-price-amount, promo-price-old;
     buy-box and the price-row rules on .buy-box (from PR #277); from
     tools/design-sync/components/info-disclosure.css: info-toggle, disclosure, price-info, buy-box-copy.
     Source: the theme's product-prices.css; the tile markup is Magento_Catalog product/price/final_price.phtml; the buy box's
     price row is PR #277 (feature/249-pdp-buy-box): product-info.phtml's price group around product/view/price.phtml, inside
     product-detail-page.phtml's .buy-box-wrapper, with product-page.css and the 24px chip from its product-prices.css. The
     promo chip is the theme's promo-banner label. -->
<!-- COMPONENT: price-box-tile
     The product tile's price: 16px weight 900 on the orange chip. -->
<!-- COMPONENT: price-box-tile-old
     A product tile on sale: the struck old price (16px medium) shows before the chip; .special-price comes first in the
     markup and the theme reorders it. flex-wrap lets the chip drop under the old price in a narrow tile. -->
<!-- COMPONENT: price-box-promo
     The image tile and the promo labels (main banner, promo banner, content slider): "vanaf" plus a 24px amount. -->
<!-- COMPONENT: price-box-promo-old
     A promo label on sale: the struck old price sits flat before the chip, in the text colour around it
     (white on the image tile's scrim, green elsewhere). -->
<!-- COMPONENT: price-box-buy-box
     The product page's price row, right under the H1: the page's largest chip (24px), "Incl. btw" and the (i) button whose
     panel says what the price includes (`@components/info-disclosure.html#info-disclosure`). No shipping line: on the PDP delivery cost comes
     from the postcode check in the delivery row. The theme sizes the chip through .product-info-main .buy-box-wrapper, so keep
     the wrappers; .buy-box holds the H1, this row, the sibling switcher, the actions and the rows (`@pages/pdp.html#pdp-buy-box`). -->
<!-- COMPONENT: price-box-buy-box-old
     The price row on sale: "Vanaf" over the struck old price (16px semibold green, 20px from md), then the chip, the label
     and the (i) button. "Incl. btw" and the (i) stay together and wrap below the chip as one group. -->
```

### components/product-tile.html

```html
<!-- SHEET: product-tile
     Use: DESIGN.md → Components → Product tile.
     Theme classes: product-tile, product-tile-info, product-tile-name, and the tile price from
     @components/price-box.html#price-box-tile (price-box, special-price, old-price, price-container, price, price-label).
     Prototype-only classes (tools/design-sync/components/product-tile.css): product-tile-borderless, product-tile-usps, product-tile-usp,
     image-placeholder; from tools/design-sync/components/button.css: button, button-primary.
     Source: Magento_Catalog product/list/item.phtml (the sync names its classes product-tile*). The theme's outer div plus inner link is one a.product-tile here; its slider button is item.phtml's
     .view-product, shown in related-product sliders only; it is the Figma primary button (button.html, Size=M), not the
     theme's .btn.
     A live photo replaces the .image-placeholder div with <img class="aspect-video w-full object-cover" src="…" alt="">. -->
<!-- COMPONENT: product-tile
     A tile on white: the 1px light-grey outline, a 16:9 image, the name, up to three USPs and the tile price.
     Tiles sit in a grid; max-w-sm only keeps this lone example at tile width. -->
<!-- COMPONENT: product-tile-long-name
     Names wrap and clamp at 3 lines (long German and French strings); a sale shows the struck old price before the chip. -->
<!-- COMPONENT: product-tile-slider
     Related-product sliders: the tile gets a full-width primary button. It is part of the link, so it is a span, not a
     nested button. -->
<!-- COMPONENT: product-tile-grid
     The category grid on white: outlined tiles, one column, two from sm, four from lg (three beside a filter column).
     Tiles stretch to the tallest in the row, so the prices line up. -->
<!-- COMPONENT: product-tile-band
     Tiles on a full-width beige (or sand: bg-tmx-secondary-sand) band: white cards without a border, the change of
     surface separates them. The band is a colour only; on a page its content sits in the container. -->
```

### components/quote.html

```html
<!-- SHEET: quote
     Use: DESIGN.md → Components → Content patterns.
     Theme classes: heading-2.
     Prototype-only classes (tools/design-sync/components/quote.css): quote, quote-text, quote-cite.
     Source: DESIGN.md → Content patterns → Quote and Elevation & Depth → The box decision (the quote is the boxed emphasis,
     the running text beside it has no box); no theme component or signed-off prototype has one yet. -->
```

### components/read-more.html

```html
<!-- SHEET: read-more
     Use: DESIGN.md → Components → Content patterns.
     Theme classes: bg-gradient-showMore (inside .read-more-fade).
     Prototype-only classes (tools/design-sync/components/read-more.css): read-more, read-more-body, read-more-fade,
     read-more-toggle, read-more-more, read-more-less, read-more-chevron; from tools/design-sync/components/button.css: button,
     button-transparent.
     Source: the theme's product sections (product-sections.phtml: bg-gradient-showMore over the clamped section, "Toon meer" / "Toon minder")
     and the SEO block (seo.css). The theme toggles with Alpine; this sheet uses <details> and needs no JS. DESIGN.md wins over the
     SEO block's dark 14px link: the toggle is a button with a chevron after the label: the Figma Transparent button (button.html#button-transparent,
     Size=M), which replaces the theme's link-like .btn-tertiary.
     The summary comes first in the markup (HTML requires it) and is placed below the body by CSS. Browsers without ::details-content
     (before 2025) show only the button while closed and the full text once open. One fade per block; never two expanders in a row.
     A long spec list is not built here: it lives in components/table.html → spec-list. -->
<!-- COMPONENT: read-more-text
     Long running text: the SEO text under a category grid, a product description. Clamped with the fade over the last lines. -->
```

### components/review-card.html

```html
<!-- SHEET: review-card
     Use: DESIGN.md → Components → Content patterns.
     Theme classes: none.
     Prototype-only classes (tools/design-sync/components/review-card.css): review-summary, review-summary-rating, review-summary-score, review-stars,
     review-stars-1 … review-stars-4-5, review-card, review-card-title, review-card-text, review-card-author.
     Source: DESIGN.md → Content patterns → Review cards and The box decision; the theme has no review card (Hyvä's
     .rating-summary is only a yellow star row, so the stars here are green: Tailwind's other hues stay out).
     Stars: .review-stars is an empty span drawn by CSS, five full stars; a modifier fills fewer in half steps
     (review-stars-4-5, review-stars-4, … review-stars-1). Round the rating to the nearest half and keep the label exact. -->
<!-- COMPONENT: review-summary
     The rating summary pill: the shop score above the review cards. -->
<!-- COMPONENT: review-card
     One review: an outlined white card on white. -->
<!-- COMPONENT: review-card-partial
     A rating under five: the modifier greys out the rest of the row (here 4.5). -->
<!-- COMPONENT: review-card-row
     The summary pill above outlined cards on white: one column, two from md, three from lg. -->
```

### components/section-nav.html

```html
<!-- SHEET: section-nav
     Use: DESIGN.md → Components → Product page.
     Theme classes: container.
     Prototype-only classes (tools/design-sync/components/section-nav.css): section-nav, section-nav-track, section-nav-link.
     Source: the accepted PDP prototype. The theme has no section nav yet. -->
<!-- COMPONENT: section-nav
     The first thing below the intro: white, sticky at the top, anchors only (no name, price or button). The labels are
     grey 14px semibold and left aligned; the section in view is green with a 3px green underline (aria-current="true",
     set by a scroll spy: the last section whose top has passed 35% of the viewport, none while the intro is in view).
     On phones the row scrolls sideways under a fade at both edges, and the scroll spy keeps the active link in view.
     Each section carries the anchor's id; drop the link of a section the product doesn't have. -->
```

### components/shell.html

```html
<!-- SHEET: shell
     Use: DESIGN.md → Components → Shell.
     Theme classes: container, paragraph-sm, and the shell colour tokens bg-header, bg-header-logo, border-logo, bg-header-search,
     bg-header-cartCount, bg-header-login-loggedOut, bg-header-login-loggedIn, bg-menu, text-menu, bg-menu-mobile,
     bg-usps, bg-usps-mobile, bg-header-mobileSearch, bg-footer.
     Prototype-only classes (tools/design-sync/components/shell.css): shell-menu-item, shell-menu-item-label, shell-menu-panel,
     shell-menu-group-title, shell-menu-link, shell-menu-link-subtitle, shell-menu-tile, shell-menu-tile-media, shell-menu-tile-title,
     shell-menu-tile-text, shell-menu-scrim, shell-drawer, shell-drawer-header, shell-drawer-action, shell-drawer-bar,
     shell-drawer-title, shell-drawer-body, shell-drawer-row, shell-drawer-row-subtitle, shell-drawer-tile, shell-drawer-tile-title,
     shell-menu-legacy-item, shell-menu-legacy-link, shell-menu-legacy-toggle (the theme writes these as template utilities);
     image-placeholder (shared), as the logo's stand-in in this sheet only; from tools/design-sync/components/form.css:
     input-field, input-field-box, input-field-control, input-field-icon; from tools/design-sync/components/breadcrumbs.css:
     breadcrumbs, breadcrumbs-row, breadcrumbs-trail, breadcrumbs-list, breadcrumbs-link, breadcrumbs-separator, breadcrumbs-current.
     Source: the menus after the theme's header/mega-menu/desktop.phtml and mobile.phtml (header.phtml renders them when the store has a mega menu tree) and, for shell-menu-legacy, header/menu/desktop.phtml; the drawer's hairlines are light grey. The mobile search is the Figma input field (form.html#form-field-icons) and the
     breadcrumbs are breadcrumbs.html#breadcrumbs, not the theme's form input and brown-on-beige bar. The other blocks after assets/page-shell.html, from the
     theme's header.phtml, customer-menu.phtml and footer.css; page-shell.html carries shell-menu closed.
     In a prototype the blocks replace the skeleton's page-frame <header> in this order: shell-header, shell-menu, shell-usp-bar,
     shell-mobile-search, shell-breadcrumbs, then <main>, then shell-footer. The grey logo box stands in for LOGO_SVG, which the build
     fills with assets/logo.svg at h-11 w-auto; never hand-build the logo. -->
<!-- COMPONENT: shell-header
     Green, h-15 with the logo at h-11 at every breakpoint. From lg the logo hangs as a tab over the menu below it,
     so shell-menu always follows. Logged in: swap bg-header-login-loggedOut for bg-header-login-loggedIn. -->
<!-- COMPONENT: shell-menu
     The desktop mega menu: a sand strip of button items, shown here with "Veranda" open. Hover, the open item and the pressed
     item (green/10) get the light green box on the label, never orange; the open item's white caret points into the panel.
     The panel is white: four columns of link groups, up to two of them 16:9 tiles. The scrim dims the page (black/20) and
     closes the menu on click. The gallery gives the fixed scrim its own preview area. The outer z-30 div stands in for the
     header's stacking context: keep it, or the scrim covers the strip. Closed: aria-expanded="false" everywhere, and drop
     the panel and the scrim. -->
<!-- COMPONENT: shell-menu-mobile
     Below lg: the mega menu's full-height drawer, a <dialog> the shell-header's Menu button opens with showModal(); shown
     open here: the open attribute plus relative keep this static copy in flow; drop both when showModal() opens it full
     screen. Green header row with Sluiten, the logo and the cart; a sand bar with the title and the account link; beige rows with light-grey hairlines. A row with a chevron
     drills into a panel (see shell-menu-mobile-panel); the main level ends in up to two 16:9 tiles. -->
<!-- COMPONENT: shell-menu-mobile-panel
     The same drawer drilled into "Veranda": the sand bar's title becomes a back button with a chevron-left. Groups either
     drill again (chevron row), list their links inline, or are a single link; link rows may carry a grey subtitle. -->
<!-- COMPONENT: shell-menu-legacy
     The old desktop menu (header/menu/desktop.phtml): stores without a mega menu tree still render it. Sand strip, links
     with a grey chevron that opens a plain dropdown; hover and the current page's item (data-active) are the light green box. -->
<!-- COMPONENT: shell-usp-bar
     Beige on desktop, sand on mobile. One USP on phones, all of them from lg. -->
<!-- COMPONENT: shell-mobile-search
     Below lg the search leaves the green bar and sits on sand under the USP bar. -->
<!-- COMPONENT: shell-breadcrumbs
     breadcrumbs.html#breadcrumbs in the page container: white, green links, the grey current page. The beige intro
     follows directly. -->
<!-- COMPONENT: shell-footer
     Green with white text and a dark-green divider. Each link is 28px tall (py-1), clear of the 24px minimum target. pb-28 keeps the copyright clear of the prototype switcher. -->
```

### components/sibling-switcher.html

```html
<!-- SHEET: sibling-switcher
     Use: DESIGN.md → Components → Product page.
     Theme classes: none on main.
     Prototype-only classes (tools/design-sync/components/sibling-switcher.css): sibling-switcher, sibling-switcher-field,
     sibling-switcher-label, sibling-switcher-button, sibling-switcher-value, sibling-switcher-chevron, sibling-switcher-spinner,
     sibling-switcher-options, sibling-switcher-option, sibling-switcher-check, sibling-switcher-price, sibling-switcher-colour,
     sibling-switcher-colour-line, sibling-switcher-colour-name, sibling-switcher-swatches, sibling-switcher-swatch,
     sibling-switcher-swatch-dot (from PR #277).
     Source: PR #277 (feature/249-pdp-buy-box), Tuinmaximaal_SiblingSwitcher's sibling-switcher.phtml. Its look is utility
     classes on the markup; the parts here carry them. Alpine (siblingSwitcher) keeps the labels, links and loading state in
     step; the blocks below show each state as static markup.
     Each option is a link to its sibling product (PRODUCT.md → Catalogue), aria-current="page" marks this page, and a pick loads the sibling page. An option without a sibling
     in this family is left out (the theme renders it with hidden). Size axes come first, two per row; the colour axis spans
     the row. The axes and their labels come from the family config (Breedte, Diepte, Doorloophoogte, Daktype, Kleur …). -->
<!-- COMPONENT: sibling-switcher
     Closed. The button opens its list as a popover (popovertarget, no script needed), anchored under the field.
     The swatch fill is the colour's hex from the switcher's colour map, set inline by the theme; the bg classes stand in. -->
<!-- The live region announces the sibling that is loading; the hidden line explains a held pick (a second pick while
         the first page loads opens the page of the first choice). -->
<!-- COMPONENT: sibling-switcher-open
     A size list open: the field gets the green border and inset outline, the chevron turns, and each sibling shows its
     price; this page has the tick and bold text. The list hangs over what follows, like the theme's popover; the margin
     under this block only keeps it clear of the next block in the sheet. -->
<!-- COMPONENT: sibling-switcher-loading
     After a pick, while the sibling page loads: data-loading on the field swaps the chevron for a spinner, and the button
     already shows the picked value. -->
<!-- COMPONENT: sibling-switcher-colour-loading
     A colour picked: the name already shows the new colour and a spinner follows it; the ring stays on this page's swatch
     until the sibling page has loaded. -->
```

### components/table.html

```html
<!-- SHEET: table
     Use: DESIGN.md → Components → Tables.
     Theme classes: bg-gradient-showMore (inside .read-more-fade).
     Prototype-only classes (tools/design-sync/components/table.css): compare-table, compare-table-wrap, compare-table-scroll,
     compare-table-intro, compare-table-intro-top, compare-table-label, compare-table-head, compare-table-name,
     compare-table-sub, compare-table-group, compare-table-current, compare-table-badge, compare-table-same, compare-table-diff,
     compare-table-price, compare-table-links, compare-table-link, compare-table-here, compare-table-foot,
     compare-table-on-beige, read-more-specs, spec-group, spec-group-title, spec-row; image-placeholder (shared); from
     tools/design-sync/components/read-more.css: read-more, read-more-body, read-more-fade, read-more-toggle, read-more-more,
     read-more-less, read-more-chevron; from tools/design-sync/components/button.css: button, button-transparent.
     Source: the comparison table of the accepted PDP prototype: no card or outline around it, the 2px orange frame around the
     current column from the header to the links row, the flat badge centred on its top edge, and a transparent 2px border on
     every other header so the photos and names line up. The spec list's toggle is the Figma Transparent button
     (button.html#button-transparent, Size=M), not the theme's .btn-tertiary. -->
<!-- COMPONENT: compare-table
     Product lines, roof types or sizes side by side: Daksoorten and Vergelijken on the product page. The corner holds the
     table's one-line point (above the table on phones). Values are bold and centred; a value equal to the current column's
     steps back in grey (compare-table-same). The last row links to each other product; the current column says
     "Deze overkapping" there. Phones scroll it sideways under the sticky label column. -->
<!-- COMPONENT: compare-table-on-beige
     The same table on a beige band: the sticky label column takes the band's fill. No tint behind the current column here. -->
<!-- COMPONENT: spec-list
     The product's specifications: one column of label–value rows in groups (Afmetingen, Algemeen, Dak …), clamped with the
     read-more fade. The clamp is the read-more sheet's <details>: no JS, the summary is placed below the body by CSS. -->
<!-- COMPONENT: spec-list-short
     Four rows or fewer fit without a clamp: the same groups and rows, no fade and no toggle. -->
```

### pages/pdp.html

```html
<!-- SHEET: pdp
     Use: DESIGN.md → Components → Product page.
     Theme classes: container, bg-container-beige, product-info-main, buy-box-wrapper, price-container, price, heading-2, heading-5.
     Prototype-only classes (tools/design-sync/components/pdp.css): pdp-intro, gallery-wrapper (theme markup, its CSS from
     PR #277), pdp-gallery-main, pdp-gallery-thumbs, pdp-gallery-thumb, pdp-slot, pdp-sticky-buy-bar, pdp-sticky-buy-bar-inner,
     pdp-sticky-buy-bar-thumb, pdp-sticky-buy-bar-name, pdp-sticky-buy-bar-price, pdp-sticky-buy-bar-action,
     pdp-sticky-buy-bar-long, pdp-sticky-buy-bar-short, pdp-section, pdp-section-body, pdp-section-sub, pdp-section-split,
     pdp-section-main, pdp-section-side; buy-box (price-box.css); image-placeholder (shared); from
     tools/design-sync/components/carousel-arrows.css: carousel, carousel-track, carousel-arrow, carousel-arrow-prev,
     carousel-arrow-next; from tools/design-sync/components/button.css: button, button-primary, button-secondary, button-transparent,
     button-l; from tools/design-sync/components/form.css: input-field, input-field-box, input-field-control.
     Source: the buy box is PR #277 (feature/249-pdp-buy-box): product-detail-page.phtml (the intro grid and the white
     .buy-box-wrapper), product-info.phtml (the order inside the box) and addtocart.phtml (the actions), with "Standaard in
     winkelwagen" (issue 232) from main. Outside the buy box the layout is the accepted PDP prototype: the section nav, the sticky buy bar
     and the content order.
     Buttons and the quantity field are Figma's (button.html, form.html), not the theme's .btn and .form-input: the buy box's
     actions and the sticky bar's action at Size=L (button.html#button-full-width, Figma's size for the product page's main
     action), the FAQ link a Size=M Transparent button with a trailing arrow (button.html#button-icon-trailing).
     The blocks show the composition. Each part with its own sheet is a pdp-slot line under a comment naming that sheet's
     block: copy that block in its place.
     Product data: PRODUCT.md; the content audit: references/pdp.md. The H1 has no extra product, model or SKU line. -->
<!-- COMPONENT: pdp-intro
     The page's first section and its focal point: the gallery and the buy box on the beige intro band, no hero above them.
     Gallery: 7 of 12 columns from lg, sticky, stopping at the bottom of the buy box. Buy box: 5 columns, a white box at
     every width (alerts, the postcode check and its messages read on white). Product media at 16:9 (the live gallery is
     1536 x 864). -->
<!-- COMPONENT: pdp-buy-box
     The buy box, top to bottom (product-info.phtml): the H1 and the price row as one group, the sibling switcher, the
     actions, then the delivery, pick-up and USP rows as one group. 24px between the groups. Keep the product-info-main and
     buy-box-wrapper wrappers: the theme sizes the price chip through them. This block is a veranda (a configurator
     product): its one action opens the configurator. A product without the configurator takes pdp-buy-box-cart's actions. -->
<!-- The price row (chip, "Incl. btw", the (i) and its panel): `@components/price-box.html#price-box-buy-box`,
                     the role="group" div inside .buy-box. On sale: `@components/price-box.html#price-box-buy-box-old`. -->
<!-- `@components/sibling-switcher.html#sibling-switcher`: size dropdowns with each sibling's price, colour swatches.
                 The theme leaves it out when the product has no siblings. -->
<!-- The configurator label is "Configureer uw" plus the product's category name ("Configureer uw product" without
                 one). The live button also carries bg-tmx-primary-lighterGreenSecond, a known theme bug (DESIGN.md → Known
                 exceptions): leave it off. -->
<!-- `@components/buy-box-row.html#buy-box-rows`: delivery (with the postcode check), pick-up in Venlo, the USP
                 rows. One wrapper, so the 24px gap doesn't split them. -->
<!-- COMPONENT: pdp-buy-box-direct-add
     Optional, the current site (issue 232, on main): a configurator product's actions with a second button that puts the
     standard configuration straight in the cart, as a configurator item the customer can still edit from the cart. It
     only shows where Stores > Configuration > Tuinmaximaal > Configurator > Direct Add to Cart is on (off by default), so a
     design shows pdp-buy-box's single action unless the brief says the store has it on. It replaces the actions div there. -->
<!-- COMPONENT: pdp-buy-box-cart
     A product without the configurator: the quantity field beside the cart button (addtocart.phtml with quantity.phtml).
     It replaces the actions div in pdp-buy-box. -->
<!-- COMPONENT: pdp-section-nav
     The first thing below the intro: `@components/section-nav.html#section-nav`, white and sticky at the top, anchors only.
     Its labels follow the content order below; drop the link of a section the product doesn't have. -->
<!-- COMPONENT: pdp-sticky-buy-bar
     Once the buy box's actions scroll away above: a slim bar with the product's thumbnail, the H1 word for word (one line,
     ellipsis; the whole name in title and the accessibility tree), the price as a 15px chip and the buy box's own one
     action, at Size=L like the buy box. Docked full width at the bottom below 1360px; from 1360px it floats bottom centre,
     clear of the store switcher on the left and the chatbot on the right, with the floating shadow (shadow-arrow).
     Place it as the last child of the wrapper that holds the section nav and the content: sticky, it rides the bottom of
     the screen while that wrapper is in view and stays out of the intro. Live, it shows once the buy box's actions have
     scrolled out above, hides when they return or when the footer comes within 120px, and stays while it holds focus; a
     prototype toggles hidden and inert with an IntersectionObserver. It is a labelled region, never a dialog. -->
<!-- COMPONENT: pdp-content-order
     The sections below the section nav, in the v14 order, each with the id its nav link points at: Productinformatie,
     Daksoorten, Specificaties, Montage, Vergelijken, Vragen. White; every section after the first starts on a stone-200
     line. Upsell link cards sit in the section they belong to, never full width. Every block still passes the content
     audit (references/pdp.md). v14 folds each section but Productinformatie into a row (label and a one-line summary)
     on phones; that fold isn't built here. -->
<!-- From lg the spec list takes 7 columns and the inmeethulp card the other 5, top-aligned with Afmetingen;
                     below lg the card follows Afmetingen. -->
```

### components/video-playlist.html: video-playlist

Origin: pdp-cro-prototype-v14.html (VideoBlock, PlItem), 2026-12-07.

### components/download-card.html: download-cards

Origin: pdp-cro-prototype-v14.html (Downloads, DownloadTile), 2026-12-07.

### pages/home.html: home-intro, home-gallery, home-steps, home-entry-cards, home-service-row, home-blog-row, home-about, home-usps

Origin: prototypes/home-open/home-open-v37.variants.html, the accepted homepage, 2026-12-09. Two green surfaces (the blog card and the USP block) against the one-green-block rule, at the user's request.

### pages/plp.html: plp-intro-lines, plp-intro-lines-side, plp-intro-line-large, plp-results

Origin: prototypes/gumax-plp/gumax-plp-v23.variants.html, the accepted Gumax® category page, 2026-12-09.

### examples/home.html, examples/plp.html

Built from [examples/home.variants.html](examples/home.variants.html) and [examples/plp.variants.html](examples/plp.variants.html), the accepted prototypes on the sheets' classes; edit the variants file, never the output:

```sh
S=skills/tuinmaximaal-ui-ux
node $S/scripts/new-prototype.mjs tools/design-sync/examples/home.variants.html $S/examples/home.html --notification "Tot 10% korting op geselecteerde overkappingen en carports"
node $S/scripts/new-prototype.mjs tools/design-sync/examples/plp.variants.html $S/examples/plp.html
```

Rebuild both after a theme or block change, then screenshot them with `scripts/shoot.mjs`.
