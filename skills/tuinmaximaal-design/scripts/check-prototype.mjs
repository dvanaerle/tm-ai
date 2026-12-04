#!/usr/bin/env node
/**
 * Static checks on a built prototype, or with --snippet on any markup under review (a block, a template):
 * the house-style rules in rules.mjs, plus, for a prototype, its structure. Prints `error` and `warn`
 * lines, each with the rule and its fix, the sheet components used (their COMPONENT markers) and a
 * placeholder count; exits 1 on any error.
 *
 * Usage: node check-prototype.mjs <prototype.html>
 *        node check-prototype.mjs --snippet <file.html|.phtml>
 */
import { readFileSync } from 'node:fs';
import { lint, variantSections } from './rules.mjs';

const snippet = process.argv.includes('--snippet');
const [file] = process.argv.slice(2).filter((a) => a !== '--snippet');
if (!file) {
    console.error('Usage: node check-prototype.mjs [--snippet] <file>');
    process.exit(1);
}
const html = readFileSync(file, 'utf8');
const errors = [];
const warnings = [];
const report = (findings, prefix = '') => {
    for (const f of findings) (f.level === 'error' ? errors : warnings).push(`${prefix}${f.rule}: ${f.message}${f.where ? ` · ${f.where}` : ''}${f.count > 1 ? ` (${f.count}×)` : ''}`);
};
if (snippet) {
    report(lint(html));
    for (const message of errors) console.log(`error ${message}`);
    for (const message of warnings) console.log(`warn  ${message}`);
    console.log(`${errors.length} errors, ${warnings.length} warnings`);
    process.exit(errors.length > 0 ? 1 : 0);
}

// Variants: 3 by default, at most 5, each named with a trade-off, one of them bold
const registryText = html.match(/<script type="application\/json" id="prototype-variants">([\s\S]*?)<\/script>/)?.[1];
const registry = registryText ? JSON.parse(registryText) : [];
if (!registryText) errors.push('no prototype-variants registry');
if (registry.length > 5) errors.push(`${registry.length} variants; the maximum is 5`);
if (registry.length > 0 && registry.length < 3) warnings.push(`${registry.length} variants; the default is 3 (fine if the user asked for fewer)`);
for (const { key, name, tradeoff } of registry) {
    if (!name || !tradeoff || /VARIANT_/.test(name + tradeoff)) errors.push(`variant ${key}: name or trade-off missing`);
    if (!new RegExp(`<section\\b[^>]*\\bdata-variant=["']${key}["']`).test(html)) errors.push(`variant ${key}: no <section data-variant="${key}">`);
}
const sections = [...html.matchAll(/<section\b[^>]*\bdata-variant=["']([^"']+)["']/g)].map(([, key]) => key);
for (const key of new Set(sections)) {
    if (!registry.some((entry) => entry.key === key)) errors.push(`section data-variant="${key}" is not in the registry`);
}
for (const [tag, key] of html.matchAll(/<section\b[^>]*\bdata-variant=["']([^"']+)["'][^>]*>/g)) {
    if (/\bclass=["'](?:[^"']*\s)?(?:flex|grid|block|hidden|inline-flex|contents)(?=[\s"'])/.test(tag)) errors.push(`variant ${key}: layout classes on the section; the switcher toggles its display, so wrap the layout in a child`);
}
if (registry.length > 1 && !registry.some(({ tradeoff }) => tradeoff?.startsWith('Bold:'))) errors.push('no trade-off starts with "Bold:"');

// Unfilled skeleton markers
for (const marker of ['PLAN_LINE', 'THEME_CSS', 'HEAD_EXTRA', 'REGISTRY', 'LOGO_SVG', 'VARIANTS']) {
    if (new RegExp(`^\\s*${marker}\\s*$|PLAN: ${marker}`, 'm').test(html)) errors.push(`skeleton marker ${marker} not filled: build with new-prototype.mjs`);
}
if (!/<!--\s*PLAN:\s*Question:/.test(html)) errors.push('no PLAN line starting with "Question:"');

// House-style rules, per variant (the skeleton's own frame and switcher are exempt)
for (const { key, html: section } of variantSections(html)) report(lint(section), `variant ${key}: `);

// The builder moves author styles into <head>. Exempt the embedded theme, not the added styles.
const head = html.match(/<head\b[^>]*>[\s\S]*?<\/head>/i)?.[0] ?? '';
const authorStyles = head.replace(/<style\b[^>]*>[\s\S]*?<\/style>/i, (style) =>
    style.includes('/* Running text is 15px in new designs') ? '' : style);
report(lint(authorStyles).filter(({ rule }) => rule === 'inline-style'), 'head: ');

// Opens by double-click: no local fetches or local modules, which file:// blocks
if (/\bfetch\(\s*["'`](?!https?:)/.test(html) || /XMLHttpRequest/.test(html)) errors.push('fetches a local file: inline the data');
if (/<script[^>]*type=["']module["'][^>]*src=["'](?!https?:)/.test(html) || /\bimport\s*\(\s*["'`]\.{0,2}\//.test(html)) errors.push('loads a local module: inline it');
if (!html.includes('@tailwindcss/browser@4.3.5')) errors.push('Tailwind browser build missing or not pinned');
const babel = html.match(/@babel\/standalone@?([\d.]*)/);
if (babel && babel[1] !== '7.26.10') errors.push('@babel/standalone not pinned to 7.26.10 (Babel 8 hangs the page)');

// Placeholders: counted, so the hand-over can name them
const placeholders = html.match(/\[PLACEHOLDER:[^\]]*\]/g) ?? [];

// Sheet components: listed by their COMPONENT markers, so the hand-over can name them; never an error
const used = new Map();
for (const [, name] of html.matchAll(/<!--\s*COMPONENT:\s*([\w-]+)/g)) used.set(name, (used.get(name) ?? 0) + 1);

for (const message of errors) console.log(`error ${message}`);
for (const message of warnings) console.log(`warn  ${message}`);
console.log(`components used: ${used.size ? [...used].map(([name, count]) => `${name} ×${count}`).join(', ') : 'none'}`);
console.log(`${registry.length} variants, ${placeholders.length} placeholders, ${errors.length} errors`);
process.exitCode = errors.length > 0 ? 1 : 0;
