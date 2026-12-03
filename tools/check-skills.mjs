#!/usr/bin/env node
/**
 * Checks each skill against the upload rules of claude.ai, so a release zip uploads without errors:
 * a SKILL.md with front matter, a name that matches the folder (lowercase, digits, hyphens, max 64)
 * and a description of 1–1024 characters.
 *
 * Usage: npm run skills:check
 */
import { existsSync, readdirSync, readFileSync } from 'node:fs';
import { join, resolve } from 'node:path';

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
    if (description.length === 0 || description.length > 1024) errors.push(`${entry.name}: description is ${description.length} characters (1–1024)`);
    if (/[<>]/.test(description)) errors.push(`${entry.name}: description contains < or >`);
}
for (const error of errors) console.error(error);
if (errors.length === 0) console.log('All skills pass.');
process.exitCode = errors.length ? 1 : 0;
