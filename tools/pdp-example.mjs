#!/usr/bin/env node
/**
 * Builds the skill's filled product page, examples/pdp.html: pages/pdp.html composed from its blocks (as the gallery does),
 * every slot filled with the Gumax® Glass Line Modern in mat antraciet, 6,06 × 4 m with clear glass (BUN-1413256-71),
 * then built with the skill's scripts/new-prototype.mjs and the live shell. Repo-only; the output ships with the skill.
 *
 * Facts and photos come from tuinmaximaal.nl (checked 2026-12-07: prices per size, photo URLs, sibling pages) and the
 * pdp-cro v14 prototype; everything else is a generated stand-in, listed in STAND_INS and in a comment atop the output.
 *
 * Usage: node tools/pdp-example.mjs
 */
import { execFileSync } from 'node:child_process';
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { join, resolve } from 'node:path';
import { skillDir } from './design-skill.mjs';
import { composer, loadSheets } from './sheet-blocks.mjs';

const workspace = resolve(import.meta.dirname, '..');
const { blockByName, compose } = composer(loadSheets(skillDir, workspace));

// --- Product data ---------------------------------------------------------------------------------------------------

const SITE = 'https://www.tuinmaximaal.nl';
const SKU = 'BUN-1413256-71';
const CONFIGURATOR = `${SITE}/veranda-configurator?sku=${SKU}`;
const MEDIA = `${SITE}/media/wysiwyg/tm/nl-nl/afbeeldingen`;
const photo = (sku, n, cache = '3ccf81c8d7442e4eb2073ff8d916c4c6') => `${SITE}/media/catalog/product/cache/${cache}/B/U/${sku}-${n}.jpg`;
const thumb = (n) => photo(SKU, n, '4de32c684c139626ef934e20baa1c3af');
const slug = (colour, w, d) => `${SITE}/moderne-terrasoverkapping-in-mat-${colour}-van-${w.replace('.', '-')}-x-${d.replace('.', '-')}-meter-met-glazen-dak`;
const euro = (n) => `€ ${n.toLocaleString('nl-NL')}`;
const nl = (n) => n.replace('.', ',');

// Live prices: every width at 4 m deep, every depth at 6,06 m wide. 10,06 m and wider have no page.
const WIDTHS = { '3.06': 1861, '4.06': 2304, '5.06': 2836, '6.06': 3279, '7.06': 3811, '8.06': 4254, '9.06': 4875 };
const DEPTHS = { '2.5': 1949, '3': 2215, '3.5': 2659, '4': 3279 };
// Staanders per width and depth (v14, from the line's assembly data).
const STAANDERS = { '3.06': [2, 2, 2, 2], '4.06': [2, 2, 2, 2], '5.06': [2, 2, 2, 2], '6.06': [2, 3, 3, 3], '7.06': [3, 3, 3, 3], '8.06': [3, 3, 3, 3], '9.06': [3, 3, 3, 3] };
const DEPTH_INDEX = { '2.5': 0, '3': 1, '3.5': 2, '4': 3 };
const COLOURS = [
    { id: 'antraciet', name: 'mat antraciet (RAL 7016)', dot: 'bg-tmx-neutral-grey', current: true },
    { id: 'wit', name: 'mat wit (RAL 9016)', dot: 'bg-white' },
    { id: 'zwart', name: 'mat zwart (RAL 9005)', dot: 'bg-tmx-primary-black' },
];
const W = '6.06';
const D = '4';
const name = `Moderne terrasoverkapping in mat antraciet van ${W} x ${D} meter met glazen dak`;
const nameFor = (w, d) => `Moderne terrasoverkapping in mat antraciet van ${w} x ${d} meter met glazen dak`;
const staanders = (w, d) => STAANDERS[w][DEPTH_INDEX[d]];
// A size off both live axes (say 4,06 × 3 m) has a page but no price in this data: a generated stand-in, scaled by depth.
const priceFor = (w, d) => (d === '4' ? WIDTHS[w] : w === '6.06' ? DEPTHS[d] : Math.round((WIDTHS[w] * DEPTHS[d]) / DEPTHS['4']));

const STAND_INS = [
    'The delivery cost of € 99 (Nederland and België); the delivery time of about 3 weeks is the shop’s own',
    'The postcode check\'s outcome (every valid Dutch postcode outside the Wadden falls inside the delivery area)',
    'Prices for sizes off the live axes (neither 6,06 m wide nor 4 m deep): the 4 m price scaled by depth',
    'Build time: about 1 hour per metre of width, with two people',
    'Line comparison: Heavy Duty roof plates, daylight and melkglas option; Poly Line staanders',
    'The payment methods in the FAQ',
    'The fourth description paragraph (inmeethulp and showrooms)',
];

// --- Markup helpers -------------------------------------------------------------------------------------------------

const esc = (text) => text.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/"/g, '&quot;');
// Eager: a prototype is judged from full-page screenshots, where lazy images below the fold stay empty.
const img = (src, alt, extra = '') => `<img src="${src}" alt="${esc(alt)}"${extra ? ` class="${extra}"` : ''} decoding="async">`;

/** The element that starts at the first `open` from `from` on, closing tag balanced. */
const elementAt = (page, open, from = 0) => {
    const start = page.indexOf(open, from);
    if (start < 0) throw new Error(`Not found: ${open}`);
    const tag = open.match(/^<([\w-]+)/)[1];
    const pattern = new RegExp(`<${tag}\\b|</${tag}>`, 'g');
    pattern.lastIndex = start;
    let depth = 0;
    for (let match; (match = pattern.exec(page));) {
        depth += match[0].startsWith('</') ? -1 : 1;
        if (depth === 0) return { start, end: match.index + match[0].length, markup: page.slice(start, match.index + match[0].length) };
    }
    throw new Error(`Unbalanced: ${open}`);
};
let page = '';
const replaceElement = (open, render, from = 0) => {
    const { start, end, markup } = elementAt(page, open, from);
    page = page.slice(0, start) + render(markup) + page.slice(end);
};
const fill = (label, values) => {
    const marker = `[PLACEHOLDER: ${label}]`;
    const list = Array.isArray(values) ? values : [values];
    const count = page.split(marker).length - 1;
    if (count !== list.length) throw new Error(`${label}: ${count} slots, ${list.length} values`);
    for (const value of list) page = page.replace(marker, () => value);
};
const swap = (from, to) => {
    if (!page.includes(from)) throw new Error(`Not found: ${from}`);
    page = page.replace(from, () => to);
};
/** Inner markup of an element: its children, with the outer tags kept. */
const withInner = (markup, inner) => markup.replace(/^(<[^>]+>)[\s\S]*(<\/[\w-]+>)$/, (_, open, close) => `${open}\n${inner}\n${close}`);

