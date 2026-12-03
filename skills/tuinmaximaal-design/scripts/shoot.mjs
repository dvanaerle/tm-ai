#!/usr/bin/env node
/**
 * The browser checks for a built HTML file or a live URL, in one run: full-page screenshots per variant
 * and width, console errors, axe-core with every disclosure open, and placement.js on the given selectors.
 * A prototype's variants come from its registry (?variant=KEY); any other file or URL is one page.
 * Look at the screenshots afterwards (the output's reference says which): the script measures, it doesn't judge.
 *
 * Usage: node shoot.mjs <file.html | url> [--out <dir>] [--widths 375,768,1024,1280] [--placement "<selector>" ...]
 * Needs Playwright with Chromium, resolved from the current directory or the environment.
 */
import { mkdirSync, readFileSync } from 'node:fs';
import { basename, dirname, join, resolve } from 'node:path';
import { pathToFileURL } from 'node:url';
import { parseArgs } from 'node:util';
import { playwright } from './lib.mjs';

const { values, positionals } = parseArgs({
    allowPositionals: true,
    options: {
        out: { type: 'string' },
        widths: { type: 'string', default: '375,768,1024,1280' },
        placement: { type: 'string', multiple: true, default: [] },
    },
});
const [input] = positionals;
if (!input) {
    console.error('Usage: node shoot.mjs <file.html | url> [--out <dir>] [--widths 375,768,1024,1280] [--placement "<selector>" ...]');
    process.exit(1);
}
const live = /^https?:\/\//.test(input);
const base = live ? input : pathToFileURL(resolve(input)).href;
const name = live ? new URL(input).hostname.replace(/^www\./, '') + new URL(input).pathname.replace(/\W+/g, '-').replace(/-$/, '') : basename(input, '.html');
const out = resolve(values.out ?? (live ? `${name}-shots` : join(dirname(resolve(input)), `${name}-shots`)));
const widths = values.widths.split(',').map(Number);
const html = live ? '' : readFileSync(input, 'utf8');
const registry = html.match(/<script type="application\/json" id="prototype-variants">([\s\S]*?)<\/script>/)?.[1];
const variants = registry ? JSON.parse(registry).map((v) => v.key) : [null];
const placementSource = readFileSync(join(import.meta.dirname, 'placement.js'), 'utf8');
const axeUrl = 'https://cdnjs.cloudflare.com/ajax/libs/axe-core/4.10.2/axe.min.js';

const { chromium } = await playwright();
const browser = await chromium.launch();
mkdirSync(out, { recursive: true });
const report = [];

for (const variant of variants) {
    const label = variant ? `variant ${variant}` : name;
    const url = `${base}${variant ? `?variant=${variant}` : ''}`;
    const errors = new Set();
    for (const width of widths) {
        const page = await browser.newPage({ viewport: { width, height: 900 } });
        page.on('console', (message) => message.type() === 'error' && errors.add(message.text()));
        page.on('pageerror', (error) => errors.add(error.message));
        await page.goto(url, { waitUntil: 'networkidle' });
        await page.evaluate(() => document.fonts.ready);
        await page.waitForTimeout(500); // @tailwindcss/browser compiles after load
        const shot = join(out, `${name}${variant ? `-${variant}` : ''}-${width}.png`);
        await page.screenshot({ path: shot, fullPage: true });
        const overflow = await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth);
        report.push(`${label} @${width}: ${shot}${overflow > 0 ? ` | horizontal overflow ${overflow}px` : ''}`);

        if (values.placement.length) {
            await page.addScriptTag({ content: placementSource });
            for (const selector of values.placement) {
                const result = await page.evaluate((s) => placement(s), selector);
                if (result.instances === 0) continue;
                report.push(`  placement ${selector}: ${result.instances} instances, ${result.drift.length ? `drift ${JSON.stringify(result.drift)}` : 'no drift'}`);
            }
        }

        if (width === Math.max(...widths)) {
            try {
                await page.evaluate(() => document.querySelectorAll('details').forEach((d) => (d.open = true)));
                await page.addScriptTag({ url: axeUrl });
                const result = await page.evaluate(() => axe.run(document, { runOnly: ['wcag2a', 'wcag2aa', 'wcag21aa', 'best-practice'] }));
                report.push(`  axe: ${result.violations.length} violations${result.incomplete.length ? `; needs a human look: ${result.incomplete.map((i) => `${i.id} ${i.nodes.length}×`).join(', ')}` : ''}`);
                for (const v of result.violations) {
                    report.push(`    ${v.id} (${v.impact}), ${v.nodes.length}×: ${v.nodes.slice(0, 3).map((n) => n.target.join(' ')).join(' | ')}`);
                }
            } catch (error) {
                report.push(`  axe: not run (${error.message.split('\n')[0]})`);
            }
        }
        await page.close();
    }
    report.push(`  console errors: ${errors.size ? [...errors].join(' | ') : 'none'}`);
}

await browser.close();
console.log(report.join('\n'));
