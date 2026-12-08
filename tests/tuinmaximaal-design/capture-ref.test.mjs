// The web design skill's reference capture (scripts/capture-ref.mjs) on local pages: a consent banner goes,
// a page wrapper splits into its sections, an unstyled page counts as a bot wall. Skips without Playwright.
import assert from 'node:assert/strict';
import { execFileSync } from 'node:child_process';
import { existsSync, mkdtempSync, readFileSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { pathToFileURL } from 'node:url';
import { test } from 'node:test';
import { skillDir as skill } from '../../tools/design-skill.mjs';

const { playwright } = await import(pathToFileURL(join(skill, 'scripts/lib.mjs')).href);
const pw = await playwright({ optional: true });
const chromium = pw && (await pw.chromium.launch().then((b) => b.close().then(() => true), () => false));

const page = `<!doctype html><html lang="nl"><head><style>body{margin:0;font-family:sans-serif}section{height:400px}</style></head><body>
<header style="height:140px">Shop</header>
<main><div class="wrapper">
  <section><h2>Kies uw situatie</h2></section>
  <section><h2>Shop de foto</h2></section>
  <section><p>Showrooms en montage</p></section>
</div></main>
<div class="cookie-banner" style="position:fixed;inset:0;background:#000"><button onclick="this.parentNode.remove()">Alles accepteren</button></div>
</body></html>`;

test('capture-ref: full page, one slice per section with its label, the sequence in index.json, a contact sheet', { skip: !chromium && 'Playwright with Chromium not installed' }, () => {
    const dir = mkdtempSync(join(tmpdir(), 'tm-capture-'));
    writeFileSync(join(dir, 'home.html'), page);
    writeFileSync(join(dir, 'bare.html'), '<!doctype html><html><body><p>Unstyled</p></body></html>');
    const output = execFileSync('node', [join(skill, 'scripts/capture-ref.mjs'), pathToFileURL(join(dir, 'home.html')).href, pathToFileURL(join(dir, 'bare.html')).href, '--out', join(dir, 'refs'), '--widths', '390'], { encoding: 'utf8' });

    const index = JSON.parse(readFileSync(join(dir, 'refs/index.json'), 'utf8'));
    const home = index.find((entry) => entry.name === 'home');
    assert.deepEqual(home.sections.map((s) => s.label), ['Shop', 'Kies uw situatie', 'Shop de foto', 'Showrooms en montage']);
    for (const file of [home.file, ...home.sections.map((s) => s.file), 'contact-1.png']) assert.ok(existsSync(join(dir, 'refs', file)), file);
    assert.match(index.find((entry) => entry.name === 'bare').blocked, /unstyled/);
    assert.match(output, /bare @390: skipped/);
});