// --- Compose --------------------------------------------------------------------------------------------------------

page = `<section data-variant="PDP">
${compose(blockByName.get('pdp-intro'))}
<div>
${compose(blockByName.get('pdp-section-nav'))}
${compose(blockByName.get('pdp-content-order'))}
${blockByName.get('pdp-sticky-buy-bar')}
</div>
</section>`;

// --- Intro: gallery ---------------------------------------------------------------------------------------------------

const GALLERY = [1, 2, 3, 4, 5].map((n) => ({ n, alt: `Gumax® Glass Line Modern in mat antraciet met helder glas, foto ${n} van 5` }));
replaceElement('<div class="carousel-track"', (markup) => withInner(
    markup.replace('[PLACEHOLDER: product name], foto\'s', 'Foto’s van de Gumax® Glass Line Modern').replace('aria-label=', 'aria-roledescription="carrousel" aria-label='),
    GALLERY.map(({ n, alt }, i) => `<div class="aspect-video w-full" role="group" aria-roledescription="dia" aria-label="${n} van 5">${img(photo(SKU, n), alt, 'aspect-video w-full object-cover').replace(i === 0 ? ' decoding' : '\0', ' fetchpriority="high" decoding')}</div>`).join('\n'),
));
replaceElement('<div class="pdp-gallery-thumbs">', (markup) => withInner(markup, [
    ...GALLERY.map(({ n }) => `<button type="button" class="pdp-gallery-thumb"${n === 1 ? ' aria-current="true"' : ''} aria-label="Foto ${n}">${img(thumb(n), '', 'aspect-video w-full object-cover')}</button>`),
    `<a class="pdp-gallery-thumb" href="#montage" aria-label="Naar de montagevideo">${img(`${MEDIA}/Montageinformatie/Terrasoverkapping/Veranda_Installationvideo_Thumbnail.jpg`, '', 'aspect-video w-full object-cover')}</a>`,
].join('\n')));
swap('<div class="pdp-gallery-thumbs">', '<p class="sr-only" role="status" id="gallery-status"></p>\n<div class="pdp-gallery-thumbs">');

// --- Intro: buy box -------------------------------------------------------------------------------------------------

fill('catalogue name, unchanged', [name, name, name]);
page = page.replace('<h1 class="', '<h1 data-pdp="name" class="');
fill('CMS block product_buy_box_price_info, what the price includes', `De prijs is voor het complete bouwpakket van ${nl(W)} × ${D} m, inclusief btw. Bezorgen, fundering en montage zijn niet inbegrepen.`);

// The size lists: one option per live sibling, its price beside it; the current size carries aria-current="page".
const sizeList = (axis, sizes, current, priceOf, labelOf) => replaceElement(`<div id="sibling-switcher-${axis}-options"`, (markup) => {
    const templates = [...markup.matchAll(/<li>[\s\S]*?<\/li>/g)].map((m) => m[0]);
    const active = templates.find((item) => item.includes('aria-current'));
    const plain = templates.find((item) => !item.includes('aria-current'));
    const items = sizes.map((size) => (size === current ? active : plain)
        .replace('href="#"', `href="${axis === 'width' ? slug('antraciet', size, D) : slug('antraciet', W, size)}" data-size="${axis}:${size}"`)
        .replace('[PLACEHOLDER: width]', labelOf(size)).replace('[PLACEHOLDER: depth]', labelOf(size))
        .replace('[PLACEHOLDER: price]', euro(priceOf(size))));
    return markup.replace(/<ul([^>]*)>[\s\S]*<\/ul>/, (_, attrs) => `<ul${attrs}>\n${items.join('\n')}\n</ul>`);
});
sizeList('width', Object.keys(WIDTHS), W, (w) => priceFor(w, D), (w) => `${nl(w)} m`);
sizeList('depth', Object.keys(DEPTHS), D, (d) => priceFor(W, d), (d) => `${nl(d)} m`);
fill('width, e.g. 6,06 m', `${nl(W)} m`);
fill('depth, e.g. 4 m', `${D} m`);
fill('colour, e.g. Mat antraciet (RAL 7016)', 'Mat antraciet (RAL 7016)');
fill('colour', COLOURS.map((c) => `Mat ${c.name.slice(4)}`));
const swatchHrefs = COLOURS.map((c) => slug(c.id, W, D));
page = page.replace(/href="#"(?= class="sibling-switcher-swatch")/g, () => `href="${swatchHrefs.shift()}"`);

// Price chips: the buy box, then the sticky bar. The compare tables fill their own.
const priceSlot = '[PLACEHOLDER: price]';
page = page.replace(`<span class="price">${priceSlot}</span>`, `<span class="price" data-pdp="price">${euro(priceFor(W, D))}</span>`);
page = page.replace(`<span class="sr-only">Prijs: </span>${priceSlot}`, `<span class="sr-only">Prijs: </span><span data-pdp="price">${euro(priceFor(W, D))}</span>`);

fill('product type from the category, e.g. overkapping', 'overkapping');
fill('product type', 'overkapping');
page = page.replaceAll('href="#" class="button button-primary button-l', `href="${CONFIGURATOR}" class="button button-primary button-l`);

fill('delivery time, e.g. delivered within about 3 weeks', 'Binnen ongeveer 3 weken bij u thuis');
fill('CMS block, delivery cost', 'Bezorgen kost € 99 in Nederland en België. Vul uw postcode in om te zien of wij op uw adres leveren.');
const postcode = blockByName.get('buy-box-row-delivery-postcode');
fill('the postcode check, buy-box-row-delivery-postcode', elementAt(postcode, '<form').markup
    .replaceAll('_postcode', '_pdp').replace('matrix-rate-widget-country-postcode', 'matrix-rate-widget-pdp')
    .replace('[PLACEHOLDER: postcode placeholder text]', '1234')
    .replace('<div role="status">', `<div role="status" data-postcode-result>`));
