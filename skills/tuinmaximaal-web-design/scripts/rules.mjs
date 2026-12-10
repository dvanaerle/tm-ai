// House-style rules that markup alone can show, shared by check-prototype.mjs (prototypes and snippets).
// Each message states the rule and the fix, so the rule lives here instead of in the prose.
// lint(html) returns [{ level: 'error' | 'warn', rule, message, where }].

const SIZES = new Set(['2.5', '3', '3.5', '3.75', '4', '4.5', '4.75', '5', '5.5', '6', '7']);
const ORANGE = /^(?:bg|text|border|ring|from|via|to|fill|stroke|decoration)-(?:tmx-primary-orange|price|heading-highlight)(?:\/\d+)?$/;
const TAILWIND_HUES = /^(?:bg|text|border(?:-[trblxyse])?|ring|outline|from|via|to|fill|stroke|divide|decoration|accent|caret|shadow|placeholder)-(?:slate|gray|zinc|neutral|red|orange|amber|yellow|lime|green|emerald|teal|cyan|sky|blue|indigo|violet|purple|fuchsia|pink|rose|black)(?:-\d+)?(?:\/\d+)?$/;
const COLOURED_SURFACE = /^bg-(?:container-beige|tmx-secondary-beige|tmx-secondary-sand|tmx-primary-green|header)$/;
const QUOTE_CTA = /\b(?:offerte|quote|angebot|devis|wycen\w*)\b/i;
const CONFIGURATOR_CTA = /configur|konfigur|samenstellen|\bstel\b.*\bsamen\b/i;
const CART_CTA = /winkelwagen|winkelmand|warenkorb|panier|koszyk|\b(?:add to|in) (?:cart|basket)\b/i;
const EMOJI = /(?![©®™])\p{Extended_Pictographic}/u;

// Strip variant prefixes (md:, hover:, group-open:) and the important mark, keeping the utility.
const base = (cls) => cls.replace(/^(?:[^:[\]]+:)+/, '').replace(/^!|!$/g, '');
// A state prefix (hover:, active:, focus:) colours an interaction, not a surface
const stateful = (cls) => /(?:^|:)(?:hover|active|focus|focus-visible|focus-within|group-hover|aria-[\w-]+|data-[\w-]+):/.test(cls);
const MEDIA = /<(?:img|video|picture|iframe|svg|canvas)\b/i;

const VOID = new Set(['area', 'base', 'br', 'col', 'embed', 'hr', 'img', 'input', 'link', 'meta', 'source', 'track', 'wbr', 'path', 'circle', 'rect', 'line', 'polyline', 'polygon', 'use', 'stop']);

