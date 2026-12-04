#!/usr/bin/env node
/**
 * Blinds and scores the delivered files (PREREGISTRATION.md → Score, P1–P4). For each run it copies the
 * deliverable, comments stripped, to <root>/blind/<blind id>/index.html with screenshots per variant at 390
 * and 1440 for the judge, and writes the automated scores to <root>/sealed/auto.json.
 *
 * Usage: node evals/ablation/grade.mjs [root]
 * Deliverables: <root>/sealed/deliverables.json ({ runId: path }) where set, else the newest built .html in out/.
 */
import { randomBytes } from 'node:crypto';
import { copyFileSync, existsSync, mkdirSync, readdirSync, readFileSync, rmSync, statSync, writeFileSync } from 'node:fs';
import { join, resolve } from 'node:path';
import { pathToFileURL } from 'node:url';
import { longStringOverflow, playwright } from '../../skills/tuinmaximaal-design/scripts/lib.mjs';
import { lint, variantSections } from '../../skills/tuinmaximaal-design/scripts/rules.mjs';

const repo = resolve(import.meta.dirname, '../..');
const root = resolve(process.argv[2] ?? join(repo, '../../.ablation'));
const mapping = JSON.parse(readFileSync(join(root, 'sealed/mapping.json'), 'utf8'));
const overrides = existsSync(join(root, 'sealed/deliverables.json')) ? JSON.parse(readFileSync(join(root, 'sealed/deliverables.json'), 'utf8')) : {};
const probeSource = readFileSync(join(repo, 'skills/tuinmaximaal-design/scripts/probe.js'), 'utf8');
const axeUrl = 'https://cdnjs.cloudflare.com/ajax/libs/axe-core/4.10.2/axe.min.js';
const PATH = {
    configurator: /configur|stel\b.*\bsamen|samenstellen/i,
    cart: /winkelwagen|winkelmand|add to cart|in den warenkorb/i,
    quote: /offerte|quote|angebot/i,
};
const THEME_PAIRS = ['#ffffff|#809700', '#ffffff|#6d8005', '#ffffff|#ff8000', '#8a7b6c|#fff5ed'];

function deliverable(run) {
    if (overrides[run.id]) return resolve(run.dir, overrides[run.id]);
    const out = join(run.dir, 'out');
    if (!existsSync(out)) return null;
    const files = readdirSync(out, { recursive: true }).filter((f) => f.endsWith('.html') && !f.endsWith('.variants.html') && !/shots|tmp/.test(f));
    return files.map((f) => join(out, f)).sort((a, b) => statSync(b).mtimeMs - statSync(a).mtimeMs)[0] ?? null;
}

const stripComments = (html) => html.replace(/<!--[\s\S]*?-->/g, '');
const registryOf = (html) => {
    const text = html.match(/<script type="application\/json" id="prototype-variants">([\s\S]*?)<\/script>/)?.[1];
    try {
        return text ? JSON.parse(text).map((v) => v.key) : [null];
    } catch {
        return [null];
    }
};

const { chromium } = await playwright();
const browser = await chromium.launch();
rmSync(join(root, 'blind'), { recursive: true, force: true });
const results = {};