fill('pick-up time, e.g. ready within 2 days', `Gratis, op afspraak na uw betaling. <a class="link" href="${SITE}/afhalen/">Zo werkt afhalen</a>`);
fill('USP title, e.g. years of guarantee', '10 jaar garantie');
fill('USP subtitle', `Bij montage volgens de handleiding. <a class="link" href="${SITE}/garantie">Garantievoorwaarden</a>`);

// --- Sections -------------------------------------------------------------------------------------------------------

fill('one line on what the product is, e.g. glass roof, aluminium frame, 10 years guarantee', 'Helder glas, 3 staanders, 10 jaar garantie');
fill('one line on the roof types, e.g. helder glas, melkglas or polycarbonaat', 'Helder glas, melkglas of opaal polycarbonaat');
fill('the two or three specs that decide, e.g. 3 staanders, doorloophoogte 2,10–2,35 m', '3 staanders, doorloophoogte 2,10–2,35 m');
fill('one line on the build, e.g. yourself in about 6 hours, or a montagepartner', 'Zelf in ongeveer 6 uur, of via een montagepartner');
fill('one line on the lines compared, e.g. 3 lines in the same size and colour', 'Glass Line, Poly Line en Heavy Duty in 6,06 × 4 m');
fill('the number of questions, e.g. 6 vragen over levering, montage en garantie', '6 vragen over bezorgen, garantie en montage');

// Productinformatie
replaceElement('<ul class="list-points">', (markup) => {
    const [plus] = markup.match(/<li class="list-points-plus">[\s\S]*?<\/li>/);
    const [minus] = markup.match(/<li class="list-points-minus">[\s\S]*?<\/li>/);
    return withInner(markup, [
        ...['Maximaal daglicht door helder glas', 'Gehard en gelaagd veiligheidsglas van 8,76 mm', 'Later uit te breiden met schuifwanden, LED en zonwering'].map((t) => plus.replace('[PLACEHOLDER: plus point]', t)),
        ...['Glas alleen in de breedte in te korten, via de klantenservice', 'Geen montageservice: u bouwt zelf of schakelt een montagepartner in'].map((t) => minus.replace('[PLACEHOLDER: minus point]', t)),
    ].join('\n'));
});
page = page.replace(/\s*<h2 class="text-5 font-bold">\[PLACEHOLDER: SEO heading\]<\/h2>/, '');
fill('running text, first paragraph of the sourced SEO or description text, three to five sentences', 'Met deze mat antraciet Gumax® Glass Line van 6,06 × 4 meter zit u het hele jaar droog buiten, zonder dat uw huiskamer donker wordt. Het dak is van gehard en gelaagd glas: helder, veilig en 8,76 mm dik.');
fill('running text, second paragraph', 'U krijgt een compleet bouwpakket: 3 staanders, liggers, een goot met sierlijst en muurprofiel, 6 glazen dakplaten van 98 cm breed, en schroeven, kit, een kitpistool en een gatenboor. De handleiding laat precies zien wat waar hoort.');
fill('running text, third paragraph', 'Monteert u volgens de montagevoorschriften, dan houdt u 10 jaar Tuinmaximaal garantie. Later uitbreiden kan altijd: met glazen schuifwanden maakt u er een tuinkamer van, LED-spots geven ’s avonds sfeer en zonwering houdt de warmte buiten.');
fill('running text, fourth paragraph', 'Twijfelt u over de maat? Met de inmeethulp meet u in een paar minuten uw muur en terras in. Liever eerst zien? In onze showrooms staat de Glass Line opgebouwd, en u bent welkom zonder afspraak.');
replaceElement('<ul class="list-base">', (markup) => {
    const [item] = markup.match(/<li>[\s\S]*?<\/li>/);
    return withInner(markup, [
        '3 staanders in mat antraciet, met montageset', '6 glazen dakplaten, gehard en gelaagd', 'Gootpakket met sierlijst en muurprofiel',
        'Liggers, koppelstuk en metalen strips', 'Schroeven en kit', 'Montagehandleiding op papier', '<strong>Gratis meegeleverd:</strong> kitpistool en gatenboor',
    ].map((t) => item.replace('[PLACEHOLDER: included part]', t)).join('\n'));
});

// Link cards, in page order: vergunning, samplepakket + showroom, inmeethulp, montagepartner
const CARDS = [
    { title: 'Mag het zonder vergunning?', line: 'Aan de achterkant van uw huis mag het vaak zonder.', href: `${SITE}/blog/post/vergunning-voor-terrasoverkapping-zo-zit-dat`, img: `${SITE}/media/magefan_blog/vergunning_overkapping.jpg`, alt: 'Tekening van een huis met de ruimte waar u vergunningsvrij mag bouwen' },
    { title: 'Voel het verschil thuis', line: 'Gratis: glas, melkglas, polycarbonaat en de drie kleuren.', href: `${SITE}/samplepakket`, img: `${MEDIA}/overig/samples/GetAttachmentThumbnail.jpg`, alt: 'Het samplepakket met glas, melkglas, polycarbonaat en kleurstalen' },
    { title: 'Zie hem in het echt', line: 'Onze showrooms: welkom zonder afspraak.', href: `${SITE}/showrooms`, img: `${MEDIA}/overig/Showroom/Eindhoven/tuinmaximaal-showroom-eindhoven-gallery-05.jpg`, alt: 'Een overkapping in de showroom in Eindhoven' },
    { title: 'Past hij op uw terras?', line: 'De inmeethulp neemt u mee langs muur en terras.', href: `${SITE}/meettool`, img: `${MEDIA}/Montageinformatie/Terrasoverkapping/veranda-side-view-measuring-tool-small1.png`, alt: 'Zijaanzicht van een overkapping met maatlijnen' },
    { title: 'Liever laten plaatsen?', line: 'Een montagepartner bouwt hem, uw garantie blijft.', href: `${SITE}/overkapping-laten-plaatsen`, img: `${MEDIA}/Overige-paginas/Montage/website_banner.jpg`, alt: 'Een montagepartner plaatst een overkapping' },
];
for (const card of CARDS) {
    page = page.replace(/<a href="#" class="upsell-link-card-link">\[PLACEHOLDER: card title[^\]]*\]<\/a>/, () => `<a href="${card.href}" class="upsell-link-card-link">${card.title}</a>`);
    page = page.replace('[PLACEHOLDER: one line on what the page offers]', card.line);
    page = page.replace(/<div class="image-placeholder">\[PLACEHOLDER: (?:line drawing|image)[^\]]*\]<\/div>/, () => img(card.img, card.alt));
}