/** Every element with its classes, parent and inner markup, from a tolerant pass over the tags. */
function elements(html) {
    const out = [];
    const stack = [];
    for (const match of html.matchAll(/<(\/?)([a-zA-Z][\w-]*)\b((?:[^>"']|"[^"]*"|'[^']*')*)>/g)) {
        const [whole, closing, rawTag, attrs] = match;
        const tag = rawTag.toLowerCase();
        if (closing) {
            closeTag(stack, tag, html, match.index);
            continue;
        }
        const classes = classList(attrs);
        const el = { tag, attrs, classes, utils: classes.map(base), inner: '', parent: stack.at(-1) ?? null, index: match.index, end: match.index + whole.length };
        out.push(el);
        if (!VOID.has(tag) && !/\/\s*$/.test(attrs)) stack.push(el);
    }
    for (const el of stack) el.inner = html.slice(el.end);
    return out;
}

function closeTag(stack, tag, html, at) {
    const open = stack.map((e) => e.tag).lastIndexOf(tag);
    if (open >= 0) for (const el of stack.splice(open)) el.inner = html.slice(el.end, at);
}

function classList(attrs) {
    const raw = attrs.match(/\bclass(?:Name)?=(?:"([^"]*)"|'([^']*)'|\{`([^`]*)`\})/);
    return raw ? (raw[1] ?? raw[2] ?? raw[3]).split(/\s+/).filter(Boolean) : [];
}

const bordered = (el) => el.utils.some((c) => /^border(?:-\d+)?$/.test(c)) && !el.utils.includes('border-0');
const rounded = (el) => el.utils.some((c) => /^rounded-(?!none|0$)/.test(c));
const padded = (el) => el.utils.some((c) => /^p[xy]?-(?!0$)/.test(c));
const surface = (el) => el.utils.find((c) => /^bg-(?:white|container-beige|tmx-secondary-beige|tmx-secondary-sand|tmx-primary-green|tmx-neutral-lightestGrey)$/.test(c)) ?? 'bg-white';
const isCard = (el) => (bordered(el) || el.utils.some((c) => /^shadow-(?:sm|md|lg|xl|2xl)$|^shadow$/.test(c)) || (el.utils.some((c) => /^bg-/.test(c)) && rounded(el))) && padded(el) && !['input', 'select', 'textarea', 'table', 'button', 'a', 'label'].includes(el.tag) && !el.utils.includes('button');

const text = (html) => html.replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').trim();
const describe = (el) => `<${el.tag}${el.classes.length ? ` class="${el.classes.slice(0, 6).join(' ')}${el.classes.length > 6 ? ' …' : ''}"` : ''}>`;

// One rule per utility class: [rule, level, test(utility, class), message(class)]
const CLASS_RULES = [
    ['has-variant', 'error', (b, c) => c.includes('has-['), (c) => `${c}: copy the choice card from components/choice-card.html`],
    ['arbitrary-value', 'error', (b, c) => !c.includes('has-[') && /\[[^\]]*\]/.test(b), (c) => `${c}: arbitrary value; use the theme's scale and tokens`],
    ['button-class', 'error', (b) => /^btn(?:-[\w-]+)?$/.test(b), (c) => `${c}: the old theme's button; copy components/button.html: button with button-primary, -secondary, -tertiary or -transparent, sized button-s, -l, -xl or -2xl`],
    ['off-palette', 'error', (b) => TAILWIND_HUES.test(b), (c) => `${c}: colours are tmx-* and the semantic theme classes; for a neutral the theme lacks use stone-200/500/600 or stone-100 fills`],
    ['surface', 'error', (b, c) => b === 'bg-tmx-secondary-bone' && !stateful(c), (c) => `${c}: bone is the shell's mobile-menu divider and a pressed state only; surfaces are white, beige and sand (plus one green block)`],
    ['orange-text', 'error', (b) => /^text-(?:tmx-primary-orange|price|heading-highlight)$/.test(b), (c) => `${c}: orange is never text or a link colour; use green, and the orange chip for a highlight`],
    ['gradient-text', 'error', (b) => b === 'bg-clip-text', (c) => `${c}: no gradient text; emphasis comes from weight, size and the orange highlight`],
    ['shadow', 'error', (b) => /^(?:shadow(?:-(?:2xs|xs|sm|md|lg|xl|2xl|inner))?|drop-shadow(?:-\w+)?|inset-shadow(?:-\w+)?)$/.test(b), (c) => `${c}: no decorative shadows; depth comes from surfaces. shadow-arrow is for floating elements, shadow-1px for a selected outline`],
    ['glass', 'error', (b) => /^(?:backdrop-\w+(?:-\w+)?|blur(?:-\w+)?)$/.test(b) && b !== 'blur-none', (c) => `${c}: no glass or blur`],
    ['side-stripe', 'error', (b) => /^border-[lrse]-(?:[2-9]|\d{2,})$/.test(b), (c) => `${c}: no coloured side stripes; a status is a tinted .message with an icon`],
    ['dark-theme', 'error', (b, c) => /^dark:/.test(c), (c) => `${c}: the theme is always light`],
    ['container', 'error', (b) => /^(?:min-)?w-screen$/.test(b), (c) => `${c}: content and images stay inside the container; only colour bands run full width`],
    ['font', 'error', (b) => /^font-(?:serif|mono)$/.test(b), (c) => `${c}: one family, ArticulatCF (font-body)`],
    ['motion', 'error', (b) => b === 'animate-bounce' || /^ease-(?:in|linear)$/.test(b), (c) => `${c}: motion is 100–300ms ease-out or ease-in-out, never bounce`],
    ['motion', 'error', (b) => /^duration-(\d+)$/.test(b) && (+b.slice(9) > 300 || +b.slice(9) < 100), (c) => `${c}: keep durations between 100 and 300ms`],
    ['type-size', 'warn', (b) => b === 'text-sm', (c) => `${c}: the theme's own 14px; the scale name is text-3.5`],
    ['type-size', 'error', (b) => /^text-(\d+(?:\.\d+)?|xs|lg|\d?xl)$/.test(b) && !SIZES.has(b.slice(5)), (c) => `${c}: font sizes are text-2.5, 3, 3.5, 3.75, 4, 4.5, 4.75, 5, 5.5, 6 and 7 (28px, the largest)`],
    ['type-size', 'warn', (b) => b === 'text-base', (c) => `${c}: running text is text-3.75 (15px); text-4 for inputs and buttons`],
    ['radius', 'warn', (b) => /^rounded-(?:xs|sm|md|lg|xl|2xl|3xl|4xl)$/.test(b), (c) => `${c}: radii are the theme's numeric scale: rounded-1 for controls and messages, rounded-2 for tiles and cards`],
    ['tilt', 'error', (b) => /^-?rotate-\d+$/.test(b) && !['-rotate-2', 'rotate-0', 'rotate-90', '-rotate-90', 'rotate-180'].includes(b), (c) => `${c}: the only tilt is −2° (-rotate-2); icons may turn 90° or 180°`],
];

const borderClass = (c) => /^border(?:-[trblxyse])?(?:-\d+)?$/.test(c) && !/^border(?:-[trblxyse])?-0$/.test(c);
const inlineStyle = (el) => (el.attrs.match(/\bstyle=(?:"([^"]*)"|'([^']*)')/) ?? []).slice(1).find((v) => v !== undefined);

// One rule per element: each returns [level, rule, message] or nothing
const ELEMENT_RULES = [
    // Gradients: only the image-tile scrim (black to transparent) and the theme's read-more fade
    ({ has }) => has((c) => /^bg-(?:gradient|linear|radial|conic)-/.test(c) && c !== 'bg-gradient-showMore') && !(has((c) => /^from-tmx-primary-black\/\d+$/.test(c)) && has((c) => c === 'to-transparent'))
        && ['error', 'gradient', 'decorative gradient; the only gradients are the image-tile scrim (from-tmx-primary-black/60 to transparent) and bg-gradient-showMore'],
    ({ isAction, has }) => isAction && has((c) => ORANGE.test(c) && c.startsWith('bg-')) && ['error', 'orange-action', 'orange never fills a button or colours an action; the primary action is button-primary'],
    // Stand-ins: an image area holds a photo, or the block goes without it; never an empty grey box
    ({ el, has }) => has((c) => /^aspect-/.test(c)) && has((c) => /^bg-(?:stone-(?:50|100|200|300)|tmx-neutral-(?:lightGrey|lightestGrey))$/.test(c)) && !MEDIA.test(el.inner) && !el.classes.includes('image-placeholder')
        && ['error', 'empty-image', 'an empty grey image box; use the live shop\'s photo, or lay the block out without the image'],
    ({ el, u, has }) => u.has('-rotate-2') && !has((c) => /^(?:bg-(?:price|tmx-primary-orange|heading-highlight)|heading-highlight|paragraph-highlight|price)$/.test(c)) && !/\b(?:heading-highlight|paragraph-highlight|price)\b/.test(el.inner.slice(0, 400))
        && ['warn', 'tilt', '-rotate-2 belongs on a heading or paragraph highlight, a price box or a promo label only'],
    ({ u }) => u.has('-rotate-2') && (u.has('heading-highlight') || u.has('paragraph-highlight')) && ['error', 'tilt', 'the theme already tilts .heading-highlight and .paragraph-highlight; -rotate-2 on top makes −4°'],
    ({ u, has }) => u.has('line-through') && has((c) => /^bg-(?:price|tmx-primary-orange)$/.test(c)) && ['error', 'old-price', 'the struck-through old price has no chip and no tilt'],
    ({ el, u }) => /^h[3-6]$/.test(el.tag) && u.has('font-black') && ['error', 'heading-weight', `font-black is for h1 and h2 only; ${el.tag} is bold or semibold`],
    ({ u }) => u.has('message') && ['error', 'message-class', "the old theme's .message; copy components/message.html: .alert with a status (alert-info, -success, -warning, -error), tinted or alert-outline"],
    ({ u, has }) => u.has('alert') && !u.has('alert-outline') && has(borderClass) && ['error', 'message-border', 'a tinted alert has no border: its tint, the -strong text and the icon carry it; the outlined look is alert-outline'],
    // Controls (a, button, label) own their selected border; a box doesn't. The intro link card is the exception.
    ({ el, u, has, isAction }) => has(borderClass) && el.classes.some((c) => COLOURED_SURFACE.test(base(c)) && !stateful(c)) && !isAction && el.tag !== 'label' && !(u.has('border-2') && u.has('border-r-0') && u.has('border-tmx-secondary-sand'))
        && ['error', 'coloured-border', 'a beige, sand or green box has no border: its tone separates it (the intro link card is the one exception)'],
    // A product colour swatch (an inline background on an element without text) is data, not styling
    ({ el }) => {
        const style = inlineStyle(el);
        const swatch = style && /^\s*(?:background(?:-color)?\s*:\s*[^;]+;?\s*)+$/i.test(style) && !text(el.inner);
        return style && !swatch && /#[0-9a-f]{3,8}\b|rgba?\(|hsla?\(|font-size|box-shadow|transform|font-family/i.test(style) && ['error', 'inline-style', 'inline colour, size, shadow or transform; use theme classes'];
    },
    // Boxes: one level of nesting, only onto a different surface; no square bordered wrappers on white
    ({ el }) => {
        if (!isCard(el)) return null;
        for (let p = el.parent; p; p = p.parent) {
            if (isCard(p) && surface(p) === surface(el)) return ['error', 'nested-box', `a box inside a box of the same surface (${surface(el)}); nest only white cards in a beige or sand box, one level deep, or drop the wrapper`];
        }
        return null;
    },
    ({ el }) => bordered(el) && padded(el) && !rounded(el) && !['input', 'select', 'textarea', 'table', 'td', 'th', 'tr', 'hr', 'fieldset'].includes(el.tag) && !el.utils.includes('button')
        && ['error', 'boxed-content', 'a square bordered box: plain content on white stands on whitespace; a repeated card or filter box is white, 1px light grey, rounded-2'],
    ({ el, isAction }) => isAction && QUOTE_CTA.test(text(el.inner))
        && ['error', 'quote-cta', `"${text(el.inner).slice(0, 60)}": no quote-request CTA; "offerte" is a payment method in the checkout. Verandas and structures go to the configurator, everything else to the cart`],
];

// Rules over the whole markup: each returns findings
const PAGE_RULES = [
    // Eyebrows: a small uppercase or letter-spaced label directly above a heading
    (html) => [...html.matchAll(/<(p|span|div|small|strong)\b([^>]*)>([^<]{1,60})<\/\1>\s*<h[1-6]\b/g)]
        .filter((m) => /\b(?:uppercase|tracking-(?:wide|wider|widest)|paragraph-tiny)\b/.test(m[2]))
        .map((m) => ({ level: 'error', rule: 'eyebrow', message: `"${m[3].trim()}": no eyebrow or kicker label above a heading; the heading carries the point, a highlight inside it the emphasis`, where: `<${m[1]}>` })),
    (html) => html.split('\n').map((line, i) => [line.replace(/<[^>]*>/g, ''), i + 1]).filter(([visible]) => EMOJI.test(visible))
        .map(([visible, number]) => ({ level: 'error', rule: 'emoji', message: `line ${number}: emoji used as an icon; use the block's icon or {{mingcute:…}}`, where: visible.trim().slice(0, 40) })),
    (html) => [...html.matchAll(/<style\b[^>]*>([\s\S]*?)<\/style>/g)].filter(([, css]) => /#[0-9a-fA-F]{3,8}\b|rgba?\(|hsla?\(/.test(css.replace(/\/\*[\s\S]*?\*\//g, '')))
        .map(() => ({ level: 'error', rule: 'inline-style', message: 'hard-coded colour in a style block; @apply theme classes', where: '<style>' })),
];

// Per view: one primary action, at most one green block
const VIEW_RULES = [
    (els) => {
        const n = els.filter((el) => el.utils.includes('button-primary')).length;
        return n > 1 && { level: 'warn', rule: 'one-primary', message: `${n} primary buttons; one primary action per view (a sticky bar repeating the same action is fine)`, where: '' };
    },
    (els) => {
        const n = els.filter((el) => el.utils.some((c) => c === 'bg-tmx-primary-green' || c === 'bg-header')).length;
        return n > 1 && { level: 'warn', rule: 'green-block', message: `${n} green blocks; at most one green emphasis block per page`, where: '' };
    },
    (els) => {
        const actions = els.filter((el) => el.tag === 'a' || el.tag === 'button' || el.utils.includes('button')).map((el) => text(el.inner));
        return actions.some((t) => CONFIGURATOR_CTA.test(t)) && actions.some((t) => CART_CTA.test(t))
            && { level: 'warn', rule: 'purchase-path', message: 'a configurator action and a cart action in one view; verandas and structures buy only through the configurator, other products only through the cart', where: '' };
    },
];

export function lint(html) {
    const els = elements(html);
    const findings = els.flatMap(lintElement);
    for (const check of PAGE_RULES) findings.push(...check(html));
    findings.push(...VIEW_RULES.map((check) => check(els)).filter(Boolean));
    return dedupe(findings);
}

function lintElement(el) {
    const u = new Set(el.utils);
    const ctx = { el, u, has: (test) => el.utils.some(test), isAction: el.tag === 'a' || el.tag === 'button' || u.has('button') };
    const where = describe(el);
    const fromClasses = el.classes.flatMap((cls) => CLASS_RULES.filter(([, , test]) => test(base(cls), cls)).map(([rule, level, , message]) => ({ level, rule, message: message(cls), where })));
    const fromElement = ELEMENT_RULES.map((check) => check(ctx)).filter(Boolean).map(([level, rule, message]) => ({ level, rule, message, where }));
    return [...fromClasses, ...fromElement];
}

function dedupe(findings) {
    const seen = new Map();
    for (const f of findings) {
        const key = `${f.level}|${f.rule}|${f.message}`;
        if (seen.has(key)) seen.get(key).count++;
        else seen.set(key, { ...f, count: 1 });
    }
    return [...seen.values()];
}

/** The content of each `<section data-variant>`, with nested sections kept inside their variant. */
export function variantSections(html) {
    const out = [];
    const open = /<section\b[^>]*\bdata-variant=["']([^"']+)["'][^>]*>/g;
    for (const match of html.matchAll(open)) {
        let depth = 1;
        const tags = /<(\/?)section\b[^>]*>/g;
        tags.lastIndex = match.index + match[0].length;
        let tag;
        while (depth > 0 && (tag = tags.exec(html))) depth += tag[1] ? -1 : 1;
        out.push({ key: match[1], html: html.slice(match.index, tag ? tag.index + tag[0].length : html.length) });
    }
    return out;
}
