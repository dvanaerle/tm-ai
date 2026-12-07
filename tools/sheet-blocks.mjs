/**
 * The skill's component sheets as blocks: tools/sheets.mjs (the gallery) and tools/pdp-example.mjs (the filled product
 * page) both read them here. A sheet is its header comment, then blocks that each run from a COMPONENT marker to the next.
 */
import { existsSync, readdirSync, readFileSync } from 'node:fs';
import { basename, join } from 'node:path';

export const blocksOf = (body) => {
    const parts = body.split(/<!--\s*COMPONENT:\s*([\w-]+)[\s\S]*?-->/);
    const blocks = [];
    for (let i = 1; i < parts.length; i += 2) blocks.push({ name: parts[i], markup: parts[i + 1].trim() });
    return blocks;
};

/** Every sheet in components/ and pages/, with the gallery-only blocks of tools/design-sync/gallery appended. */
export const loadSheets = (skillDir, workspace) => {
    const read = (file) => readFileSync(join(skillDir, file), 'utf8').replace(/\r\n/g, '\n');
    const files = ['components', 'pages']
        .filter((folder) => existsSync(join(skillDir, folder)))
        .flatMap((folder) => readdirSync(join(skillDir, folder)).filter((name) => name.endsWith('.html')).map((name) => `${folder}/${name}`));
    return files.map((file) => {
        const source = read(file);
        const header = source.match(/<!--\s*SHEET:[\s\S]*?-->/)?.[0] ?? '';
        const use = header.match(/Use:\s*(.+)/)?.[1].trim() ?? '';
        const gallery = join(workspace, 'tools/design-sync/gallery', basename(file));
        const extra = existsSync(gallery) ? blocksOf(readFileSync(gallery, 'utf8').replace(/\r\n/g, '\n')) : [];
        return { file, name: basename(file, '.html'), use, blocks: [...blocksOf(source.slice(source.indexOf(header) + header.length)), ...extra] };
    });
};

// A buy-box part (the price row) carries the buy-box wrappers so it renders alone; inside the page's buy box only its content goes in
const unwrapBuyBox = (markup) => markup.match(/^<div class="product-info-main">\s*<div class="buy-box-wrapper[^"]*">\s*<div class="buy-box[^"]*">([\s\S]*)<\/div>\s*<\/div>\s*<\/div>$/)?.[1].trim() ?? markup;

/**
 * A page sheet stands in for parts with their own sheet as `<p class="pdp-slot">[PLACEHOLDER: …, marker]</p>`.
 * Returns a function that swaps each stand-in for that marker's block, so the page shows composed.
 */
export const composer = (sheets) => {
    const blockByName = new Map(sheets.flatMap((sheet) => sheet.blocks.map((block) => [block.name, block.markup])));
    const compose = (markup, depth = 0) => depth > 3 ? markup : markup.replace(
        /<p class="pdp-slot">\[PLACEHOLDER:[^\]]*?,\s*([\w-]+)\]<\/p>/g,
        (slot, marker) => blockByName.has(marker) ? compose(unwrapBuyBox(blockByName.get(marker)), depth + 1) : slot,
    );
    return { blockByName, compose };
};
