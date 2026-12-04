#!/usr/bin/env node
/**
 * Adds a proposal file (format below) to the design skill's sheets (tools/design-skill.mjs names its folder): the block goes into
 * components/<sheet>.html (pages/<sheet>.html for a page sheet that already lives there), its
 * classes into tools/design-sync/components/<sheet>.css, then the sync, the sheet checks and the
 * gallery run; the origin goes into tools/design-sync/SOURCES.md, not the sheet.
 *
 * A proposal file: a `<!-- PROPOSAL: <sheet>` header with `When to use:` (the sheet's one-line Use rule),
 * `Origin:` (prototype path, version, date) and, for a fix, `Replaces: <marker>`; optionally a
 * `<style type="text/tailwindcss">@layer components { … }</style>` with the new classes; then the block under
 * its `<!-- COMPONENT: <marker>` comment, one or two lines on what it is and when to use it.
 *
 * Usage: npm run component:add -- <name>.proposal.html
 */
import { execSync } from 'node:child_process';
import { existsSync, readFileSync, writeFileSync } from 'node:fs';
import { join, resolve } from 'node:path';
import { skillDir } from './design-skill.mjs';

const workspace = resolve(import.meta.dirname, '..');
const [input] = process.argv.slice(2);
if (!input) {
    console.error('Usage: npm run component:add -- <name>.proposal.html');
    process.exit(1);
}
const proposal = readFileSync(input, 'utf8').replace(/\r\n/g, '\n');

const header = proposal.match(/<!--\s*PROPOSAL:\s*([a-z0-9-]+)([\s\S]*?)-->/);
if (!header) throw new Error(`${input}: no <!-- PROPOSAL: <sheet> … --> header`);
const sheet = header[1];
const field = (key) => header[2].match(new RegExp(`^\\s*${key}:\\s*(.+)$`, 'mi'))?.[1].trim();
const [whenToUse, origin, replaces] = ['When to use', 'Origin', 'Replaces'].map(field);
if (!whenToUse || !origin) throw new Error(`${input}: the header needs When to use and Origin`);

const styles = [...proposal.matchAll(/<style[^>]*>([\s\S]*?)<\/style>/g)].map((match) => match[1]).join('\n');
const css = styles.match(/@layer components\s*\{([\s\S]*)\}\s*$/)?.[1].trim() ?? '';
const markupStart = proposal.search(/<!--\s*COMPONENT:/);
if (markupStart < 0) throw new Error(`${input}: no <!-- COMPONENT: name --> block`);
const markup = proposal.slice(markupStart).trim();
const markers = [...markup.matchAll(/<!--\s*COMPONENT:\s*([a-z0-9-]+)/g)].map((match) => match[1]);

const folder = existsSync(join(skillDir, 'pages', `${sheet}.html`)) ? 'pages' : 'components';
const sheetFile = join(skillDir, folder, `${sheet}.html`);
const cssFile = join(workspace, 'tools/design-sync/components', `${sheet}.css`);
const classes = [...new Set([...css.matchAll(/\.([a-z][\w-]*)/g)].map((match) => match[1]))];

if (!existsSync(sheetFile)) {
    writeFileSync(sheetFile, [
        `<!-- SHEET: ${sheet}`,
        `     Use: ${whenToUse}`,
        '     Theme classes: none.',
        `     Prototype-only classes (tools/design-sync/components/${sheet}.css): ${classes.join(', ') || 'none'}. -->`,
        '',
        markup,
        '',
    ].join('\n'));
} else {
    let text = readFileSync(sheetFile, 'utf8').replace(/\r\n/g, '\n');
    if (replaces) {
        const block = new RegExp(`<!--\\s*COMPONENT:\\s*${replaces}\\b[\\s\\S]*?(?=<!--\\s*COMPONENT:|$)`);
        if (!block.test(text)) throw new Error(`${sheetFile}: no block ${replaces} to replace`);
        text = text.replace(block, `${markup}\n\n`);
    } else {
        text = `${text.trimEnd()}\n\n${markup}\n`;
    }
    writeFileSync(sheetFile, text);
}

if (css) {
    const existing = existsSync(cssFile) ? readFileSync(cssFile, 'utf8').replace(/\r\n/g, '\n').trimEnd() : '@layer components {\n}';
    writeFileSync(cssFile, `${existing.replace(/\}$/, '')}    /* ${origin} */\n    ${css.replace(/\n/g, '\n    ')}\n}\n`);
}

const sources = join(workspace, 'tools/design-sync/SOURCES.md');
writeFileSync(sources, `${readFileSync(sources, 'utf8').replace(/\r\n/g, '\n').trimEnd()}\n\n### ${folder}/${sheet}.html: ${markers.join(', ')}\n\nOrigin: ${origin}.\n`);

console.log(`Added to ${folder}/${sheet}.html${css ? ` and tools/design-sync/components/${sheet}.css` : ''}, origin in tools/design-sync/SOURCES.md.`);
for (const command of ['npm run design:sync', 'npm run skills:check', `npm run sheets -- ${sheet}`]) {
    console.log(`\n$ ${command}`);
    try {
        console.log(execSync(command, { cwd: workspace, encoding: 'utf8', stdio: 'pipe' }).trim().split('\n').slice(-3).join('\n'));
    } catch (error) {
        console.log(`${error.stdout ?? ''}${error.stderr ?? ''}`.trim());
    }
}
console.log(`\nLast step, by hand: check that the sheet's Use line covers the block ("${whenToUse}").`);
console.log(`Then look at tmp/components/${sheet}.html, open a PR, and run the eval gate (evals/tuinmaximaal-design.md).`);
