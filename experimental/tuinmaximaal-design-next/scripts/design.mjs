#!/usr/bin/env node
/**
 * Prints DESIGN.md without its generated front matter, or only the named sections; or, with --tokens, the
 * front matter's values (hex, px, rem) for outputs that can't use theme classes, such as email and print.
 *
 * Usage: node design.mjs                         all prose
 *        node design.mjs Colors Typography       only these ## or ### sections, with their subsections
 *        node design.mjs --list                  the section headings
 *        node design.mjs --tokens [group ...]    colors, typography, rounded, spacing, components (default: all)
 */
import { readFileSync } from 'node:fs';
import { join } from 'node:path';

const names = process.argv.slice(2);
const source = readFileSync(join(import.meta.dirname, '../DESIGN.md'), 'utf8').replace(/\r\n/g, '\n');
const front = source.match(/^---\n([\s\S]*?)\n---\n/)?.[1] ?? '';
const prose = source.slice(front ? front.length + 9 : 0);
const lines = prose.split('\n');

if (names[0] === '--tokens') {
    const groups = names.slice(1).map((name) => name.toLowerCase());
    const blocks = front.split(/\n(?=")/).filter((block) => /^"(\w+)":\n/.test(block));
    const picked = blocks.filter((block) => !groups.length || groups.includes(block.match(/^"(\w+)"/)[1].toLowerCase()));
    console.log(picked.join('\n').replace(/"/g, ''));
    process.exit(0);
}
if (names[0] === '--list') {
    console.log(lines.filter((line) => /^#{2,3} /.test(line)).join('\n'));
    process.exit(0);
}
if (names.length === 0) {
    console.log(prose);
    process.exit(0);
}

const wanted = names.map((name) => name.toLowerCase());
const out = [];
let depth = 0; // heading level of the section being printed, 0 when outside one
for (const line of lines) {
    const heading = line.match(/^(#{2,3}) (.+)$/);
    if (heading) {
        const level = heading[1].length;
        if (depth && level <= depth) depth = 0;
        if (!depth && wanted.includes(heading[2].trim().toLowerCase())) depth = level;
    }
    if (depth) out.push(line);
}
const found = new Set(out.filter((line) => /^#{2,3} /.test(line)).map((line) => line.replace(/^#+ /, '').toLowerCase()));
const missing = wanted.filter((name) => !found.has(name));
if (missing.length > 0) {
    console.error(`Not found: ${missing.join(', ')}. Run with --list for the headings.`);
    process.exitCode = 1;
}
console.log(out.join('\n'));
