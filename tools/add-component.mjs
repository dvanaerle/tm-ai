#!/usr/bin/env node
/**
 * Adds a proposal from a design session to the tuinmaximaal-design sheets: the block goes into
 * components/<sheet>.html (pages/<sheet>.html for a page sheet that already lives there), its
 * classes into tools/design-sync/components/<sheet>.css, then the sync, the sheet checks and the
 * gallery run. The DESIGN.md line is the one manual step: the script prints it with its section.
 * The proposal format is in skills/tuinmaximaal-design/references/iterate.md → Proposals for the skill.
 *
 * Usage: npm run component:add -- <name>.proposal.html
 */
import { execSync } from 'node:child_process';
import { existsSync, readFileSync, writeFileSync } from 'node:fs';
import { join, resolve } from 'node:path';

const workspace = resolve(import.meta.dirname, '..');
const skillDir = join(workspace, 'skills/tuinmaximaal-design');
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
const [section, whenToUse, origin, replaces] = ['Section', 'When to use', 'Origin', 'Replaces'].map(field);
if (!section || !whenToUse || !origin) throw new Error(`${input}: the header needs Section, When to use and Origin`);

const styles = [...proposal.matchAll(/<style[^>]*>([\s\S]*?)<\/style>/g)].map((match) => match[1]).join('\n');
const css = styles.match(/@layer components\s*\{([\s\S]*)\}\s*$/)?.[1].trim() ?? '';
const markupStart = proposal.search(/<!--\s*COMPONENT:/);
if (markupStart < 0) throw new Error(`${input}: no <!-- COMPONENT: name --> block`);
// Origin goes into the marker comment, so the sheet says where each block came from
const markup = proposal.slice(markupStart).trim().replace(/<!--\s*COMPONENT:\s*([a-z0-9-]+)/g, `<!-- COMPONENT: $1\n     Origin: ${origin}.`);

const folder = existsSync(join(skillDir, 'pages', `${sheet}.html`)) ? 'pages' : 'components';
const sheetFile = join(skillDir, folder, `${sheet}.html`);
const cssFile = join(workspace, 'tools/design-sync/components', `${sheet}.css`);
const classes = [...new Set([...css.matchAll(/\.([a-z][\w-]*)/g)].map((match) => match[1]))];

if (!existsSync(sheetFile)) {
    writeFileSync(sheetFile, [
        `<!-- SHEET: ${sheet}`,
        `     Use: ${section}.`,
        `     Prototype-only classes (tools/design-sync/components/${sheet}.css): ${classes.join(', ') || 'none'}.`,
        `     Source: ${origin}.`,
        '     Copy a COMPONENT block whole, keep its marker, and swap the placeholders for sourced content. -->',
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

console.log(`Added to ${folder}/${sheet}.html${css ? ` and tools/design-sync/components/${sheet}.css` : ''}.`);
for (const command of ['npm run design:sync', 'npm run skills:check', `npm run sheets -- ${sheet}`]) {
    console.log(`\n$ ${command}`);
    try {
        console.log(execSync(command, { cwd: workspace, encoding: 'utf8', stdio: 'pipe' }).trim().split('\n').slice(-3).join('\n'));
    } catch (error) {
        console.log(`${error.stdout ?? ''}${error.stderr ?? ''}`.trim());
    }
}
console.log(`\nLast step, by hand: in DESIGN.md → ${section.replace(/^DESIGN\.md → /, '')}, add or update the when-to-use line with its reference:`);
console.log(`  ${whenToUse} \`@${folder}/${sheet}.html${replaces ? '' : `#${markup.match(/COMPONENT:\s*([a-z0-9-]+)/)[1]}`}\``);
console.log(`Then look at tmp/components/${sheet}.html, open a PR, and run the eval gate (evals/tuinmaximaal-design.md).`);