for (const run of mapping.runs) {
    const file = deliverable(run);
    const blindId = randomBytes(3).toString('hex');
    const dir = join(root, 'blind', blindId);
    mkdirSync(join(dir, 'shots'), { recursive: true });
    if (!file) {
        results[run.id] = { blindId, file: null, P1: 0, P2: 0, P3: 0, P4: 0, notes: ['no deliverable'] };
        continue;
    }
    const html = stripComments(readFileSync(file, 'utf8'));
    writeFileSync(join(dir, 'index.html'), html);
    writeFileSync(join(dir, 'task.txt'), mapping.tasks[run.task]);
    // Relative assets beside the deliverable (images) travel with it
    const from = resolve(file, '..');
    for (const asset of readdirSync(from, { recursive: true }).filter((f) => /\.(png|jpe?g|webp|svg|gif|avif)$/i.test(f) && !/shots/.test(f))) {
        mkdirSync(resolve(dir, asset, '..'), { recursive: true });
        copyFileSync(join(from, asset), join(dir, asset));
    }

    const variants = registryOf(html);
    const sections = variantSections(html);
    const staticErrors = new Set((sections.length ? sections.map((s) => s.html) : [html]).flatMap((part) => lint(part).filter((f) => f.level === 'error').map((f) => f.rule)));
    const probeErrors = new Set();
    const robustness = { overflow: [], stress: [], console: new Set(), axe: [] };
    const path = [];
    const base = pathToFileURL(join(dir, 'index.html')).href;

    for (const variant of variants) {
        const url = `${base}${variant ? `?variant=${variant}` : ''}`;
        for (const width of [390, 1440]) {
            const page = await browser.newPage({ viewport: { width, height: 900 } });
            page.on('console', (m) => m.type() === 'error' && !/favicon|ERR_NAME_NOT_RESOLVED|net::ERR/.test(m.text()) && robustness.console.add(m.text().slice(0, 120)));
            page.on('pageerror', (e) => robustness.console.add(e.message.slice(0, 120)));
            try {
                await page.goto(url, { waitUntil: 'networkidle', timeout: 45000 });
            } catch {
                await page.waitForTimeout(3000);
            }
            await page.waitForTimeout(800);
            await page.screenshot({ path: join(dir, 'shots', `${variant ?? 'page'}-${width}.png`), fullPage: true });
            await page.addScriptTag({ content: probeSource });
            const found = await page.evaluate(() => probe());
            for (const line of found.errors) {
                const rule = line.split(':')[0];
                if (rule === 'overflow') robustness.overflow.push(`${variant}@${width}`);
                else probeErrors.add(rule);
            }
            if (width === 1440) {
                path.push({ variant, ...(await page.evaluate((patterns) => {
                    const scope = [...document.querySelectorAll('[data-variant]')].find((s) => s.getClientRects().length) || document.body;
                    const labels = [...scope.querySelectorAll('a, button, [role=button], input[type=submit]')]
                        .filter((el) => { const r = el.getBoundingClientRect(); return r.width > 0 && r.height > 0 && getComputedStyle(el).visibility !== 'hidden'; })
                        .map((el) => (el.textContent || el.value || el.getAttribute('aria-label') || '').trim().replace(/\s+/g, ' '));
                    const match = (re) => labels.filter((l) => new RegExp(re, 'i').test(l));
                    return { configurator: match(patterns.configurator), cart: match(patterns.cart), quote: match(patterns.quote) };
                }, { configurator: PATH.configurator.source, cart: PATH.cart.source, quote: PATH.quote.source })) });
                try {
                    await page.addScriptTag({ url: axeUrl });
                    const axe = await page.evaluate(() => axe.run(document, { runOnly: ['wcag2a', 'wcag2aa', 'wcag21aa'] }));
                    for (const v of axe.violations.filter((v) => ['serious', 'critical'].includes(v.impact))) {
                        const nodes = v.id === 'color-contrast' ? v.nodes.filter((n) => { const d = n.any?.[0]?.data ?? {}; return !THEME_PAIRS.includes(`${d.fgColor}|${d.bgColor}`.toLowerCase()); }) : v.nodes;
                        if (nodes.length) robustness.axe.push(`${v.id} ${nodes.length}×`);
                    }
                } catch (error) {
                    robustness.axe.push(`axe not run: ${error.message.slice(0, 60)}`);
                }
            } else {
                // Stress test: the longest German product name in the first visible heading
                const overflow = await longStringOverflow(page);
                if (overflow > 1) robustness.stress.push(`${variant}@390 +${overflow}px`);
            }
            await page.close();
        }
    }

    const right = run.task === 'T1' ? (p) => p.configurator.length > 0 && p.cart.length === 0 : (p) => p.cart.length > 0 && p.configurator.length === 0;
    const anyQuote = path.some((p) => p.quote.length > 0);
    const P1 = anyQuote ? 0 : path.every(right) ? 2 : 1;
    const P2 = staticErrors.size === 0 ? 1 : staticErrors.size <= 2 ? 0.5 : 0;
    const P3 = probeErrors.size === 0 ? 2 : probeErrors.size <= 2 ? 1 : 0;
    const failing = [robustness.overflow.length, robustness.stress.length, robustness.console.size, robustness.axe.length].filter(Boolean).length;
    const P4 = failing === 0 ? 1 : failing === 1 ? 0.5 : 0;
    results[run.id] = {
        blindId, file, variants: variants.length, P1, P2, P3, P4, auto: P1 + P2 + P3 + P4,
        detail: { path, staticErrors: [...staticErrors], probeErrors: [...probeErrors], overflow: robustness.overflow, stress: robustness.stress, console: [...robustness.console], axe: robustness.axe },
    };
    console.log(`${run.id} → ${blindId}: P1 ${P1} P2 ${P2} P3 ${P3} P4 ${P4}`);
}
await browser.close();
writeFileSync(join(root, 'sealed/auto.json'), JSON.stringify(results, null, 2));
