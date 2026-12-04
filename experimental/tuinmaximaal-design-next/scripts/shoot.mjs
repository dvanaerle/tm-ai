#!/usr/bin/env node
/**
 * The smoke pass for a built HTML file or a live URL: full-page screenshots per variant and width, then the same
 * page with every overlay open (details, disclosures, aria-expanded controls, dialogs, popovers) at the narrowest
 * width, console errors, and horizontal overflow on the page and inside each open overlay.
 * A prototype's variants come from its registry (?variant=KEY); any other file or URL is one page.
 * It measures; the review step judges the screenshots (references/review.md).
 *
 * Usage: node shoot.mjs <file.html | url> [--out <dir>] [--widths 375,1280]
 * Needs Playwright with Chromium, resolved from the current directory or the environment.
 */
import { mkdirSync, readFileSync } from 'node:fs';
import { basename, dirname, join, resolve } from 'node:path';
import { pathToFileURL } from 'node:url';
import { parseArgs } from 'node:util';
import { longStringOverflow, playwright } from './lib.mjs';

const { values, positionals } = parseArgs({
    allowPositionals: true,
    options: { out: { type: 'string' }, widths: { type: 'string', default: '375,1280' } },
});
const [input] = positionals;
if (!input) {
    console.error('Usage: node shoot.mjs <file.html | url> [--out <dir>] [--widths 375,1280]');
    process.exit(1);
}
const live = /^https?:\/\//.test(input);
const base = live ? input : pathToFileURL(resolve(input)).href;
const name = live ? new URL(input).hostname.replace(/^www\./, '') + new URL(input).pathname.replace(/\W+/g, '-').replace(/-$/, '') : basename(input, '.html');
const out = resolve(values.out ?? (live ? `${name}-shots` : join(dirname(resolve(input)), `${name}-shots`)));
const widths = values.widths.split(',').map(Number);
const registry = live ? null : readFileSync(input, 'utf8').match(/<script type="application\/json" id="prototype-variants">([\s\S]*?)<\/script>/)?.[1];
const variants = registry ? JSON.parse(registry).map((v) => v.key) : [null];

// Opens what a visitor can open, then lists every element that sticks out past the viewport or its open overlay.
function openAndMeasure() {
    document.querySelectorAll('details').forEach((d) => (d.open = true));
    document.querySelectorAll('.disclosure').forEach((d) => d.setAttribute('data-open', ''));
    document.querySelectorAll('[aria-expanded="false"]').forEach((b) => b.offsetParent && b.click());
    document.querySelectorAll('[popover]').forEach((p) => { try { p.showPopover(); } catch {} });
    const overlays = [...document.querySelectorAll('dialog, [role="dialog"], [role="alertdialog"], [popover]')];
    const found = [];
    for (const overlay of overlays) {
        if (overlay.tagName === 'DIALOG' && !overlay.open) { try { overlay.show(); } catch {} }
        const over = overlay.scrollWidth - overlay.clientWidth;
        if (over > 1) found.push(`${overlay.id ? `#${overlay.id}` : overlay.className || overlay.tagName.toLowerCase()} overflows ${over}px`);
    }
    const page = document.documentElement.scrollWidth - window.innerWidth;
    if (page > 1) found.push(`page overflows ${page}px with everything open`);
    return found;
}

const { chromium } = await playwright();
const browser = await chromium.launch();
mkdirSync(out, { recursive: true });
const report = [];
let problems = 0;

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
        const file = (suffix) => join(out, `${name}${variant ? `-${variant}` : ''}-${width}${suffix}.png`);
        await page.screenshot({ path: file(''), fullPage: true });
        const overflow = await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth);
        if (overflow > 1) problems++;
        report.push(`${label} @${width}: ${file('')}${overflow > 1 ? ` | horizontal overflow ${overflow}px` : ''}`);
        if (width === Math.min(...widths)) {
            const found = await page.evaluate(openAndMeasure);
            await page.waitForTimeout(300);
            await page.screenshot({ path: file('-open'), fullPage: true });
            problems += found.length;
            report.push(`  everything open: ${file('-open')}${found.length ? `\n  ${found.join('\n  ')}` : ' | no overflow'}`);
            if (!live && width <= 430) {
                await page.reload({ waitUntil: 'networkidle' });
                await page.waitForTimeout(500);
                const long = await longStringOverflow(page);
                if (long > 1) problems++;
                report.push(`  longest German name in the first heading: ${long > 1 ? `overflows ${long}px` : 'fits'}`);
            }
        }
        await page.close();
    }
    problems += errors.size;
    report.push(`  console errors: ${errors.size ? [...errors].join(' | ') : 'none'}`);
}

await browser.close();
console.log(report.join('\n'));
process.exitCode = problems > 0 ? 1 : 0;
