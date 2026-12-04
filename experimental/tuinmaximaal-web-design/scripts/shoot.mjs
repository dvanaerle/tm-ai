#!/usr/bin/env node
/**
 * The smoke pass for a built HTML file or a live URL: full-page screenshots per variant and width, then the same
 * page with every overlay open (details, disclosures, aria-expanded controls, dialogs, popovers) at the narrowest
 * width, console errors, horizontal overflow on the page and inside each open overlay, and whether the longest German
 * product name fits the first heading.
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

// Opens what a visitor can open: disclosures, aria-expanded controls, popovers and dialogs.
function openEverything() {
    document.querySelectorAll('details').forEach((d) => (d.open = true));
    document.querySelectorAll('.disclosure').forEach((d) => d.setAttribute('data-open', ''));
    document.querySelectorAll('[aria-expanded="false"]').forEach((b) => b.offsetParent && b.click());
    document.querySelectorAll('[popover]').forEach((p) => p.showPopover?.());
    document.querySelectorAll('dialog:not([open])').forEach((d) => d.show());
}

// Lists each open overlay that scrolls sideways, and the page when it does.
function measureOverflow() {
    const label = (el) => (el.id ? `#${el.id}` : el.className || el.tagName.toLowerCase());
    const found = [...document.querySelectorAll('dialog, [role="dialog"], [role="alertdialog"], [popover]')]
        .filter((el) => el.scrollWidth - el.clientWidth > 1)
        .map((el) => `${label(el)} overflows ${el.scrollWidth - el.clientWidth}px`);
    const page = document.documentElement.scrollWidth - window.innerWidth;
    return page > 1 ? [...found, `page overflows ${page}px with everything open`] : found;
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
            await page.evaluate(openEverything);
            await page.waitForTimeout(300);
            const found = await page.evaluate(measureOverflow);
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
