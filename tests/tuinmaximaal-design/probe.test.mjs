// The web design skill's rendered-page lint (scripts/probe.js), through shoot.mjs's own Playwright resolution.
// Skips when Playwright or Chromium is missing.
import assert from 'node:assert/strict';
import { execFileSync, spawnSync } from 'node:child_process';
import { existsSync, mkdtempSync, readFileSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { pathToFileURL } from 'node:url';
import { after, before, test } from 'node:test';
import { skillDir as skill } from '../../tools/design-skill.mjs';

const { playwright, tailwindReady } = await import(pathToFileURL(join(skill, 'scripts/lib.mjs')).href);
const fixture = (name) => readFileSync(join(import.meta.dirname, 'fixtures', name), 'utf8');
const probeSource = readFileSync(join(skill, 'scripts/probe.js'), 'utf8');
let browser;

before(async () => {
    const pw = await playwright({ optional: true });
    try {
        browser = pw && (await pw.chromium.launch());
    } catch {
        browser = null;
    }
});
after(() => browser?.close());

async function probeBlock(block, width) {
    const dir = mkdtempSync(join(tmpdir(), 'tm-probe-'));
    writeFileSync(join(dir, 'p-v1.variants.html'), fixture('variants-clean.variants.html').replaceAll('<div>FIXTURE</div>', `<div>${block}</div>`));
    execFileSync('node', [join(skill, 'scripts/new-prototype.mjs'), join(dir, 'p-v1.variants.html')]);
    const page = await browser.newPage({ viewport: { width, height: 900 } });
    await page.goto(`${pathToFileURL(join(dir, 'p-v1.html')).href}?variant=A`, { waitUntil: 'networkidle' });
    await tailwindReady(page);
    await page.addScriptTag({ content: probeSource });
    const result = await page.evaluate(() => probe());
    await page.close();
    return result;
}
const rules = (lines) => new Set(lines.map((line) => line.split(':')[0]));

test('eval 8: the rendered sloppy block fails on each planted violation', async (t) => {
    if (!browser) return t.skip('no Playwright with Chromium');
    const found = rules((await probeBlock(fixture('sloppy-block.html'), 1440)).errors);
    for (const rule of ['orange-action', 'side-stripe', 'gradient-text', 'shadow', 'nested-box', 'boxed-content']) {
        assert.ok(found.has(rule), `missing ${rule}; found ${[...found].join(', ')}`);
    }
});

test('the rendered clean block passes at 390 and 1440', async (t) => {
    if (!browser) return t.skip('no Playwright with Chromium');
    for (const width of [390, 1440]) assert.deepEqual((await probeBlock(fixture('clean-block.html'), width)).errors, [], `at ${width}`);
});

test('a full-bleed image, a 32px heading and a flat inline highlight are caught', async (t) => {
    if (!browser) return t.skip('no Playwright with Chromium');
    const block = '<img src="data:image/gif;base64,R0lGODlhAQABAAAAACw=" alt="" style="display:block;width:100vw;height:200px"><h1 style="font-size:32px">Groot <span style="background:#FF8000;color:#fff;rotate:-2deg;display:inline">x</span></h1>';
    const found = rules((await probeBlock(block, 1440)).errors);
    for (const rule of ['container', 'type-size', 'tilt']) assert.ok(found.has(rule), `missing ${rule}; found ${[...found].join(', ')}`);
});

test('an empty grey image box is caught on the rendered page', async (t) => {
    if (!browser) return t.skip('no Playwright with Chromium');
    const found = rules((await probeBlock('<div class="aspect-video w-80 bg-stone-200"></div>', 1440)).errors);
    assert.ok(found.has('empty-image'), `found ${[...found].join(', ')}`);
});

test('shoot.mjs: a skeleton build survives the long German heading at 390', async (t) => {
    if (!browser) return t.skip('no Playwright with Chromium');
    const dir = mkdtempSync(join(tmpdir(), 'tm-shoot-'));
    writeFileSync(join(dir, 'p-v1.variants.html'), fixture('variants-clean.variants.html').replaceAll('<div>FIXTURE</div>', `<div>${fixture('clean-block.html')}</div>`));
    execFileSync('node', [join(skill, 'scripts/new-prototype.mjs'), join(dir, 'p-v1.variants.html')]);
    const run = spawnSync('node', [join(skill, 'scripts/shoot.mjs'), join(dir, 'p-v1.html'), '--widths', '390', '--out', join(dir, 'shots')], { encoding: 'utf8' });
    assert.equal(run.status, 0, run.stdout + run.stderr);
    assert.ok(existsSync(join(dir, 'shots/p-v1-A-390.png')), run.stdout);
    assert.doesNotMatch(run.stdout, /long-string/, run.stdout);
});
