#!/usr/bin/env node
/**
 * Builds the per-language glossaries of the tuinmaximaal-copy skill from Marketing's word list.
 *
 * Sources, in glossary/:
 *   - the one *.xlsx: Marketing's "Woordenlijst Tuinmaximaal", dropped in unchanged. Columns are found by
 *     their header (Nederlands, Duits, Frans, Engels (UK), Pools, Opmerking), so a reordered export still reads.
 *   - aanvullingen.md: a table with the same headers. A row whose Dutch term is in the xlsx corrects that
 *     row (its filled cells win); any other row adds a term. The run reports corrections the xlsx has caught
 *     up with, so the file only ever holds what Marketing has not adopted yet.
 *
 * Output: skills/tuinmaximaal-copy/references/glossary/nl-<lang>.md
 *
 * Usage: npm run glossary:build
 */
import { mkdirSync, readdirSync, readFileSync, writeFileSync } from 'node:fs';
import { join, resolve } from 'node:path';
import { inflateRawSync } from 'node:zlib';

const root = resolve(import.meta.dirname, '..');
const sourceDir = join(root, 'glossary');
const outDir = join(root, 'skills/tuinmaximaal-copy/references/glossary');

const COLUMNS = { Nederlands: 'nl', Duits: 'de', Frans: 'fr', 'Engels (UK)': 'en', Pools: 'pl' };
const LANGS = [
    { code: 'de', name: 'German' },
    { code: 'fr', name: 'French' },
    { code: 'en', name: 'English (UK)' },
    { code: 'pl', name: 'Polish' },
];

/** Reads the entries of a zip archive (an xlsx) into a name → Buffer map. */
function unzip(buffer) {
    let eocd = buffer.length - 22;
    while (eocd >= 0 && buffer.readUInt32LE(eocd) !== 0x06054b50) eocd--;
    if (eocd < 0) throw new Error('not a zip archive');
    const count = buffer.readUInt16LE(eocd + 10);
    let p = buffer.readUInt32LE(eocd + 16);
    const files = new Map();
    for (let i = 0; i < count; i++) {
        const method = buffer.readUInt16LE(p + 10);
        const size = buffer.readUInt32LE(p + 20);
        const nameLength = buffer.readUInt16LE(p + 28);
        const extraLength = buffer.readUInt16LE(p + 30);
        const commentLength = buffer.readUInt16LE(p + 32);
        const offset = buffer.readUInt32LE(p + 42);
        const name = buffer.toString('utf8', p + 46, p + 46 + nameLength);
        const start = offset + 30 + buffer.readUInt16LE(offset + 26) + buffer.readUInt16LE(offset + 28);
        const data = buffer.subarray(start, start + size);
        files.set(name, method === 8 ? inflateRawSync(data) : data);
        p += 46 + nameLength + extraLength + commentLength;
    }
    return files;
}

