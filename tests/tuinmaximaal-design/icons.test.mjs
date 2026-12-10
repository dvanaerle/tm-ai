// The web design skill's icons: placeholders inlined from the icons.json cache (offline), and check-prototype's drawn-SVG rule.
import assert from 'node:assert/strict';
import { execFileSync, spawnSync } from 'node:child_process';
import { mkdtempSync, readFileSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { pathToFileURL } from 'node:url';
import { test } from 'node:test';
import { skillDir as skill } from '../../tools/design-skill.mjs';

const { fillIcons } = await import(pathToFileURL(join(skill, 'scripts/icons.mjs')).href);
const svg = '<svg xmlns="http://www.w3.org/2000/svg" width="1em" height="1em" viewBox="0 0 24 24"><path fill="currentColor" d="M1 1h22v22z"/></svg>';
const workspace = () => {
    const dir = mkdtempSync(join(tmpdir(), 'tm-icons-'));
    writeFileSync(join(dir, 'icons.json'), JSON.stringify({ 'mingcute:truck-line': svg, 'ri:plant-line': svg }));
    return dir;
};

test('fillIcons: a placeholder becomes a marked inline SVG; classes replace the 1em size', async () => {
    const dir = workspace();
    const { html, used } = await fillIcons('<p>{{mingcute:truck-line size-5 text-tmx-primary-green}} {{ri:plant-line}}</p>', join(dir, 'icons.json'));
    assert.deepEqual(used, ['mingcute:truck-line', 'ri:plant-line']);
    assert.match(html, /<svg class="size-5 text-tmx-primary-green" data-icon="mingcute:truck-line" aria-hidden="true" xmlns="[^"]+" viewBox/);
    assert.match(html, /<svg data-icon="ri:plant-line" aria-hidden="true" [^>]*width="1em"/);
    assert.doesNotMatch(html, /\{\{/);
});

const build = (section) => {
    const dir = workspace();
    const source = join(dir, 'p-v1.variants.html');
    writeFileSync(source, `<script type="application/json" id="prototype-variants">[{"key":"A","name":"Test","tradeoff":"none"}]</script>
<!-- PLAN: icons -->
<section data-variant="A"><div>${section}</div></section>`);
    const out = execFileSync('node', [join(skill, 'scripts/new-prototype.mjs'), source], { encoding: 'utf8' });
    return { out, run: spawnSync('node', [join(skill, 'scripts/check-prototype.mjs'), join(dir, 'p-v1.html')], { encoding: 'utf8' }) };
};

test('check-prototype: an Iconify icon and a block icon pass; Remix is named for the hand-over', () => {
    const blockSvg = readFileSync(join(skill, 'components/breadcrumbs.html'), 'utf8').match(/<svg\b[\s\S]*?<\/svg>/)[0];
    const { out, run } = build(`<p class="paragraph">{{mingcute:truck-line size-5}} {{ri:plant-line}} ${blockSvg}</p>`);
    assert.match(out, /Remix icons, to name in the hand-over: ri:plant-line/);
    assert.equal(run.status, 0, run.stdout);
    assert.doesNotMatch(run.stdout, /drawn SVG/);
});

test('check-prototype: a hand-drawn SVG is an error', () => {
    const { run } = build('<svg viewBox="0 0 10 10"><path d="M0 0h10v10z"/></svg>');
    assert.equal(run.status, 1);
    assert.match(run.stdout, /variant A: 1 drawn SVG/);
});