// Comparison tables: generated from the block's own cells, the current product in the first column.
const yes = 'Ja';
const no = 'Nee';
const compareTable = (id, { caption, point, columns, groups, foot }) => replaceElement('<div class="compare-table-wrap', (markup) => {
    const headCell = (col) => `<th scope="col"${col.current ? ' class="compare-table-current"' : ''}>
    ${col.current ? '<span class="compare-table-badge">Deze overkapping</span>\n    ' : ''}<span class="compare-table-head">
        ${img(col.img, col.alt, 'aspect-video object-cover')}
        <span class="compare-table-name">${col.name}</span>
        <span class="compare-table-sub">${col.sub}</span>
    </span>
</th>`;
    const cell = (value, i, row) => {
        const classes = [i === 0 && 'compare-table-current', row.price && 'compare-table-price', i > 0 && !row.price && (value === row.values[0] ? 'compare-table-same' : 'compare-table-diff')].filter(Boolean);
        return `<td${classes.length ? ` class="${classes.join(' ')}"` : ''}>${value}</td>`;
    };
    const body = groups.map((group) => `<tbody>
${group.label ? `<tr class="compare-table-group"><th scope="rowgroup" class="compare-table-label">${group.label}</th>${columns.map((_, i) => `<td${i === 0 ? ' class="compare-table-current"' : ''}></td>`).join('')}</tr>\n` : ''}${group.rows.map((row) => `<tr><th scope="row" class="compare-table-label">${row.label}</th>${row.values.map((v, i) => cell(v, i, row)).join('')}</tr>`).join('\n')}
</tbody>`).join('\n');
    const links = `<tbody>
<tr class="compare-table-links"><th scope="row" class="compare-table-label"><span class="sr-only">Bekijken</span></th>${columns.map((col) => (col.current ? '<td class="compare-table-current"><span class="compare-table-here">Deze overkapping</span></td>' : `<td><a href="${col.href}" class="compare-table-link">Bekijk ${col.name.toLowerCase().startsWith('opaal') ? 'Poly Line' : col.name}</a></td>`)).join('')}</tr>
</tbody>`;
    return `<div class="compare-table-wrap compare-table-stack">
    <p class="compare-table-intro-top">${point}</p>
    <div class="compare-table-scroll" role="region" tabindex="0" aria-labelledby="${id}-caption">
        <table class="compare-table">
            <caption id="${id}-caption" class="sr-only">${caption}</caption>
            <thead><tr><th scope="col" class="compare-table-label"><span class="compare-table-intro">${point}</span></th>${columns.map(headCell).join('')}</tr></thead>
${body}
${links}
        </table>
    </div>
    <p class="compare-table-foot">${foot} Grijze waarden zijn gelijk aan deze overkapping.</p>
</div>`;
}, page.indexOf(`id="${id}"`));

const POLY = `${SITE}/moderne-terrasoverkapping-in-mat-antraciet-van-6-06-x-4-meter-met-opaal-polycarbonaat`;
compareTable('daksoorten', {
    caption: 'Daksoorten voor de Glass Line van 6,06 × 4 m',
    point: 'Het verschil zit in licht, warmte en privacy.',
    columns: [
        { name: 'Helder glas', sub: 'Vrij zicht op de lucht', img: photo(SKU, 4), alt: 'De overkapping met een dak van helder glas', current: true },
        { name: 'Melkglas', sub: 'Zacht licht, minder inkijk', img: photo('BUN-1413713-71', 4), alt: 'Dezelfde overkapping met melkglas', href: `${SITE}/moderne-terrasoverkapping-in-mat-antraciet-van-6-06-x-4-meter-met-melkglas-dak` },
        { name: 'Opaal polycarbonaat', sub: 'Poly Line', img: photo('BUN-1413224-71', 4), alt: 'Een overkapping met een dak van opaal polycarbonaat', href: POLY },
    ],
    groups: [{ rows: [
        { label: 'Daglicht onder het dak', values: ['88%', '63%', '55%'] },
        { label: 'Warmte die doorkomt', values: ['85%', '52%', '54%'] },
        { label: 'Geluidsdemping', values: ['36 dB', '36 dB', '21 dB'] },
        { label: 'Materiaal', values: ['Gehard en gelaagd glas', 'Gehard en gelaagd glas', 'Polycarbonaat met honingraat'] },
        { label: 'Dikte', values: ['8,76 mm', '8,76 mm', '16 mm'] },
        { label: 'Vuil zichtbaar', values: ['Ja', 'Nauwelijks', 'Nauwelijks'] },
        { label: 'Prijs bij 6,06 × 4 m', values: [euro(3279), euro(3279), euro(2215)], price: true },
    ] }],
    foot: 'Prijzen inclusief btw, in dezelfde maat en kleur.',
});
compareTable('vergelijken', {
    caption: 'Gumax® productlijnen bij 6,06 × 4 m in mat antraciet',
    point: 'Drie lijnen in dezelfde maat en kleur.',
    columns: [
        { name: 'Glass Line', sub: 'Glazen dak, voor het meeste daglicht', img: photo(SKU, 4), alt: 'De Glass Line met een glazen dak', current: true },
        { name: 'Poly Line', sub: 'De voordeligste lijn', img: photo('BUN-1413224-71', 4), alt: 'De Poly Line met een dak van opaal polycarbonaat', href: POLY },
        { name: 'Heavy Duty', sub: 'Draagkracht van 98 kg/m²', img: photo('BUN-2413128-71', 5), alt: 'De zwaardere goot en staander van de Heavy Duty', href: `${SITE}/heavy-duty-terrasoverkapping-modern-in-mat-antraciet-van-6-06-x-4-meter-met-glazen-dak` },
    ],
    groups: [
        { rows: [{ label: 'Prijs in deze maat', values: [euro(3279), euro(2215), euro(4369)], price: true }] },
        { label: 'Dak', rows: [
            { label: 'Dakplaten', values: ['Gehard en gelaagd glas, 8,76 mm', 'Opaal polycarbonaat, 16 mm', 'Gehard en gelaagd glas, 8,76 mm'] },
            { label: 'Daglicht onder het dak', values: ['88%', '55%', '88%'] },
            { label: 'Melkglas mogelijk', values: [yes, no, yes] },
        ] },
        { label: 'Constructie', rows: [
            { label: 'Draagvermogen', values: ['80 kg/m² (Sk 100)', '80 kg/m² (Sk 100)', '98 kg/m² (Sk 122)'] },
            { label: 'Staanders bij 6,06 m breed', values: ['3', '3', '2'] },
            { label: 'Vrijstaand te plaatsen', values: [no, no, yes] },
            { label: 'Stijlen', values: ['Modern, Klassiek', 'Modern, Klassiek', 'Tijdloos, Modern, Authentiek'] },
        ] },
    ],
    foot: 'Prijzen inclusief btw, in mat antraciet met een helder dak.',
});

