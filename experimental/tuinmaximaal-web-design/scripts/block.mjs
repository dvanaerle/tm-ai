#!/usr/bin/env node
/**
 * Prints component-sheet blocks by marker, so a build reads the blocks it uses instead of whole sheets.
 *
 * Usage: node block.mjs                      every marker with its one-line use, grouped by sheet
 *        node block.mjs <marker|prefix-*>…   those blocks whole, each with its marker comment, preceded once
 *                                            by its sheet's notes
 * Paste a block whole, marker included, and change only the content, the placement and the spacing around it.
 */
import { readdirSync, readFileSync } from 'node:fs';
import { basename, join } from 'node:path';

const root = join(import.meta.dirname, '..');
const sheets = ['components', 'pages'].flatMap((dir) => readdirSync(join(root, dir)).filter((f) => f.endsWith('.html')).map((f) => join(root, dir, f)));

const parsed = sheets.map((file) => {
    const [head, ...parts] = readFileSync(file, 'utf8').replace(/\r\n/g, '\n').split(/(?=<!--\s*COMPONENT:)/);
    const notes = head.match(/<!--[\s\S]*?-->/)?.[0] ?? '';
    const blocks = parts.map((text) => {
        const name = text.match(/COMPONENT:\s*([\w-]+)/)[1];
        // The first line of the marker comment, without its Figma reference
        const use = text.match(/COMPONENT:\s*[\w-]+\s*\n?\s*([^\n]*)/)[1].replace(/-->.*/, '').replace(/\s*Figma:.*$/, '').trim();
        return { name, use, text: text.trimEnd() };
    });
    return { sheet: basename(file, '.html'), notes, blocks };
});

const wanted = process.argv.slice(2);
if (wanted.length === 0) {
    for (const { sheet, blocks } of parsed) {
        console.log(`\n${sheet}`);
        for (const { name, use } of blocks) console.log(`  ${name}: ${use}`);
    }
    process.exit(0);
}

const matches = (name) => wanted.some((w) => (w.endsWith('*') ? name.startsWith(w.slice(0, -1)) : name === w));
const found = new Set();
for (const { notes, blocks } of parsed) {
    const hits = blocks.filter((b) => matches(b.name));
    if (hits.length === 0) continue;
    console.log(`${notes}\n`);
    for (const b of hits) {
        console.log(`${b.text}\n`);
        found.add(b.name);
    }
}
const missing = wanted.filter((w) => !w.endsWith('*') && !found.has(w));
if (missing.length) {
    console.error(`no block named ${missing.join(', ')}; run without arguments for the list`);
    process.exitCode = 1;
}
