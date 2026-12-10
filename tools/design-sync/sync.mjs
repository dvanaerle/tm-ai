#!/usr/bin/env node
/**
 * Regenerates the web design skill's DESIGN.md front matter, the generated regions of
 * its prose and the prototype stylesheet (assets/theme.css) from the Tuinmaximaal `base` theme
 * (Tailwind CSS v4), copies the theme logo, then checks the prose for drift, compiles the
 * stylesheet and lints DESIGN.md.
 *
 * Usage: npm run design:sync -- [themePath] [--skill-dir <dir>]
 *
 * Read-only towards the theme repo: it reads the theme's tokens.css and component CSS. Prose
 * outside the `design-sync` regions is kept as written, but every value it quotes is checked
 * against the theme.
 */
import { createRequire } from 'node:module';
import { existsSync, readdirSync, readFileSync, writeFileSync } from 'node:fs';
import { dirname, join, resolve } from 'node:path';
import { parseArgs } from 'node:util';
import { compile } from 'tailwindcss';
import { lint } from '@google/design.md/linter';
import { skillDir as defaultSkillDir, emailSkillDir, presentSkillDir } from '../design-skill.mjs';
import { presentTokensCss } from './present-tokens.mjs';

const workspace = resolve(import.meta.dirname, '../..');
const defaultThemePath = resolve(workspace, '../ecom2-m2-magento/app/design/frontend/Tuinmaximaal/base');

const { values, positionals } = parseArgs({
    allowPositionals: true,
    options: { 'skill-dir': { type: 'string' } },
});

const themePath = resolve(positionals[0] ?? process.env.TM_THEME_PATH ?? defaultThemePath);
const skillDir = resolve(values['skill-dir'] ?? defaultSkillDir);
const tailwindDir = join(themePath, 'web/tailwind');
const read = (file) => readFileSync(join(tailwindDir, file), 'utf8').replace(/\r\n/g, '\n');
// `theme/…` paths are the theme's own component CSS; the rest live in components/
const css = (file) => read(file.startsWith('theme/') ? file : join('components', file));

// --- CSS blocks --------------------------------------------------------------------

/** Returns the body of the first `selector { … }` block in `source`, braces balanced. */
const block = (source, selector) => {
    const match = new RegExp(`${selector}\\s*\\{`, 'm').exec(source);
    if (!match) throw new Error(`Selector ${selector} not found in theme CSS`);
    let depth = 1;
    let index = match.index + match[0].length;
    const start = index;
    while (depth > 0) {
        if (source[index] === '{') depth++;
        if (source[index] === '}') depth--;
        index++;
    }
    return source.slice(start, index - 1);
};

/** Classes applied by a block itself, including `& { … }` blocks but not other nested selectors. */
const applied = (body) => {
    let own = '';
    let inner = '';
    let keep = false;
    let depth = 0;
    for (const char of body) {
        if (depth === 0) {
            if (char !== '{') {
                own += char;
                continue;
            }
            const statementEnd = own.lastIndexOf(';') + 1;
            keep = own.slice(statementEnd).trim() === '&';
            own = own.slice(0, statementEnd);
            inner = '';
            depth = 1;
            continue;
        }
        if (char === '{') depth++;
        if (char === '}') depth--;
        if (depth > 0) inner += char;
        else if (keep) own += inner;
    }
    return [...own.matchAll(/@apply([^;]+);/g)].flatMap(([, list]) => list.trim().split(/\s+/));
};

const classesOf = (source, ...selectors) => applied(selectors.reduce(block, source));

// --- Theme tokens (tokens.css @theme) ----------------------------------------------

const tokensCss = read('tokens.css');
const vars = Object.fromEntries([...block(tokensCss, '@theme').matchAll(/--([\w\\./-]+):\s*([^;]+);/g)]
    .map(([, name, value]) => [name.replace(/\\/g, ''), value.trim()]));
const pick = (prefix, skip = () => false) => Object.fromEntries(Object.entries(vars)
    .filter(([name]) => name.startsWith(prefix) && !skip(name))
    .map(([name, value]) => [name.slice(prefix.length), value]));

const fontSize = Object.fromEntries(Object.entries(pick('text-', (name) => name.startsWith('text-color-') || name.endsWith('--line-height')))
    .map(([key, size]) => [key, [size, vars[`text-${key}--line-height`] ?? '1.5']]));

const theme = {
    colors: pick('color-'),
    textColor: pick('text-color-'),
    backgroundColor: pick('background-color-'),
    borderColor: pick('border-color-'),
    ringColor: pick('ring-color-'),
    fontSize,
    lineHeight: pick('leading-'),
    borderRadius: pick('radius-'),
};

