#!/usr/bin/env node
/**
 * The browser checks for a built HTML file or a live URL, in one run: full-page screenshots per variant
 * and width, console errors, axe-core with every disclosure open, probe.js (the house-style rules the rendered
 * page shows) and placement.js on the given selectors. Exits 1 when probe.js finds an error.
 * A prototype's variants come from its registry (?variant=KEY); any other file or URL is one page.
 * Look at the screenshots afterwards: the script measures, it doesn't judge. Screenshots go to shots/ beside the file.
 *
 * Usage: node shoot.mjs <file.html | url> [--out <dir>] [--widths 390,1440] [--placement "<selector>" ...]
 * Needs Playwright with Chromium, resolved from the current directory or the environment.
 */
import { mkdirSync, readFileSync } from 'node:fs';
import { basename, dirname, join, resolve } from 'node:path';
import { pathToFileURL } from 'node:url';
import { parseArgs } from 'node:util';
import { longStringOverflow, playwright, tailwindReady } from './lib.mjs';

const { values, positionals } = parseArgs({
    allowPositionals: true,
    options: {
        out: { type: 'string' },
        widths: { type: 'string', default: '390,1440' },
        placement: { type: 'string', multiple: true, default: [] },
    },
});
const [input] = positionals;
if (!input) {
    console.error('Usage: node shoot.mjs <file.html | url> [--out <dir>] [--widths 390,1440] [--placement "<selector>" ...]');
    process.exit(1);
}
const live = /^https?:\/\//.test(input);
const base = live ? input : pathToFileURL(resolve(input)).href;
const name = live ? new URL(input).hostname.replace(/^www\./, '') + new URL(input).pathname.replace(/\W+/g, '-').replace(/-$/, '') : basename(input, '.html');
const out = resolve(values.out ?? (live ? `${name}-shots` : join(dirname(resolve(input)), 'shots')));
const widths = values.widths.split(',').map(Number);
const html = live ? '' : readFileSync(input, 'utf8');
const registry = html.match(/<script type="application\/json" id="prototype-variants">([\s\S]*?)<\/script>/)?.[1];
const variants = registry ? JSON.parse(registry).map((v) => v.key) : [null];
const placementSource = readFileSync(join(import.meta.dirname, 'placement.js'), 'utf8');
const probeSource = readFileSync(join(import.meta.dirname, 'probe.js'), 'utf8');
let probeErrors = 0;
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
        // Lazy photos below the fold load before the full-page shot, so stand-in photos show instead of blanks
        await page.evaluate(() => document.querySelectorAll('img[loading="lazy"]').forEach((img) => { img.loading = 'eager'; }));
        await page.waitForFunction(() => [...document.images].every((img) => img.complete), null, { timeout: 15000 }).catch(() => {});
        await page.evaluate(() => document.fonts.ready);
        // A full-page shot paints photos far below the fold blank until they have been scrolled into view once
        await page.evaluate(async () => {
            for (let y = 0; y < document.documentElement.scrollHeight; y += window.innerHeight) {
                window.scrollTo(0, y);
                await new Promise((resolve) => setTimeout(resolve, 150));
            }
            window.scrollTo(0, 0);
        });
        await tailwindReady(page).catch(() => report.push(`  warn  tailwind: the browser build wrote no CSS at ${width}; offline, or the script did not load`));
        if (!live && !(await page.evaluate(() => [...document.fonts].some((face) => /articulat/i.test(face.family) && face.status === 'loaded')))) report.push(`  warn  font: the Typekit kit (articulat-cf) did not load at ${width}; offline, or the skeleton's link is missing`);
        const shot = join(out, `${name}${variant ? `-${variant}` : ''}-${width}.png`);
        await page.screenshot({ path: shot, fullPage: true });
        const overflow = await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth);
        report.push(`${label} @${width}: ${shot}${overflow > 0 ? ` | horizontal overflow ${overflow}px` : ''}`);
        if (!live) {
            await page.addScriptTag({ content: probeSource });
            const found = await page.evaluate(() => probe());
            probeErrors += found.errors.length;
            for (const line of found.errors) report.push(`  error ${line}`);
            for (const line of found.warnings) report.push(`  warn  ${line}`);
        }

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
                // The theme's accepted brand pairs: white on the primary #809700 and its hover #6D8005, white on the
                // orange chip (heavy text only), brown breadcrumbs on beige. Reported once as theme-level, not as errors.
                const exception = (n) => { const d = n.any?.[0]?.data ?? {}; return ['#ffffff|#809700', '#ffffff|#6d8005', '#ffffff|#ff8000', '#8a7b6c|#fff5ed'].includes(`${d.fgColor}|${d.bgColor}`.toLowerCase()); };
                const contrast = result.violations.find((v) => v.id === 'color-contrast');
                if (contrast) {
                    const known = contrast.nodes.filter(exception);
                    contrast.nodes = contrast.nodes.filter((n) => !exception(n));
                    if (known.length) report.push(`  theme-level contrast exceptions (accepted brand pairs, not errors): ${known.length}×`);
                    if (!contrast.nodes.length) result.violations.splice(result.violations.indexOf(contrast), 1);
                }
                report.push(`  axe: ${result.violations.length} violations${result.incomplete.length ? `; needs a human look: ${result.incomplete.map((i) => `${i.id} ${i.nodes.length}×`).join(', ')}` : ''}`);
                for (const v of result.violations) {
                    report.push(`    ${v.id} (${v.impact}), ${v.nodes.length}×: ${v.nodes.slice(0, 3).map((n) => n.target.join(' ')).join(' | ')}`);
                }
            } catch (error) {
                report.push(`  axe: not run (${error.message.split('\n')[0]})`);
            }
        }
        // Long-string stress: the longest German product names must not push the page sideways on a phone
        if (!live && width === Math.min(...widths) && width <= 430) {
            const overflow = await longStringOverflow(page);
            if (overflow > 1) {
                probeErrors++;
                report.push(`  error long-string: a long German product name in the heading overflows ${overflow}px at ${width}; let headings wrap long words (break-words, hyphens-auto with lang)`);
            }
        }
        await page.close();
    }
    report.push(`  console errors: ${errors.size ? [...errors].join(' | ') : 'none'}`);
}

await browser.close();
console.log(report.join('\n'));
process.exitCode = probeErrors > 0 ? 1 : 0;
