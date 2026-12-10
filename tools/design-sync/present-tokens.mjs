// The present skill's assets/tokens.css: the theme's colours, the stone scale, radii and font as CSS variables.
// Decks and bento sheets read these by name; their components live in the skill's *-source.html files.

/** `tmx-primary-darkGreen` → `dark-green`; status colours keep their `status-` prefix. */
const shortName = (name) => name.replace(/^tmx-(primary|secondary|neutral)-/, '').replace(/^tmx-/, '').replace(/[A-Z]/g, (c) => `-${c.toLowerCase()}`);

export const presentTokensCss = ({ colors, stone, radii, fontBody }) => {
    const seen = new Map();
    const colorLines = Object.entries(colors).map(([name, value]) => {
        const short = shortName(name);
        if (seen.has(short)) throw new Error(`${name} and ${seen.get(short)} both become --${short}`);
        seen.set(short, name);
        return `    --${short}: ${value};`;
    });
    return [
        '/* Generated from the Tuinmaximaal base theme by tools/design-sync/sync.mjs. Do not edit by hand.',
        '   The deck and bento builds inline it; write colours as var(--green), never as hex. */',
        ':root {',
        ...colorLines,
        ...Object.entries(stone).map(([name, value]) => `    --${name}: ${value};`),
        ...Object.entries(radii).map(([key, value]) => `    --radius-${key.replace('.', '\\.')}: ${value};`),
        // The shop self-hosts ArticulatCF; a deck gets the same font from the Typekit kit, as articulat-cf
        `    --font: "articulat-cf", ${fontBody};`,
        '}',
        '',
    ].join('\n');
};
