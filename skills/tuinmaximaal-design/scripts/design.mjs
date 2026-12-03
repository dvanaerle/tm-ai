#!/usr/bin/env node
/**
 * Prints DESIGN.md without its generated front matter, or only the named sections.
 *
 * Usage: node design.mjs                         all prose
 *        node design.mjs Colors Typography       only these ## or ### sections, with their subsections
 *        node design.mjs --list                  the section headings
 */
import { readFileSync } from 'node:fs';
import { join } from 'node:path';

const names = process.argv.slice(2);
const prose = readFileSync(join(import.meta.dirname, '../DESIGN.md'), 'utf8')
    .replace(/\r\n/g, '\n')
    .replace(/^---\n[\s\S]*?\n---\n/, '');
const lines = prose.split('\n');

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
