#!/usr/bin/env node
/**
 * Checks each skill against the upload rules of claude.ai, so a release zip uploads without errors:
 * a SKILL.md with front matter, a name that matches the folder (lowercase, digits, hyphens, max 64,
 * without "anthropic" or "claude") and a description of 1–1024 characters. Scripts import only Node
 * built-ins (`node:`) and their own files, because claude.ai runs them without `npm install`; a
 * package such as Playwright is resolved at runtime from the user's project (bento/lib.mjs).
 *
 * Component sheets (components/*.html, pages/*.html): each starts with a `<!-- SHEET: <file name> -->`
 * header and has at least one `<!-- COMPONENT: <name> -->` marker, and marker names are unique. Every
 * inline-code @-reference in DESIGN.md's prose or a sheet (`@components/button.html#button-primary`) resolves inside the skill
 * folder to an existing file, and its fragment to an element id or a COMPONENT marker there.
 *
 * Usage: npm run skills:check   (or node tools/check-skills.mjs <folder of skills> ...; the tests pass their own)
 */
import { existsSync, readdirSync, readFileSync } from 'node:fs';
import { basename, join, relative, resolve, sep } from 'node:path';
import { parse } from 'yaml';

// experimental/ holds skills on trial: not released, but held to the same rules
const given = process.argv.slice(2).map((dir) => resolve(dir));
const roots = given.length ? given : ['../skills', '../experimental'].map((dir) => resolve(import.meta.dirname, dir)).filter((dir) => existsSync(dir));
const errors = [];
for (const [root, entry] of roots.flatMap((root) => readdirSync(root, { withFileTypes: true }).filter((e) => e.isDirectory()).map((e) => [root, e]))) {
    const file = join(root, entry.name, 'SKILL.md');
    if (!existsSync(file)) {
        errors.push(`${entry.name}: no SKILL.md`);
        continue;
    }
    const front = readFileSync(file, 'utf8').match(/^---\r?\n([\s\S]*?)\r?\n---/)?.[1];
    if (!front) {
        errors.push(`${entry.name}: SKILL.md has no front matter`);
        continue;
    }
    // Parsed as strict YAML, as claude.ai does: a colon-space inside an unquoted value breaks the upload
    let meta;
    try {
        meta = parse(front) ?? {};
    } catch (error) {
        errors.push(`${entry.name}: front matter is not valid YAML (${error.message.split('\n')[0]}); quote the value or drop the colon-space`);
        continue;
    }
    const name = String(meta.name ?? '');
    const description = String(meta.description ?? '');
    if (name !== entry.name) errors.push(`${entry.name}: name "${name}" does not match the folder`);
    if (!/^[a-z0-9-]{1,64}$/.test(name)) errors.push(`${entry.name}: name must be 1–64 lowercase letters, digits or hyphens`);
    if (/anthropic|claude/.test(name)) errors.push(`${entry.name}: name may not contain "anthropic" or "claude"`);
    if (description.length === 0 || description.length > 1024) errors.push(`${entry.name}: description is ${description.length} characters (1–1024)`);
    if (/[<>]/.test(description)) errors.push(`${entry.name}: description contains < or >`);
    for (const script of scripts(join(root, entry.name))) {
        const source = readFileSync(script, 'utf8');
        const specifiers = [...source.matchAll(/(?:\bfrom\s*|\bimport\s*\(?\s*|\brequire\s*\(\s*)(['"])([^'"]+)\1/g)].map((match) => match[2]);
        for (const specifier of specifiers.filter((s) => !s.startsWith('node:') && !s.startsWith('.'))) {
            errors.push(`${relative(root, script)}: imports "${specifier}"; use a node: built-in, or resolve the package at runtime`);
        }
    }
    errors.push(...references(join(root, entry.name)));
}

/** The sheet and @-reference rules for one skill folder. */
function references(dir) {
    const skill = basename(dir);
    const sheets = ['components', 'pages'].flatMap((folder) => (existsSync(join(dir, folder))
        ? readdirSync(join(dir, folder)).filter((name) => name.endsWith('.html')).map((name) => `${folder}/${name}`)
        : []));
    const found = sheetRules(dir, skill, sheets);
    // DESIGN.md's prose: without the front matter and fenced code blocks
    const design = join(dir, 'DESIGN.md');
    const prose = existsSync(design)
        ? readFileSync(design, 'utf8').replace(/^---\r?\n[\s\S]*?\r?\n---/, '').replace(/^```[\s\S]*?^```/gm, '')
        : '';
    for (const [from, source] of [['DESIGN.md', prose], ...sheets.map((sheet) => [sheet, readFileSync(join(dir, sheet), 'utf8')])]) {
        for (const [, path, fragment] of source.matchAll(/`@([^`\s#]+\.\w+)(?:#([^`\s]+))?`/g)) {
            const problem = referenceProblem(dir, path, fragment);
            if (problem) found.push(`${skill}/${from}: @${path}${fragment ? `#${fragment}` : ''}${problem}`);
        }
    }
    return found;
}

/** Each sheet starts with its SHEET header and has COMPONENT markers that are unique across the skill. */
function sheetRules(dir, skill, sheets) {
    const found = [];
    const markers = new Map();
    for (const sheet of sheets) {
        const source = readFileSync(join(dir, sheet), 'utf8');
        const name = basename(sheet, '.html');
        if (source.match(/^\s*<!--\s*SHEET:\s*([\w-]+)/)?.[1] !== name) found.push(`${skill}/${sheet}: no <!-- SHEET: ${name} header at the top`);
        const names = [...source.matchAll(/<!--\s*COMPONENT:\s*([\w-]+)/g)].map((match) => match[1]);
        if (names.length === 0) found.push(`${skill}/${sheet}: no COMPONENT marker`);
        for (const marker of names) {
            if (markers.has(marker)) found.push(`${skill}/${sheet}: COMPONENT ${marker} is also in ${markers.get(marker)}`);
            else markers.set(marker, sheet);
        }
    }
    return found;
}

/** Why an `@path#fragment` reference doesn't resolve inside the skill folder, or null when it does. */
function referenceProblem(dir, path, fragment) {
    const target = resolve(dir, path);
    if (path.startsWith('/') || !target.startsWith(dir + sep)) return ' points outside the skill folder';
    if (!existsSync(target)) return ': no such file';
    if (!fragment) return null;
    const ids = new Set([...readFileSync(target, 'utf8').matchAll(/\bid=["']([^"']+)["']|<!--\s*COMPONENT:\s*([\w-]+)/g)].map((match) => match[1] ?? match[2]));
    return ids.has(fragment) ? null : `: no element id or COMPONENT marker "${fragment}"`;
}

function scripts(dir) {
    return readdirSync(dir, { withFileTypes: true, recursive: true })
        .filter((e) => e.isFile() && /\.(mjs|cjs|js)$/.test(e.name))
        .map((e) => join(e.parentPath, e.name));
}
for (const error of errors) console.error(error);
if (errors.length === 0) console.log('All skills pass.');
process.exitCode = errors.length ? 1 : 0;