// Specificaties: Afmetingen first, the rest behind the fade.
const SPECS = [
    ['Afmetingen', [['Breedte', `<span data-pdp="width">${nl(W)} m</span>`], ['Diepte', `<span data-pdp="depth">${D} m</span>`], ['Doorloophoogte', '2,10 tot 2,35 m'], ['Staanders', `<span data-pdp="staanders">${staanders(W, D)}</span>, aan de voorkant`], ['Dakhelling', '8°, vast'], ['Ondergrond', 'Draagt 750 kg per staander']]],
    ['Algemeen', [['Productlijn', 'Gumax® Glass Line'], ['Stijl', `Modern, <a class="link" href="${SITE}/klassieke-terrasoverkapping-in-mat-antraciet-van-6-06-x-4-meter-met-glazen-dak">ook in Klassiek</a>`], ['Kleur', 'Mat antraciet (RAL 7016)'], ['Plaatsing', 'Aan huis'], ['Artikelnummer', SKU]]],
    ['Dak', [['Dakplaten', '6 glazen platen van 98 cm breed'], ['Glas', 'Helder, gehard en gelaagd 4-4-2, 8,76 mm'], ['Daglicht onder het dak', '88%']]],
    ['Constructie', [['Materiaal', 'Aluminium 6063-T6'], ['Coating', 'Gumax® Excellence Superior'], ['Sterkte', '25% sterker dan standaard aluminium']]],
    ['Belasting en keurmerken', [['Sneeuwbelasting', '80 kg/m², gelijk aan Sk 100 (EN 1991-1-3)'], ['Keurmerk', 'CE, EN 1090-1, toezicht TÜV NORD'], ['Garantie', '10 jaar, bij montage volgens de handleiding']]],
    ['Levering', [['Pakket', 'Compleet bouwpakket met kitpistool en gatenboor'], ['Levertijd', 'Ongeveer 3 weken'], ['Afhalen', 'Gratis in Venlo, op afspraak']]],
];
replaceElement('<details class="read-more read-more-specs">', (markup) => {
    const { markup: grid } = elementAt(markup, '<div class="grid max-w-xl gap-6">');
    const [row] = grid.match(/<div class="spec-row">[\s\S]*?<\/div>/);
    const groups = SPECS.map(([title, rows]) => `<section class="spec-group">
    <h3 class="spec-group-title">${title}</h3>
    <dl>
${rows.map(([label, value]) => row.replace('[PLACEHOLDER: spec label]', label).replace('[PLACEHOLDER: value]', value)).join('\n')}
    </dl>
</section>`).join('\n');
    return markup.replace(grid, () => withInner(grid, groups));
});

// Montage: the build line, the player with its playlist, the downloads.
const VIDEO_THUMB = `${MEDIA}/Montageinformatie/Terrasoverkapping/Veranda_Installationvideo_Thumbnail.jpg`;
const VIDEOS = [
    { id: 'bixNEzmKpck', title: 'Installatievideo', line: 'Stap voor stap gebouwd, 3,06 tot 6,06 m', img: VIDEO_THUMB },
    { id: '7lscexpBBiw', title: 'Informatiefilm', line: 'Terrasoverkappingen in één film uitgelegd', img: `${MEDIA}/overig/Showroom/20250812-TUINMAXIMAAL-70-1200x800.jpg` },
    { id: '4NaUZ2yyMsk', title: 'Inmeetvideo', line: 'Zo meet u uw muur en terras in', img: `${MEDIA}/Blog/DIY-overkapping-maken/diy_blog-2_3_.jpg` },
    { id: 'RerVvbAQn0g', title: 'Het stappenplan', line: 'Van fundering tot glazen dak', img: `${MEDIA}/Blog/DIY-overkapping-maken/IMG_9394.JPG` },
];
fill('build time, e.g. yourself in about N hours, with videos and a manual', 'Zelf in ongeveer <span data-pdp="hours">6</span> uur, met 4 video’s en een handleiding');
const caption = (v) => `${v.title}, ${v.line.charAt(0).toLowerCase()}${v.line.slice(1)}`;
replaceElement('<div class="video-playlist">', (markup) => {
    const items = [...markup.matchAll(/<li>[\s\S]*?<\/li>/g)].map((m) => m[0]);
    const [current, plain] = [items.find((item) => item.includes('aria-current')), items.find((item) => !item.includes('aria-current'))];
    const list = VIDEOS.map((v, i) => (i === 0 ? current : plain)
        .replace('<button type="button" class="video-playlist-item"', `<button type="button" class="video-playlist-item" data-video="${v.id}" data-caption="${esc(caption(v))}" data-poster="${v.img}"`)
        .replace('<span class="image-placeholder">[PLACEHOLDER: image, video thumbnail]</span>', img(v.img, ''))
        .replace('[PLACEHOLDER: video title]', v.title).replace('[PLACEHOLDER: one line on what it shows]', v.line));
    return markup
        .replace(/<div class="image-placeholder video-player-poster">[^<]*<\/div>/, () => img(VIDEOS[0].img, '', 'video-player-poster'))
        .replace('Speel af: [PLACEHOLDER: video title]', `Speel af: ${esc(caption(VIDEOS[0]))}`)
        .replace('[PLACEHOLDER: video title, what it shows]', caption(VIDEOS[0]))
        .replace(/<ul class="video-playlist-list"([^>]*)>[\s\S]*<\/ul>/, (_, attrs) => `<ul class="video-playlist-list"${attrs}>\n${list.join('\n')}\n</ul>`);
});
const DOWNLOADS = [
    ['Montagehandleiding, 3,06 tot 6,06 m breed', 'Montage', '13,6 MB', `${SITE}/media/wysiwyg/Manuals/Montage-Manual_veranda-3,06-6,06m.pdf`],
    ['Montage betonpoeren', 'Montage', '3,1 MB', `${SITE}/media/wysiwyg/Manuals/DOC-3204-1-Mounting-instructions-Spot-foundation.pdf`],
    ['Benodigde materialen en gereedschap', 'Voorbereiding', '441 kB', `${SITE}/media/wysiwyg/tm/nl-nl/pdf/Downloads/Materialenlijst-verhuurdocument.pdf`],
    ['Vergunningsvrij bouwen in Nederland', 'Voorbereiding', '374 kB', `${SITE}/media/wysiwyg/tm/nl-nl/pdf/Downloads/Vergunningsvrij_bouwen_Nederland.pdf`],
    ['Prestatieverklaring', 'Kwaliteit', '144 kB', `${SITE}/media/wysiwyg/General/special/EU_Declaration_of_performance_Gumax_bv_nl.pdf`],
    ['Brochure Tuinmaximaal', 'Inspiratie', '9,8 MB', `${SITE}/media/wysiwyg/General/Brochure/NL-Brochure_tm.pdf`],
];
replaceElement('<div class="download-cards">', (markup) => {
    const [card] = markup.match(/<li>[\s\S]*?<\/li>/);
    const cards = (list) => list.map(([title, kind, size, href]) => card.replace('href="#"', `href="${href}"`)
        .replace('[PLACEHOLDER: document title]', title).replace('[PLACEHOLDER: kind, e.g. Montage]', kind).replace('[PLACEHOLDER: file size]', size)).join('\n');
    return markup
        .replace(/(<ul class="download-cards-list">)[\s\S]*?(<\/ul>)/, (_, open, close) => `${open}\n${cards(DOWNLOADS.slice(0, 4))}\n${close}`)
        .replace(/(<ul id="download-cards-more"[^>]*>)[\s\S]*?(<\/ul>)/, (_, open, close) => `${open}\n${cards(DOWNLOADS.slice(4))}\n${close}`)
        .replace('[PLACEHOLDER: number of documents]', String(DOWNLOADS.length));
});

