#!/usr/bin/env node
/**
 * Checks each skill against the upload rules of claude.ai, so a release zip uploads without errors:
 * a SKILL.md with front matter, a name that matches the folder (lowercase, digits, hyphens, max 64,
 * without "anthropic" or "claude") and a description of 1–1024 characters. Scripts import only Node
 * built-ins (`node:`) and their own files, because claude.ai runs them without `npm install`; a
 * package such as Playwright is resolved at runtime from the user's project (bento/lib.mjs).
 *
 * Usage: npm run skills:check
 */
import { existsSync, readdirSync, readFileSync } from 'node:fs';
import { join, relative, resolve } from 'node:path';

const root = resolve(import.meta.dirname, '../skills');
const errors = [];
for (const entry of readdirSync(root, { withFileTypes: true }).filter((e) => e.isDirectory())) {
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
    const field = (key) => front.match(new RegExp(`^${key}:\\s*(.*)$`, 'm'))?.[1].trim().replace(/^(['"])(.*)\1$/, '$2') ?? '';
    const name = field('name');
    const description = field('description');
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
}

function scripts(dir) {
    return readdirSync(dir, { withFileTypes: true, recursive: true })
        .filter((e) => e.isFile() && /\.(mjs|cjs|js)$/.test(e.name))
        .map((e) => join(e.parentPath, e.name));
}
for (const error of errors) console.error(error);
if (errors.length === 0) console.log('All skills pass.');
process.exitCode = errors.length ? 1 : 0;