const decode = (s) =>
    s
        .replace(/&lt;/g, '<')
        .replace(/&gt;/g, '>')
        .replace(/&quot;/g, '"')
        .replace(/&apos;/g, "'")
        .replace(/&#(\d+);/g, (_, n) => String.fromCodePoint(Number(n)))
        .replace(/&amp;/g, '&');
const clean = (s) => s.replace(/ /g, ' ').replace(/\s*\n\s*/g, ' / ').replace(/\s+/g, ' ').trim();
const texts = (xml) => [...xml.matchAll(/<t(?:\s[^>]*)?>([\s\S]*?)<\/t>/g)].map((m) => decode(m[1])).join('');
const key = (term) => term.replace(/®/g, '').toLowerCase().replace(/\s+/g, ' ').trim();

/** Returns the rows of the first worksheet as arrays of cell strings. */
function readSheet(path) {
    const files = unzip(readFileSync(path));
    const shared = [...(files.get('xl/sharedStrings.xml')?.toString('utf8') ?? '').matchAll(/<si>([\s\S]*?)<\/si>/g)].map((m) => texts(m[1]));
    const sheet = files.get('xl/worksheets/sheet1.xml').toString('utf8');
    return [...sheet.matchAll(/<row[^>]*>([\s\S]*?)<\/row>/g)].map((row) => {
        const cells = [];
        for (const c of row[1].matchAll(/<c\s([^>]*?)(?:\/>|>([\s\S]*?)<\/c>)/g)) {
            const ref = c[1].match(/r="([A-Z]+)\d+"/)[1];
            const col = [...ref].reduce((n, ch) => n * 26 + ch.charCodeAt(0) - 64, 0) - 1;
            const type = c[1].match(/t="(\w+)"/)?.[1];
            const v = c[2]?.match(/<v>([\s\S]*?)<\/v>/)?.[1];
            cells[col] = clean(type === 's' ? shared[Number(v)] : type === 'inlineStr' ? texts(c[2]) : decode(v ?? ''));
        }
        return Array.from(cells, (cell) => cell ?? '');
    });
}

/** Maps a header row to field names; the Opmerking column becomes "note". */
function headerMap(header) {
    return header.map((h) => COLUMNS[h] ?? (/^opmerking/i.test(h) ? 'note' : null));
}

function toEntries(rows) {
    const start = rows.findIndex((r) => r[0] === 'Nederlands');
    if (start < 0) throw new Error('no header row starting with "Nederlands"');
    const fields = headerMap(rows[start]);
    return rows.slice(start + 1).map((r) => Object.fromEntries(fields.map((f, i) => [f, r[i] ?? '']).filter(([f]) => f)));
}

function readSupplement(path) {
    const lines = readFileSync(path, 'utf8').split(/\r?\n/).filter((l) => l.trim().startsWith('|'));
    const rows = lines.map((l) => l.trim().slice(1, -1).split('|').map((c) => c.trim()));
    // Every table repeats the header; keep the first one only.
    const body = rows.filter((r, i) => !r.every((c) => /^:?-+:?$/.test(c)) && (r[0] !== 'Nederlands' || i === 0));
    return toEntries(body);
}

const workbooks = readdirSync(sourceDir).filter((f) => f.endsWith('.xlsx') && !f.startsWith('~$'));
if (workbooks.length !== 1) throw new Error(`glossary/ needs exactly one .xlsx, found ${workbooks.length}`);

const entries = new Map();
for (const entry of toEntries(readSheet(join(sourceDir, workbooks[0])))) {
    // Section headings (a Dutch cell only) and repeated rows carry no translation.
    if (!entry.nl || !LANGS.some(({ code }) => entry[code])) continue;
    if (!entries.has(key(entry.nl))) entries.set(key(entry.nl), entry);
}

const report = [];
for (const row of readSupplement(join(sourceDir, 'aanvullingen.md'))) {
    const existing = entries.get(key(row.nl));
    if (!existing) {
        entries.set(key(row.nl), row);
        continue;
    }
    for (const [field, value] of Object.entries(row)) {
        if (field === 'nl' || field === 'note' || !value) continue; // a correction's note is for the maintainers
        if (existing[field] === value) report.push(`already in the xlsx, drop from aanvullingen.md: ${row.nl} (${field})`);
        existing[field] = value;
    }
}

mkdirSync(outDir, { recursive: true });
const cell = (s) => s.replace(/\|/g, '\\|');
for (const { code, name } of LANGS) {
    const rows = [...entries.values()].filter((e) => e[code]);
    const lines = [
        `# Dutch – ${name} glossary`,
        '',
        `Generated by \`npm run glossary:build\` from Marketing's word list (${workbooks[0]}) and \`glossary/aanvullingen.md\`. Edit those, not this file.`,
        '',
        `| Dutch | ${name} | Note |`,
        '| --- | --- | --- |',
        ...rows.map((e) => `| ${cell(e.nl)} | ${cell(e[code])} | ${cell(e.note ?? '')} |`),
        '',
    ];
    writeFileSync(join(outDir, `nl-${code}.md`), lines.join('\n'));
    console.log(`nl-${code}.md: ${rows.length} terms`);
}
for (const line of report) console.warn(line);