// Veelgestelde vragen
const FAQS = [
    ['Wat kost bezorgen, en kan ik hem ook ophalen?', 'Bezorgen kost € 99 in Nederland en België, en hij staat binnen ongeveer 3 weken bij u. Ophalen in Venlo is gratis, op afspraak na uw betaling.'],
    ['Wanneer geldt de 10 jaar garantie?', `Als u de overkapping monteert volgens de montagehandleiding, met Gumax® onderdelen. Stormschade valt onder uw eigen verzekering. <a class="link" href="${SITE}/garantie">Lees de garantievoorwaarden</a>.`],
    ['Hoe kan ik betalen?', 'Met iDEAL, creditcard, PayPal of achteraf met Klarna. Wilt u eerst een offerte? Kies dan in de checkout de betaalmethode Offerte.'],
    ['Hoe lang duurt de montage?', 'Reken als beginner op ongeveer 1 uur per meter breedte. Voor 6,06 m is dat ongeveer 6 uur, met twee personen.'],
    ['Hoeveel sneeuw kan het dak dragen?', 'Glass Line draagt 80 kg/m², gelijk aan een sneeuwlast van 100 kg/m² op de grond. Heavy Duty draagt 98 kg/m².'],
    ['Kan ik de overkapping inkorten?', 'In de breedte wel: wij leveren het glas op maat via de klantenservice, de profielen kort u zelf in. De diepte kunt u niet inkorten.'],
];
replaceElement('<div class="grid gap-2">', (markup) => {
    const [item] = markup.match(/<details class="accordion">[\s\S]*?<\/details>/);
    return withInner(markup, FAQS.map(([q, a]) => item.replace('[PLACEHOLDER: question]', q).replace('[PLACEHOLDER: answer]', a)).join('\n'));
}, page.indexOf('id="vragen-content"'));
swap('href="#" class="link-action"><span>Toon alle veelgestelde vragen', `href="${SITE}/faq/productinformatie" class="link-action"><span>Toon alle veelgestelde vragen`);

// The nav starts on the first section; the scroll spy moves it.
page = page.replace('class="section-nav-link" aria-current="true"', 'class="section-nav-link"')
    .replace('href="#productinformatie" class="section-nav-link"', 'href="#productinformatie" class="section-nav-link" aria-current="true"');

// Sticky bar
page = page.replace(/<div class="image-placeholder">\[PLACEHOLDER: image\]<\/div>/, () => img(thumb(1), ''));
page = page.replace('class="pdp-sticky-buy-bar-name"', 'class="pdp-sticky-buy-bar-name" data-pdp="name"');
page = page.replace('<div class="pdp-sticky-buy-bar" role="region"', '<div class="pdp-sticky-buy-bar" hidden inert role="region"');

const left = [...page.matchAll(/\[PLACEHOLDER:[^\]]*\]|href="#"|image-placeholder|pdp-slot/g)].map((m) => m[0]);
if (left.length) throw new Error(`Unfilled: ${[...new Set(left)].join(', ')}`);

// --- Behaviour ------------------------------------------------------------------------------------------------------

