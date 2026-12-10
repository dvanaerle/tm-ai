// assets/tokens.css of the present and email skills: one file, the theme's colours, the stone scale, radii,
// the heading and body type and the font as CSS variables. Decks and bento sheets read them by name; the email
// kit's MJML writes var(--name) too, and tools/email-sync resolves each to its value, since mail clients
// don't read variables.

/** `tmx-primary-darkGreen` → `dark-green`; status colours keep their `status-` prefix. */
const shortName = (name) => name.replace(/^tmx-(primary|secondary|neutral)-/, '').replace(/^tmx-/, '').replace(/[A-Z]/g, (c) => `-${c.toLowerCase()}`);

/** `1.75rem` → `28px`; px and unitless values stay. */
const toPx = (value) => (String(value).endsWith('rem') ? `${parseFloat(value) * 16}px` : String(value));

/** A type role as size, line-height (px) and weight: { size: '1.75rem', lineHeight: '1.25', weight: 900 }. */
const typeLines = (name, { size, lineHeight, weight }) => {
    const sizePx = parseFloat(toPx(size));
    const line = /^[\d.]+$/.test(String(lineHeight)) ? `${Math.round(sizePx * parseFloat(lineHeight))}px` : toPx(lineHeight);
    return [`    --${name}-size: ${sizePx}px;`, `    --${name}-line: ${line};`, ...(weight ? [`    --${name}-weight: ${weight};`] : [])];
};

export const designTokensCss = ({ colors, stone, radii, fontBody, type = {} }) => {
    const seen = new Map();
    const colorLines = Object.entries(colors).map(([name, value]) => {
        const short = shortName(name);
        if (seen.has(short)) throw new Error(`${name} and ${seen.get(short)} both become --${short}`);
        seen.set(short, name);
        return `    --${short}: ${value};`;
    });
    return [
        '/* Generated from the Tuinmaximaal base theme by tools/design-sync/sync.mjs. Do not edit by hand.',
        '   Write colours, radii and type as var(--green), never as values: the deck and bento builds inline this file,',
        '   the email kit build resolves each variable to its value. */',
        ':root {',
        ...colorLines,
        ...Object.entries(stone).map(([name, value]) => `    --${name}: ${value};`),
        ...Object.entries(radii).map(([key, value]) => `    --radius-${key.replace('.', '\\.')}: ${value};`),
        ...Object.entries(type).flatMap(([name, role]) => typeLines(name, role)),
        // The shop self-hosts ArticulatCF; a deck or email gets the same font from the Typekit kit, as articulat-cf
        `    --font: "articulat-cf", ${fontBody};`,
        '}',
        '',
    ].join('\n');
};