/** v4 spacing: numeric keys are multiples of --spacing, named keys come from --spacing-*. */
const spacingUnit = parseFloat(vars.spacing ?? '0.25rem');
const spacingValue = (key) => vars[`spacing-${key}`] ?? (/^\d+(\.\d+)?$/.test(key) ? `${parseFloat(key) * spacingUnit}rem` : undefined);

const normalizeHex = (value) => value.toUpperCase().replace(/^#(\w)(\w)(\w)$/, '#$1$1$2$2$3$3');

const colors = Object.fromEntries(Object.entries(theme.colors).filter(([name]) => name.startsWith('tmx-')));
const colorRefByHex = Object.fromEntries(Object.entries(colors).reverse().map(([name, value]) => [normalizeHex(value), `{colors.${name}}`]));
const statuses = [...new Set(Object.keys(colors).map((name) => name.match(/^tmx-status-([a-z]+)/)?.[1]).filter(Boolean))];

/** v4 resolves `bg-x` from --background-color-x first, then --color-x. */
const colorRef = (map, path) => {
    const value = path === 'white' ? '#FFFFFF' : map[path] ?? theme.colors[path];
    if (!value) throw new Error(`Colour "${path}" not found in the theme tokens`);
    if (value === 'transparent') return value;
    const ref = colorRefByHex[normalizeHex(value)];
    if (!ref) throw new Error(`Colour "${path}" (${value}) is not a tmx colour`);
    return ref;
};

const rem = (value) => `${value}rem`;
const spacingRem = (key) => {
    const value = spacingValue(key);
    if (!value) throw new Error(`Spacing "${key}" not found in the theme tokens`);
    return parseFloat(value);
};

// --- Class → token translation -----------------------------------------------

const weights = { normal: 400, medium: 500, semibold: 600, bold: 700, black: 900 };

const typographyOf = (classes) => {
    const typography = { fontFamily: 'ArticulatCF' };
    for (const name of classes) {
        const size = name.match(/^text-(base|\d+(?:\.\d+)?)$/)?.[1];
        if (size && theme.fontSize[size]) {
            const [fontSize, lineHeight] = theme.fontSize[size];
            // A quoted unitless lineHeight survives the linter parser; a bare YAML number is dropped
            Object.assign(typography, { fontSize, lineHeight: String(lineHeight) });
        }
        const leading = name.match(/^leading-(.+)$/)?.[1];
        if (leading && theme.lineHeight[leading]) typography.lineHeight = theme.lineHeight[leading];
        const weight = weights[name.match(/^font-(\w+)$/)?.[1]];
        if (weight) typography.fontWeight = weight;
    }
    return typography;
};

/**
 * Translates theme utility classes into a DESIGN.md component plus optional `-border` and `-ring`
 * companions, since the spec has no border or ring properties: their backgroundColor is the stroke
 * colour, `size` the stroke width (`height` for a bottom-only border).
 */
const componentOf = (classes) => {
    const component = {};
    const border = {};
    const ring = {};
    const padding = { t: 0, r: 0, b: 0, l: 0 };
    let hasPadding = false;

    for (const name of classes) {
        let match;
        if ((match = name.match(/^bg-(.+)$/)) && !name.startsWith('bg-none')) {
            const background = colorRef(theme.backgroundColor, match[1]);
            if (background !== 'transparent') component.backgroundColor = background;
        } else if ((match = name.match(/^text-(.+)$/)) && !theme.fontSize[match[1]] && match[1] !== 'base' && !['center', 'left', 'right'].includes(match[1])) {
            component.textColor = colorRef(theme.textColor, match[1]);
        } else if (name === 'border') {
            border.size = '1px';
        } else if ((match = name.match(/^border-b-(\d+)$/))) {
            border.height = `${match[1]}px`;
        } else if ((match = name.match(/^border-(.+)$/)) && match[1] !== 'transparent') {
            border.backgroundColor = colorRef(theme.borderColor, match[1]);
        } else if ((match = name.match(/^ring-(\d+)$/))) {
            ring.size = `${match[1]}px`;
        } else if ((match = name.match(/^ring-([^/]+)(?:\/\d+)?$/)) && !name.startsWith('ring-offset')) {
            ring.backgroundColor = colorRef(theme.ringColor, match[1]);
        } else if ((match = name.match(/^size-(.+)$/)) && spacingValue(match[1])) {
            component.size = spacingValue(match[1]);
        } else if ((match = name.match(/^rounded-(.+)$/)) && theme.borderRadius[match[1]]) {
            component.rounded = `{rounded.${match[1]}}`;
        } else if ((match = name.match(/^p([xytrbl]?)-(.+)$/)) && spacingValue(match[2])) {
            hasPadding = true;
            const sides = { '': 'trbl', x: 'rl', y: 'tb' }[match[1]] ?? match[1];
            for (const side of sides) padding[side] = spacingRem(match[2]);
        }
    }

    if (hasPadding) {
        const { t, r, b, l } = padding;
        const parts = t === b && r === l ? (t === r ? [t] : [t, r]) : r === l ? [t, r, b] : [t, r, b, l];
        component.padding = parts.map((value) => (value === 0 ? '0px' : rem(value))).join(' ');
    }

    return {
        component,
        border: border.backgroundColor ? border : null,
        ring: ring.backgroundColor ? ring : null,
    };
};

// --- Tokens --------------------------------------------------------------------

const headingCss = css('typography-utilities.css');
const typographyCss = css('typography.css');
const buttonCss = css('button.css');
const formsCss = css('forms.css');
const messagesCss = css('messages.css');
const pricesCss = css('product-prices.css');
// The top-level .form-textarea rule inside forms.css's @layer block, not the one nested under .control
const formTextarea = '\\n {4}\\.form-textarea';

const typography = {
    ...Object.fromEntries([1, 2, 3, 4, 5, 6].map((level) => [`h${level}`, typographyOf(classesOf(headingCss, `@utility heading-${level}`))])),
    'body-md': typographyOf(['text-base', 'font-normal']),
    'paragraph-sm': typographyOf(classesOf(typographyCss, '\\.paragraph-sm')),
    'paragraph-esm': typographyOf(classesOf(typographyCss, '\\.paragraph-esm')),
    'paragraph-tiny': typographyOf(classesOf(typographyCss, '\\.paragraph-tiny')),
    'paragraph-highlight': typographyOf(['text-base', ...classesOf(typographyCss, '\\.paragraph-highlight')]),
    'button-label': typographyOf(classesOf(buttonCss, '@utility btn')),
    'button-label-lg': typographyOf([...classesOf(buttonCss, '@utility btn'), ...classesOf(buttonCss, '@utility btn-size-lg')]),
    'form-label': typographyOf(classesOf(formsCss, '\\.field', '& > label, & > \\.label')),
    'form-input': typographyOf(classesOf(formsCss, formTextarea)),
    message: typographyOf(classesOf(messagesCss, '^\\.message')),
    price: typographyOf(['text-base', ...classesOf(pricesCss, '^\\.price-container', '\\.price')]),
    ...Object.fromEntries(Object.keys(theme.fontSize).filter((key) => key !== 'base').map((key) => [`text-${key}`, typographyOf([`text-${key}`])])),
};

const rounded = Object.fromEntries(Object.entries(theme.borderRadius).map(([key, value]) => [key, value.replace(/^(\d+)\.0rem$/, '$1rem')]));

const spacingSteps = ['0.5', '1', '1.5', '2', '2.5', '3', '4', '5', '6', '8', '10', '12', '15', '16', '20', '24'];
const spacing = Object.fromEntries(spacingSteps.map((key) => [key, spacingValue(key)]));

// --- Components ------------------------------------------------------------------

const components = {};
const add = (name, classes, extra = {}) => {
    const { component, border, ring } = componentOf(classes);
    if (Object.keys(component).length > 0) components[name] = { ...component, ...extra };
    if (border) components[`${name}-border`] = border;
    if (ring) components[`${name}-ring`] = ring;
};

const btn = classesOf(buttonCss, '@utility btn').filter((name) => !name.startsWith('text-white'));
for (const variant of ['primary', 'secondary', 'tertiary']) {
    const typographyRef = { typography: '{typography.button-label}' };
    add(`button-${variant}`, [...btn, ...classesOf(buttonCss, `@utility btn-${variant}`)], typographyRef);
    add(`button-${variant}-hover`, classesOf(buttonCss, `@utility btn-${variant}`, '&:hover[^{]*'));
}

add('form-input', classesOf(formsCss, formTextarea), { typography: '{typography.form-input}' });
add('form-input-hover', classesOf(formsCss, formTextarea, '&:hover[^{]*'));
add('form-input-focus', classesOf(formsCss, formTextarea, '&:focus'));
add('form-input-error', classesOf(formsCss, formTextarea, '\\.field-error &'));
add('form-input-success', classesOf(formsCss, formTextarea, '\\.field-success &'));
add('form-label', classesOf(formsCss, '\\.field', '& > label, & > \\.label'), { typography: '{typography.form-label}' });
add('form-error-message', classesOf(formsCss, '\\.field', '& > \\.messages'));
add('form-choice', classesOf(formsCss, '\\.filter-row', '& > input'));
add('form-choice-checked', classesOf(formsCss, '\\.filter-row', '& > input', '&:checked'));

add('message-notice', classesOf(messagesCss, '^\\.message'), { typography: '{typography.message}' });
for (const status of ['error', 'success', 'info', 'warning']) {
    add(`message-${status}`, [...classesOf(messagesCss, '^\\.message'), ...classesOf(messagesCss, '^\\.message', `&\\.${status}`)], { typography: '{typography.message}' });
    add(`message-${status}-icon`, classesOf(messagesCss, '^\\.message', `&\\.${status}`, '& > svg'));
}
for (const status of statuses) {
    add(`field-hint-${status}`, [`text-tmx-status-${status}-text`]);
    add(`status-${status}-accent`, [`text-tmx-status-${status}`]);
}

add('heading-highlight', classesOf(typographyCss, '\\.heading-highlight'));
add('paragraph-highlight', classesOf(typographyCss, '\\.paragraph-highlight'), { typography: '{typography.paragraph-highlight}' });
add('price-box', classesOf(pricesCss, '^\\.price-container', '\\.price'), { typography: '{typography.price}' });

// Magento_Catalog/templates/product/list/item.phtml styles the tile with utility classes in the markup,
// so it has no component CSS to read; this is the one place that mirrors it, with DESIGN.md's card padding for its py-3 px-4.
const productTile = {
    '.product-tile': ['flex', 'flex-col', 'h-full', 'border', 'border-productTile', 'rounded-2', 'overflow-hidden', 'transition-colors', 'hover:border-productTile-hover', 'hover:shadow-1px'],
    '.product-tile-info': ['bg-white', 'flex', 'flex-col', 'grow', 'p-4'],
    '.product-tile-name': ['font-semibold', 'text-3.75', 'lg:text-base', 'line-clamp-3'],
};
const hoverOf = (classes) => classes.filter((name) => name.startsWith('hover:')).map((name) => name.slice('hover:'.length));

add('product-tile', [...productTile['.product-tile'], ...productTile['.product-tile-info'], 'text-body']);
add('product-tile-hover', ['border', ...hoverOf(productTile['.product-tile'])]);
// Cheatsheet (selected card)
add('selected-card', ['border', 'border-form-input-choice-active', 'bg-tmx-primary-lighterGreenSubtle']);

add('page', ['bg-white', 'text-body'], { typography: '{typography.body-md}' });
add('link', ['text-link']);
add('link-hover', ['text-link-hover']);
add('link-hover-secondary', ['text-link-secondHover']);
add('header', ['bg-header', 'text-white']);
add('header-search', ['bg-header-search']);
add('header-service-link', ['text-header-serviceLink']);
add('header-cart-count-badge', ['bg-header-cartCount']);
add('header-login-logged-out', ['bg-header-login-loggedOut']);
add('header-login-logged-in', ['bg-header-login-loggedIn']);
add('logo', ['border', 'border-logo']);
add('menu', ['bg-menu', 'text-menu']);
add('menu-mobile', ['bg-menu-mobile', 'border', 'border-menuMobile']);
add('menu-item-active', ['bg-menu-activeMenuItem']);
add('usps', ['bg-usps', 'border', 'border-usps']);
add('usps-mobile', ['bg-usps-mobile']);
add('category', ['bg-category']);
add('content-block', ['border', 'border-contentBlock']);
add('footer', ['bg-footer', 'text-white']);
add('show-more', ['text-showMore']);
add('slider-dot', ['bg-sliderDots']);
add('slider-dot-active', ['bg-sliderDots-active']);
add('pager', ['bg-pager']);
add('search-suggestion-hover', ['bg-mirasvitSearch-suggestionsHover']);
add('read-only-value', ['bg-tmx-neutral-lightestGrey', 'text-body']);
// Used at 10% opacity (bg-tmx-primary-blue/10, bg-tmx-primary-mediumGreen/10) behind green text
add('pdp-info-note', ['bg-tmx-primary-blue']);
add('blog-category-tag', ['bg-tmx-primary-mediumGreen']);
add('gallery-zoom-icon', ['text-tmx-neutral-darkGrey']);
add('palette-yellow', ['bg-tmx-primary-yellow']);

// --- DESIGN.md -------------------------------------------------------------------

const frontMatter = {
    version: 'alpha',
    name: 'Tuinmaximaal',
    description: 'Generated from the Tuinmaximaal base theme by tools/design-sync/sync.mjs. Do not edit the front matter by hand.',
    colors: { primary: colors['tmx-primary-lighterGreen'], ...colors },
    typography,
    rounded,
    spacing,
    components,
};

// JSON scalars are valid YAML, so keys and values are emitted JSON-quoted.
const toYaml = (value, indent = '') => Object.entries(value).map(([key, item]) =>
    typeof item === 'object'
        ? `${indent}${JSON.stringify(key)}:\n${toYaml(item, `${indent}  `)}`
        : `${indent}${JSON.stringify(key)}: ${JSON.stringify(item)}`,
).join('\n');

/** Replaces the content between `<!-- design-sync:name -->` and `<!-- /design-sync:name -->`. */
const replaceRegion = (text, name, content, { inline = false } = {}) => {
    const open = `<!-- design-sync:${name} -->`;
    const close = `<!-- /design-sync:${name} -->`;
    const start = text.indexOf(open);
    const end = text.indexOf(close);
    if (start < 0 || end < start) throw new Error(`Region ${open} … ${close} not found`);
    const gap = inline ? '' : '\n';
    return `${text.slice(0, start + open.length)}${gap}${content}${gap}${text.slice(end)}`;
};

const px = (value) => `${parseFloat(value) * 16}px`;

const headingTable = [
    '| Level | Class | Size / line-height | Weight |',
    '|---|---|---|---|',
    ...[1, 2, 3, 4, 5, 6].map((level) => {
        const size = classesOf(headingCss, `@utility heading-${level}`).find((name) => theme.fontSize[name.slice('text-'.length)]);
        const { fontSize, lineHeight, fontWeight } = typography[`h${level}`];
        return `| h${level} | \`.heading-${level}\` → \`${size}\` | ${px(fontSize)} / ${lineHeight} | ${fontWeight} |`;
    }),
].join('\n');

const fontSizeList = Object.keys(theme.fontSize)
    .filter((key) => key !== 'base')
    .sort((a, b) => parseFloat(a) - parseFloat(b))
    .map((key) => {
        const [size, lineHeight] = theme.fontSize[key];
        return `\`text-${key}\` ${px(size)}${lineHeight === '1' ? ' (line-height 1)' : ''}`;
    })
    .join(', ');

const designPath = join(skillDir, 'DESIGN.md');
let body = readFileSync(designPath, 'utf8').replace(/\r\n/g, '\n').replace(/^---\n[\s\S]*?\n---\n/, '');
body = replaceRegion(body, 'headings', headingTable);
body = replaceRegion(body, 'font-sizes', fontSizeList, { inline: true });
const designMd = `---\n${toYaml(frontMatter)}\n---\n${body}`;
writeFileSync(designPath, designMd);

// --- Email tokens ----------------------------------------------------------------

/** The same values as hex and px, for outputs that can't use theme classes: email and the PDFs sent with it. */
const pxOf = (value) => (String(value).endsWith('rem') ? px(value) : value);
const byPx = (entries) => entries.sort(([, a], [, b]) => parseFloat(a) - parseFloat(b));
const colorGroups = Object.entries(colors).reduce((groups, [name, hex]) => {
    const group = name.match(/^tmx-(\w+)-/)?.[1] ?? 'other';
    (groups[group] ??= []).push(`\`${name}\` ${hex}`);
    return groups;
}, {});
const typeRows = Object.entries(typography)
    .filter(([name]) => !name.startsWith('text-'))
    .map(([name, t]) => `| ${name} | ${pxOf(t.fontSize)} / ${pxOf(t.lineHeight ?? '–')} | ${t.fontWeight ?? '–'} |`);
const tokensMd = [
    '# Tokens',
    '',
    '<!-- Generated from the Tuinmaximaal base theme by tools/design-sync/sync.mjs. Do not edit by hand. -->',
    '',
    'The design system as values, for email and the PDFs sent with it, where classes and variables don\'t reach. The web font is ArticulatCF; an email sets its own font stack.',
    '',
    '## Colours',
    '',
    ...Object.entries(colorGroups).map(([group, list]) => `- **${group}:** ${list.join(', ')}`),
    '',
    '## Type',
    '',
    '| Role | Size / line-height | Weight |',
    '|---|---|---|',
    ...typeRows,
    '',
    `Size scale: ${byPx(Object.entries(typography).filter(([name]) => name.startsWith('text-')).map(([name, t]) => [name, pxOf(t.fontSize)])).map(([name, size]) => `\`${name}\` ${size}`).join(', ')}.`,
    '',
    '## Radii and spacing',
    '',
    `- **Radii:** ${byPx(Object.entries(rounded).map(([key, value]) => [key, pxOf(value)])).map(([key, value]) => `\`rounded-${key}\` ${value}`).join(', ')}`,
    `- **Spacing:** ${byPx(Object.entries(spacing).map(([key, value]) => [key, pxOf(value)])).map(([key, value]) => `\`${key}\` ${value}`).join(', ')}`,
    '',
].join('\n');
writeFileSync(join(emailSkillDir, 'references/tokens.md'), tokensMd);

// --- Prose drift -----------------------------------------------------------------

/** Values the prose quotes by hand, checked against the theme so a theme change can't leave stale guidance behind. */
const drift = [];
const hexes = new Set([...Object.values(colors).map(normalizeHex), '#FFFFFF']);
const pixelsOf = (name) => {
    let match;
    if ((match = name.match(/^text-(.+)$/)) && theme.fontSize[match[1]]) return px(theme.fontSize[match[1]][0]);
    if ((match = name.match(/^rounded-(.+)$/)) && theme.borderRadius[match[1]]) return px(theme.borderRadius[match[1]]);
    if ((match = name.match(/^-?(?:p[xytrbl]?|m[xytrbl]?|gap(?:-[xy])?|size|[wh])-(.+)$/)) && spacingValue(match[1])?.endsWith('rem')) return px(spacingValue(match[1]));
    return null;
};

const bodyOffset = designMd.length - body.length;
const bodyStartLine = designMd.slice(0, bodyOffset).split('\n').length;
for (const [line, number] of body.split('\n').map((text, index) => [text, bodyStartLine + index])) {
    // `text-[#123456]` illustrates a forbidden arbitrary value, not a colour
    for (const [hex] of line.matchAll(/(?<!\[|PRs? |issues? |#|\/)(?:#[0-9A-Fa-f]{6}|#[0-9A-Fa-f]{3})\b/g)) {
        if (!hexes.has(normalizeHex(hex))) drift.push(`line ${number}: ${hex} is not a theme colour`);
    }
    for (const [, name, hex] of line.matchAll(/`(tmx-[\w-]+)`\s*(#[0-9A-Fa-f]{3,6})\b/g)) {
        if (colors[name] && normalizeHex(colors[name]) !== normalizeHex(hex)) drift.push(`line ${number}: ${name} is ${colors[name]} in the theme, not ${hex}`);
    }
    for (const [, name, value] of line.matchAll(/`([\w.-]+)`\s*(?:\(|=\s*)?(\d+(?:\.\d+)?px)/g)) {
        const actual = pixelsOf(name);
        if (actual && actual !== value) drift.push(`line ${number}: ${name} is ${actual} in the theme, not ${value}`);
    }
}
// The email and present skills quote values by hand too: the email design-system table (magento.md), print.md and customer-insights.md; the present
// skill's SKILL.md, references and sources, which name variables from tokens.css instead.
// A file or folder on this list that is gone is an error: skipping it would stop the check without a word.
const presentReferences = join(presentSkillDir, 'references');
const quotedList = [
    ...['SKILL.md', 'references/print.md', 'references/magento.md', 'references/customer-insights.md'].map((file) => [emailSkillDir, 'tuinmaximaal-email', file]),
    ...['SKILL.md', 'assets/deck-source.html', 'assets/bento-source.html',
        ...(existsSync(presentReferences) ? readdirSync(presentReferences, { recursive: true }).filter((name) => name.endsWith('.md'))
            .map((name) => `references/${name.replaceAll('\\', '/')}`) : ['references/'])]
        .map((file) => [presentSkillDir, 'tuinmaximaal-present', file]),
];
for (const [dir, label, file] of quotedList.filter(([dir, , file]) => !existsSync(join(dir, file)))) {
    drift.push(`${label}/${file} is missing: update the list in tools/design-sync/sync.mjs`);
}
const quoted = quotedList.filter(([dir, , file]) => existsSync(join(dir, file)));
for (const [dir, label, file] of quoted) {
    readFileSync(join(dir, file), 'utf8').split(/\r?\n/).forEach((line, index) => {
        for (const [hex] of line.matchAll(/(?<!\[|#|\/)#[0-9A-Fa-f]{6}\b/g)) {
            if (!hexes.has(normalizeHex(hex))) drift.push(`${label}/${file} line ${index + 1}: ${hex} is not a theme colour`);
        }
    });
}
for (const message of drift) console.log(`error   prose: ${message}`);

/** The sheets (components/*.html, pages/*.html) quote theme colours too, and may only use classes that produce CSS. */
for (const folder of ['components', 'pages'].filter((folder) => !existsSync(join(skillDir, folder)))) {
    drift.push(`${folder}/ is missing from the web design skill`);
    console.log(`error   ${folder}/ is missing from the web design skill: update the list in tools/design-sync/sync.mjs`);
}
const sheets = ['components', 'pages'].filter((folder) => existsSync(join(skillDir, folder))).flatMap((folder) => readdirSync(join(skillDir, folder))
    .filter((name) => name.endsWith('.html'))
    .map((name) => ({ file: `${folder}/${name}`, source: readFileSync(join(skillDir, folder, name), 'utf8').replace(/\r\n/g, '\n') })));
for (const { file, source } of sheets) {
    source.split('\n').forEach((line, index) => {
        for (const [hex] of line.matchAll(/(?<!\[|PRs? |issues? |#|\/)(?:#[0-9A-Fa-f]{6}|#[0-9A-Fa-f]{3})\b/g)) {
            if (hexes.has(normalizeHex(hex))) continue;
            drift.push(`${file} line ${index + 1}: ${hex} is not a theme colour`);
            console.log(`error   ${file} line ${index + 1}: ${hex} is not a theme colour`);
        }
    });
}

/** Classes the theme hangs behaviour or a parent selector on without CSS of their own. */
const hookClasses = ['group', 'peer', 'list-text', 'field-reserved'];
/** Flags each sheet class that is neither a selector in the compiled theme.css nor a utility the compiler generates. */
const checkSheetClasses = (compiler) => {
    const used = sheets.map(({ file, source }) => ({
        file,
        classes: [...new Set([...source.matchAll(/\bclass=["']([^"']*)["']/g)].flatMap(([, list]) => list.split(/\s+/).filter(Boolean)))],
    }));
    const output = compiler.build([...new Set(used.flatMap(({ classes }) => classes))]);
    const selector = (name) => new RegExp(`\\.${name.replace(/[^\w-]/g, '\\$&').replace(/[\\.*+?^${}()|[\]]/g, '\\$&')}(?![\\w-]|\\\\)`);
    for (const { file, classes } of used) {
        for (const name of classes.filter((name) => !hookClasses.includes(name) && !selector(name).test(output))) {
            drift.push(`${file}: class ${name} produces no CSS`);
            console.log(`error   ${file}: class ${name} produces no CSS (not in theme.css, not a Tailwind utility)`);
        }
    }
};

// --- Logo ------------------------------------------------------------------------

// Prototypes inline this file, so they stay self-contained on every surface.
const logoSvg = readFileSync(join(themePath, 'web/images/logo.svg'), 'utf8').replace(/\r\n/g, '\n');
writeFileSync(join(skillDir, 'assets/logo.svg'), logoSvg);

// --- Present skill (assets/tokens.css, assets/logo.svg) ----------------------------

writeFileSync(join(presentSkillDir, 'assets/logo.svg'), logoSvg);
const tailwindTheme = readFileSync(createRequire(import.meta.url).resolve('tailwindcss/theme.css'), 'utf8');
writeFileSync(join(presentSkillDir, 'assets/tokens.css'), presentTokensCss({
    colors,
    stone: Object.fromEntries([...tailwindTheme.matchAll(/--color-(stone-\d+):\s*([^;]+);/g)].map(([, name, value]) => [name, value])),
    radii: Object.fromEntries(Object.entries(theme.borderRadius).map(([key, value]) => [key.replaceAll('\\', ''), value])),
    fontBody: vars['font-body'],
}));

// --- Prototype stylesheet (assets/theme.css) -------------------------------------

/** Parses nested CSS into `{ selector, body }` rules and statement strings, respecting quotes and parentheses. */
const parseCss = (source) => {
    const text = source.replace(/\/\*[\s\S]*?\*\//g, '');
    let index = 0;
    const parse = () => {
        const nodes = [];
        let buffer = '';
        let quote = null;
        let parens = 0;
        const flush = () => {
            const statement = buffer.trim().replace(/\s+/g, ' ');
            buffer = '';
            return statement;
        };
        while (index < text.length) {
            const char = text[index++];
            if (quote) {
                if (char === quote) quote = null;
            } else if (char === '"' || char === "'") {
                quote = char;
            } else if (char === '(') {
                parens++;
            } else if (char === ')') {
                parens--;
            } else if (parens === 0 && char === ';') {
                const statement = flush();
                if (statement) nodes.push(statement);
                continue;
            } else if (parens === 0 && char === '{') {
                const selector = flush();
                nodes.push({ selector, body: parse() });
                continue;
            } else if (parens === 0 && char === '}') {
                break;
            }
            buffer += char;
        }
        const statement = flush();
        if (statement) nodes.push(statement);
        return nodes;
    };
    return parse();
};

/** Writes parsed nodes back as nested CSS, which the in-browser v4 compiler accepts as is. */
/**
 * A `& { … }` block inside a pseudo-element is inlined into it: the theme's build flattens it, but the
 * browser compiler keeps it as native nesting, which can't nest under a pseudo-element, so the
 * declarations (the field icons' and checked glyphs' `mask`) would be dropped.
 */
const serialize = (nodes, indent = '', pseudo = false) => nodes.flatMap((node) => {
    if (typeof node === 'string') return [`${indent}${node};`];
    if (pseudo && node.selector === '&') return serialize(node.body, indent, true);
    return [`${indent}${node.selector} {`, ...serialize(node.body, `${indent}    `, /:(after|before)\b/.test(node.selector)), `${indent}}`];
});

/**
 * The theme file's top-level rules that `keep` accepts. Statements (`@import`) and `@font-face` never
 * apply to prototypes: the in-browser compiler can't resolve imports, and the fonts load from Adobe.
 */
const themeRules = (file, keep = () => true, wrap) => {
    const rules = serialize(parseCss(css(file)).filter((node) => typeof node !== 'string' && !node.selector.startsWith('@font-face') && keep(node.selector)));
    return [`/* ${file} */`, ...(wrap ? [`${wrap} {`, ...rules.map((line) => `    ${line}`), '}'] : rules)];
};

const require = createRequire(import.meta.url);
const loadStylesheet = async (id, base) => {
    const path = require.resolve(id === 'tailwindcss' ? 'tailwindcss/index.css' : id, { paths: [base] });
    return { path, base: dirname(path), content: readFileSync(path, 'utf8') };
};
const loadModule = async (id, base) => {
    const path = require.resolve(id, { paths: [base] });
    return { path, base: dirname(path), module: require(path) };
};

/**
 * The browser compiler can't load plugins, so the theme's `@tailwindcss/forms` (strategy "base")
 * is compiled here once into plain element styles.
 */
const formsBase = (await compile('@import "tailwindcss/theme.css" layer(theme);\n@plugin "@tailwindcss/forms" { strategy: "base"; }', { base: workspace, loadStylesheet, loadModule }))
    .build([])
    .replace(/^\/\*!.*\*\/\n/, '');

const themeCss = [
    '/* Generated by tools/design-sync/sync.mjs from the Tuinmaximaal base theme, then the prototype-only classes in',
    '   tools/design-sync/components.css and components/*.css (not in Magento yet). Do not edit by hand.',
    '   Inline inside <style type="text/tailwindcss"> after @tailwindcss/browser; scripts/new-prototype.mjs does this. */',
    '',
    '/* tokens.css */',
    // The shop self-hosts ArticulatCF; a prototype gets the same font from the Typekit kit the skeleton loads, as articulat-cf
    tokensCss.replace(/^\/\*\*[\s\S]*?\*\/\n+/, '').replace('--font-body: ArticulatCF, sans-serif;', '--font-body: ArticulatCF, "articulat-cf", sans-serif;'),
    '/* @tailwindcss/forms, strategy "base" (compiled by sync.mjs) */',
    formsBase,
    ...themeRules('typography-utilities.css'),
    // `ul, ol` holds the theme's `.list-base` and `.list-usps`
    ...themeRules('typography.css', (selector) => selector.startsWith('@layer') || selector === 'ul, ol'),
    ...themeRules('button.css'),
    ...themeRules('forms/float_label.css', () => true, '@layer utilities'),
    ...themeRules('forms.css'),
    ...themeRules('messages.css', (selector) => selector === '.message'),
    ...themeRules('product-prices.css', () => true, '@layer utilities'),
    // Built patterns the component sheets copy, layered as tailwind-source.css layers them: the PDP, the card base,
    // the configurator kit in utilities; the page styles (blog, post card, category filters) unlayered, so they win
    ...themeRules('product-page.css'),
    ...themeRules('theming.css', (selector) => selector.startsWith('.card'), '@layer utilities'),
    ...themeRules('tuinmaximaal/order-line-configurator.css', () => true, '@layer utilities'),
    ...themeRules('theme/components/category.css'),
    ...themeRules('theme/components/blog.css'),
    ...themeRules('theme/components/post-card.css'),
    '/* Magento_Catalog/templates/product/list/item.phtml */',
    '@layer components {',
    ...Object.entries(productTile).map(([selector, classes]) => `    ${selector} { @apply ${classes.join(' ')}; }`),
    '}',
    // Prototype-only classes the sheets use (components.css, then one components/<sheet>.css per sheet); not in the Magento theme yet.
    ...['components.css', ...readdirSync(join(import.meta.dirname, 'components')).filter((name) => name.endsWith('.css')).sort().map((name) => `components/${name}`)]
        .map((file) => readFileSync(join(import.meta.dirname, file), 'utf8').replace(/\r\n/g, '\n')),
].join('\n');

writeFileSync(join(skillDir, 'assets/theme.css'), themeCss);

/**
 * Compiles theme.css with Tailwind v4, as the browser will: one unknown class in an @apply stops the
 * in-browser compiler from building the whole style block.
 */
let themeCssCompiles = true;
try {
    const compiler = await compile(`@import "tailwindcss";\n${themeCss}`, { base: workspace, loadStylesheet, loadModule });
    const skeleton = readFileSync(join(skillDir, 'assets/prototype-skeleton.html'), 'utf8');
    compiler.build([...new Set(skeleton.match(/[\w:./!-]+/g))]);
    checkSheetClasses(compiler);
} catch (error) {
    themeCssCompiles = false;
    console.log(`error   assets/theme.css: ${error.message}`);
}

// --- Lint ------------------------------------------------------------------------

const { findings, summary } = lint(designMd);
for (const { severity, path, message } of findings.filter((finding) => finding.severity !== 'info')) {
    console.log(`${severity.padEnd(7)} ${path ?? ''} ${message}`);
}
console.log(`DESIGN.md lint: ${summary.errors} errors, ${summary.warnings} warnings; prose drift: ${drift.length}; theme.css: ${themeCssCompiles ? 'compiles' : 'fails'}`);
process.exitCode = summary.errors > 0 || drift.length > 0 || !themeCssCompiles ? 1 : 0;