const SIZE_DATA = { widths: WIDTHS, depths: DEPTHS, staanders: STAANDERS, depthIndex: DEPTH_INDEX, current: { w: W, d: D } };
const script = `<script>
// After parsing: the script sits in <main>, the footer comes after it.
document.addEventListener('DOMContentLoaded', () => {
    // Disclosures: a button's aria-controls names the panel; data-open shows it (price info, delivery, postcode, sections).
    document.querySelectorAll('button[aria-controls][aria-expanded]').forEach((button) => {
        const panel = document.getElementById(button.getAttribute('aria-controls'));
        if (!panel) return;
        if (button.getAttribute('aria-expanded') === 'true') panel.setAttribute('data-open', '');
        button.addEventListener('click', () => {
            const open = button.getAttribute('aria-expanded') !== 'true';
            button.setAttribute('aria-expanded', String(open));
            panel.toggleAttribute('data-open', open);
        });
    });

    // Gallery: arrows and thumbnails scroll the track; the settled slide marks its thumbnail.
    const track = document.querySelector('.carousel-track');
    const slides = Array.from(track.children);
    const thumbs = Array.from(document.querySelectorAll('button.pdp-gallery-thumb'));
    const status = document.getElementById('gallery-status');
    const offset = (slide) => slide.offsetLeft - slides[0].offsetLeft;
    let active = 0;
    const goTo = (index) => track.scrollTo({ left: offset(slides[(index + slides.length) % slides.length]) });
    document.querySelector('.carousel-arrow-prev').addEventListener('click', () => goTo(active - 1));
    document.querySelector('.carousel-arrow-next').addEventListener('click', () => goTo(active + 1));
    thumbs.forEach((thumb, index) => thumb.addEventListener('click', () => goTo(index)));
    let settle;
    track.addEventListener('scroll', () => {
        clearTimeout(settle);
        settle = setTimeout(() => {
            const distance = slides.map((slide) => Math.abs(offset(slide) - track.scrollLeft));
            const index = distance.indexOf(Math.min(...distance));
            if (index === active) return;
            active = index;
            thumbs.forEach((thumb, i) => (i === active ? thumb.setAttribute('aria-current', 'true') : thumb.removeAttribute('aria-current')));
            status.textContent = 'Foto ' + (active + 1) + ' van ' + slides.length;
        }, 100);
    }, { passive: true });

    // Section nav: a link opens its section on a phone; the section in view gets aria-current.
    const links = Array.from(document.querySelectorAll('.section-nav-link'));
    const openSection = (id) => {
        const toggle = document.querySelector('[aria-controls="' + id + '-content"]');
        if (toggle && toggle.getAttribute('aria-expanded') !== 'true') toggle.click();
    };
    links.forEach((link) => link.addEventListener('click', () => openSection(link.hash.slice(1))));
    const spy = new IntersectionObserver((entries) => {
        for (const entry of entries) {
            if (!entry.isIntersecting) continue;
            links.forEach((link) => (link.hash === '#' + entry.target.id ? link.setAttribute('aria-current', 'true') : link.removeAttribute('aria-current')));
        }
    }, { rootMargin: '-20% 0px -70% 0px' });
    document.querySelectorAll('.pdp-section').forEach((section) => spy.observe(section));

    // Sticky buy bar: once the buy box's action is above the viewport, and not while the footer is in view.
    const bar = document.querySelector('.pdp-sticky-buy-bar');
    const footer = document.querySelector('footer');
    let pastAction = false;
    let atFooter = false;
    const showBar = () => { const show = pastAction && !atFooter; bar.hidden = !show; bar.inert = !show; };
    new IntersectionObserver(([entry]) => { pastAction = entry.boundingClientRect.bottom < 0; showBar(); }).observe(document.getElementById('product-go-to-configurator'));
    if (footer) new IntersectionObserver(([entry]) => { atFooter = entry.isIntersecting; showBar(); }).observe(footer);

    // Size picker: each size is its own page; here a short load (progress bar, skeletons) swaps in its name and price.
    const data = ${JSON.stringify(SIZE_DATA)};
    let size = { ...data.current };
    const nl = (n) => n.replace('.', ',');
    const euro = (n) => '€ ' + n.toLocaleString('nl-NL');
    const priceFor = (w, d) => (d === '4' ? data.widths[w] : w === '6.06' ? data.depths[d] : Math.round(data.widths[w] * data.depths[d] / data.depths['4']));
    const live = document.querySelector('.sibling-switcher [aria-live]');
    const set = (key, value) => document.querySelectorAll('[data-pdp="' + key + '"]').forEach((el) => { el.textContent = value; if (el.title) el.title = value; });
    document.querySelectorAll('[data-size]').forEach((option) => option.addEventListener('click', (event) => {
        if (event.metaKey || event.ctrlKey || event.shiftKey) return;
        event.preventDefault();
        const [axis, value] = option.dataset.size.split(':');
        option.closest('[popover]').hidePopover();
        const next = { ...size, [axis === 'width' ? 'w' : 'd']: value };
        const name = 'Moderne terrasoverkapping in mat antraciet van ' + next.w + ' x ' + next.d + ' meter met glazen dak';
        live.textContent = 'Laden: ' + nl(next.w) + ' × ' + nl(next.d) + ' m';
        const progress = document.body.appendChild(document.createElement('div'));
        progress.className = 'pdp-progress';
        const loading = [...document.querySelectorAll('.buy-box [data-pdp="price"], .pdp-gallery-main')];
        loading.forEach((el) => el.classList.add('pdp-skeleton'));
        setTimeout(() => {
            size = next;
            set('name', name);
            set('price', euro(priceFor(size.w, size.d)));
            set('width', nl(size.w) + ' m');
            set('depth', nl(size.d) + ' m');
            set('staanders', String(data.staanders[size.w][data.depthIndex[size.d]]));
            set('hours', String(Math.round(parseFloat(size.w))));
            document.getElementById('sibling-switcher-width-value').textContent = nl(size.w) + ' m';
            document.getElementById('sibling-switcher-depth-value').textContent = nl(size.d) + ' m';
            document.querySelectorAll('[data-size]').forEach((el) => {
                const [a, v] = el.dataset.size.split(':');
                const here = (a === 'width' ? size.w : size.d) === v;
                if (here) el.setAttribute('aria-current', 'page'); else el.removeAttribute('aria-current');
                const price = el.querySelector('.sibling-switcher-price');
                if (price) price.textContent = euro(a === 'width' ? priceFor(v, size.d) : priceFor(size.w, v));
            });
            document.title = name + ' | Tuinmaximaal';
            loading.forEach((el) => el.classList.remove('pdp-skeleton'));
            progress.remove();
            live.textContent = name;
        }, 400);
    }));

    // Postcode check: a Dutch postcode outside the Wadden is inside the delivery area.
    const form = document.getElementById('matrix-rate-widget-pdp');
    form.addEventListener('submit', (event) => {
        event.preventDefault();
        const input = form.querySelector('input');
        const message = form.querySelector('.input-field-hint');
        const result = form.querySelector('[data-postcode-result]');
        result.querySelector('.alert')?.remove();
        const match = input.value.trim().toUpperCase().replace(/\\s+/g, '').match(/^(\\d{4})([A-Z]{2})?$/);
        const wadden = match && [[1791, 1797], [8881, 8899], [9161, 9166]].some(([a, b]) => +match[1] >= a && +match[1] <= b);
        input.setAttribute('aria-invalid', String(!match));
        message.textContent = !match ? 'Vul een geldige postcode in, bijvoorbeeld 5652.' : '';
        if (!match) return;
        result.insertAdjacentHTML('beforeend', ${JSON.stringify(elementAt(blockByName.get('buy-box-row-delivery-postcode-result'), '<div class="alert alert-success').markup)}
            .replace(/<span>[^<]*<\\/span>/, wadden ? '<span>Op de Waddeneilanden bezorgen wij niet. U kunt uw bestelling gratis afhalen in Venlo.</span>' : '<span>Wij bezorgen op dit adres voor € 99, binnen ongeveer 3 weken.</span>'));
    });

    // Video: a playlist item puts its video in the player (poster and caption); play swaps the poster for the embed.
    const player = document.querySelector('.video-player');
    const items = [...document.querySelectorAll('.video-playlist-item')];
    let video = items[0];
    items.forEach((item) => item.addEventListener('click', () => {
        video = item;
        items.forEach((other) => (other === item ? other.setAttribute('aria-current', 'true') : other.removeAttribute('aria-current')));
        player.querySelector('iframe')?.remove();
        player.querySelector('.video-player-poster').src = item.dataset.poster;
        player.querySelector('.video-player-caption').textContent = item.dataset.caption;
        player.querySelector('.video-player-play').setAttribute('aria-label', 'Speel af: ' + item.dataset.caption);
        player.querySelectorAll('.video-player-poster, .video-player-play, .video-player-caption').forEach((el) => { el.hidden = false; });
    }));
    player.querySelector('.video-player-play').addEventListener('click', () => {
        player.querySelectorAll('.video-player-poster, .video-player-play, .video-player-caption').forEach((el) => { el.hidden = true; });
        player.insertAdjacentHTML('beforeend', '<iframe src="https://www.youtube-nocookie.com/embed/' + video.dataset.video + '?autoplay=1&rel=0" title="' + video.dataset.caption + '" allow="autoplay; encrypted-media; picture-in-picture" allowfullscreen></iframe>');
        player.querySelector('iframe').focus();
    });
});
</script>`;

// --- Build ----------------------------------------------------------------------------------------------------------

const scratch = join(workspace, 'tmp/pdp-example');
mkdirSync(scratch, { recursive: true });
const variants = join(scratch, 'pdp.variants.html');
writeFileSync(variants, `<!-- PLAN: Question: what does a finished product page look like when every slot holds a stand-in? Goal: the bar for stand-ins. Product: Gumax® Glass Line Modern, 6,06 × 4 m. Primary action: Configureer. N: 1. -->
<script type="application/json" id="prototype-variants">
[{ "key": "PDP", "name": "Glass Line Modern, 6,06 × 4 m", "tradeoff": "A filled example: real facts from the shop, generated stand-ins where it has none" }]
</script>
${page}
${script}
`);
const out = join(skillDir, 'examples/pdp.html');
mkdirSync(join(skillDir, 'examples'), { recursive: true });
execFileSync(process.execPath, [join(skillDir, 'scripts/new-prototype.mjs'), variants, out, '--shell', name], { stdio: 'inherit' });
// The live shell's own slots: the review score, the footer columns and the links.
const SHELL_LINKS = { Showrooms: '/showrooms', Contact: '/contact', Inloggen: '/customer/account/login', Home: '/' };
const FOOTER = [
    ['Klantenservice', [['Contact', '/contact'], ['Levergebied en bezorgen', '/levergebied'], ['Garantie', '/garantie']]],
    ['Assortiment', [['Terrasoverkappingen', '/terrasoverkapping'], ['Carports', '/carport'], ['Laten plaatsen', '/overkapping-laten-plaatsen']]],
    ['Over ons', [['Over Tuinmaximaal', '/over-ons'], ['Showrooms', '/showrooms'], ['Samplepakket', '/samplepakket']]],
];
const shell = (html) => {
    let result = html
        .replace('[PLACEHOLDER: reviewscore]', '<strong>9,1</strong> uit 4.812 beoordelingen')
        .replace('[PLACEHOLDER: copyright en betaalmethoden]', '© 2026 Tuinmaximaal · Betalen met iDEAL, creditcard, PayPal of Klarna')
        .replace(/<a href="#"([^>]*)>(Showrooms|Contact|Inloggen|Home)/g, (_, attrs, text) => `<a href="${SITE}${SHELL_LINKS[text]}"${attrs}>${text}`)
        .replace(/<a href="#"(?= class="relative ml-auto)/, `<a href="${SITE}/checkout/cart"`)
        .replace(/<a href="#"(?= class="absolute inset-x-0)/, `<a href="${SITE}/"`);
    for (const [title, links] of FOOTER) {
        result = result.replace(/<h2 class="text-4 font-bold">\[PLACEHOLDER: [^\]]*\]<\/h2><a href="#">\[PLACEHOLDER: link\]<\/a><a href="#">\[PLACEHOLDER: link\]<\/a>/,
            () => `<h2 class="text-4 font-bold">${title}</h2>${links.map(([text, href]) => `<a href="${SITE}${href}">${text}</a>`).join('')}`);
    }
    const left = result.slice(result.indexOf('<body')).match(/\[PLACEHOLDER:[^\]]*\]|href="#"/g);
    if (left) throw new Error(`Unfilled in the shell: ${[...new Set(left)].join(', ')}`);
    return result;
};
const built = shell(readFileSync(out, 'utf8'))
    .replace('<!doctype html>', () => `<!doctype html>
<!-- EXAMPLE: a filled product page, generated by tools/pdp-example.mjs from pages/pdp.html; do not edit by hand.
     Facts and photos: tuinmaximaal.nl (2026-12-07) and the pdp-cro v14 prototype. Generated stand-ins:
${STAND_INS.map((line) => `     - ${line}`).join('\n')} -->`)
    .replace('<title>PROTOTYPE · Tuinmaximaal</title>', `<title>${name} | Tuinmaximaal</title>`);
writeFileSync(out, built);
