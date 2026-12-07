// The web design skill's static house-style lint (scripts/rules.mjs) and check-prototype.mjs.
import assert from 'node:assert/strict';
import { execFileSync, spawnSync } from 'node:child_process';
import { mkdtempSync, readFileSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { pathToFileURL } from 'node:url';
import { test } from 'node:test';
import { skillDir as skill } from '../../tools/design-skill.mjs';

const { lint } = await import(pathToFileURL(join(skill, 'scripts/rules.mjs')).href);
const fixture = (name) => readFileSync(join(import.meta.dirname, 'fixtures', name), 'utf8');
const errors = (html) => lint(html).filter((f) => f.level === 'error').map((f) => f.rule);

test('eval 8: every planted violation in the sloppy block is an error', () => {
    const found = new Set(errors(fixture('sloppy-block.html')));
    for (const rule of ['orange-action', 'side-stripe', 'gradient-text', 'nested-box', 'boxed-content', 'quote-cta', 'shadow']) {
        assert.ok(found.has(rule), `missing ${rule}; found ${[...found].join(', ')}`);
    }
});

test('a block in the house style has no errors or warnings', () => {
    assert.deepEqual(lint(fixture('clean-block.html')), []);
});

const cases = [
    ['arbitrary-value', '<div class="p-[13px]"></div>'],
    ['has-variant', '<label class="has-[:checked]:bg-white"></label>'],
    ['button-class', '<a class="btn btn-primary btn-size-lg">Go</a>'],
    ['empty-image', '<div class="aspect-video bg-stone-200"></div>'],
    ['off-palette', '<p class="text-gray-500">x</p>'],
    ['off-palette', '<div class="bg-black/50"></div>'],
    ['surface', '<div class="bg-tmx-secondary-bone"></div>'],
    ['orange-text', '<a class="text-tmx-primary-orange">Lees meer</a>'],
    ['gradient', '<div class="bg-linear-to-r from-tmx-secondary-beige to-tmx-secondary-sand"></div>'],
    ['glass', '<div class="backdrop-blur-md bg-white/60"></div>'],
    ['dark-theme', '<div class="dark:bg-tmx-primary-green"></div>'],
    ['container', '<img class="w-screen" src="x.jpg" alt="">'],
    ['font', '<p class="font-serif">x</p>'],
    ['motion', '<div class="transition-colors duration-500"></div>'],
    ['motion', '<div class="animate-bounce"></div>'],
    ['type-size', '<h1 class="text-4xl">x</h1>'],
    ['type-size', '<h1 class="text-8">x</h1>'],
    ['tilt', '<span class="rotate-3 bg-price">x</span>'],
    ['old-price', '<del class="line-through bg-price -rotate-2">€ 99</del>'],
    ['heading-weight', '<h3 class="font-black">x</h3>'],
    ['message-class', '<div class="message border border-tmx-status-info">x</div>'],
    ['message-border', '<div class="alert alert-info border border-tmx-status-info">x</div>'],
    ['coloured-border', '<div class="rounded-2 border border-tmx-neutral-lightGrey bg-container-beige p-6">x</div>'],
    ['inline-style', '<p style="color:#ff8000">x</p>'],
    ['inline-style', '<style type="text/tailwindcss">.x { color: #123456; }</style>'],
    ['quote-cta', '<button class="button button-secondary">Offerte aanvragen</button>'],
    ['eyebrow', '<p class="uppercase paragraph-sm">Nieuw</p><h2>Veranda</h2>'],
    ['emoji', '<li>✅ 10 jaar garantie</li>'],
];
for (const [rule, html] of cases) {
    test(`${rule}: ${html}`, () => assert.ok(errors(html).includes(rule), `expected ${rule}, got ${errors(html).join(', ') || 'none'}`));
}

const allowed = [
    ['the image-tile scrim', '<div class="bg-gradient-to-br from-tmx-primary-black/60 via-transparent to-transparent"></div>'],
    ['the read-more fade', '<div class="bg-gradient-showMore"></div>'],
    ['the intro link card', '<a class="rounded-2 border-2 border-r-0 border-tmx-secondary-sand bg-container-beige p-6">x</a>'],
    ['white cards in a beige box', '<div class="rounded-2 bg-container-beige p-6"><div class="rounded-2 bg-white p-4">x</div></div>'],
    ['a colour swatch', '<span class="size-4 rounded-full" style="background:#3b3b3b"></span>'],
    ['a chevron turning', '<svg class="rotate-180"></svg>'],
    ['stone neutrals', '<p class="text-stone-600 border-stone-200">x</p>'],
    ['a selected thumbnail', '<button class="border-2 border-tmx-primary-green bg-container-beige">x</button>'],
    ['a pressed bone state', '<a class="rounded-2 bg-tmx-secondary-beige px-4 py-3 active:bg-tmx-secondary-bone">x</a>'],
    ['an image box with its photo', '<div class="aspect-video bg-stone-100"><img src="x.jpg" alt=""></div>'],
];
for (const [name, html] of allowed) {
    test(`allowed: ${name}`, () => assert.deepEqual(errors(html), []));
}

test('check-prototype: a built prototype in the house style passes, its frame and switcher exempt', () => {
    const dir = mkdtempSync(join(tmpdir(), 'tm-proto-'));
    const variants = fixture('variants-clean.variants.html').replaceAll('<div>FIXTURE</div>', `<div>${fixture('clean-block.html')}</div>`);
    writeFileSync(join(dir, 'p-v1.variants.html'), variants);
    execFileSync('node', [join(skill, 'scripts/new-prototype.mjs'), join(dir, 'p-v1.variants.html')]);
    const run = spawnSync('node', [join(skill, 'scripts/check-prototype.mjs'), join(dir, 'p-v1.html')], { encoding: 'utf8' });
    assert.equal(run.status, 0, run.stdout);
});

test('check-prototype --snippet: exits 1 on the sloppy block and names each rule', () => {
    const run = spawnSync('node', [join(skill, 'scripts/check-prototype.mjs'), '--snippet', join(import.meta.dirname, 'fixtures/sloppy-block.html')], { encoding: 'utf8' });
    assert.equal(run.status, 1);
    assert.match(run.stdout, /quote-cta/);
});

test('check-prototype: hard-coded color moved into the head is still an error', () => {
    const dir = mkdtempSync(join(tmpdir(), 'tm-proto-head-'));
    const source = join(dir, 'p-v1.variants.html');
    const output = join(dir, 'p-v1.html');
    const style = '<style type="text/tailwindcss">.example { color: #123456; }</style>';
    writeFileSync(source, `${fixture('variants-clean.variants.html')}\n${style}`);
    execFileSync('node', [join(skill, 'scripts/new-prototype.mjs'), source]);
    assert.ok(readFileSync(output, 'utf8').split('</head>')[0].includes(style));
    const run = spawnSync('node', [join(skill, 'scripts/check-prototype.mjs'), output], { encoding: 'utf8' });
    assert.equal(run.status, 1, run.stdout);
    assert.match(run.stdout, /head: inline-style/);
});

test('check-prototype: an unfilled slot is an error; the stand-in rule', () => {
    const dir = mkdtempSync(join(tmpdir(), 'tm-proto-slot-'));
    writeFileSync(join(dir, 'p-v1.variants.html'), fixture('variants-clean.variants.html').replaceAll('<div>FIXTURE</div>', '<p>[PLACEHOLDER: prijs]</p>'));
    execFileSync('node', [join(skill, 'scripts/new-prototype.mjs'), join(dir, 'p-v1.variants.html')], { stdio: 'ignore' });
    const run = spawnSync('node', [join(skill, 'scripts/check-prototype.mjs'), join(dir, 'p-v1.html')], { encoding: 'utf8' });
    assert.equal(run.status, 1, run.stdout);
    assert.match(run.stdout, /unfilled slot \[PLACEHOLDER: prijs\]/);
});

test('check-prototype: a prototype without the Typekit kit is an error', () => {
    const dir = mkdtempSync(join(tmpdir(), 'tm-proto-font-'));
    writeFileSync(join(dir, 'p-v1.variants.html'), fixture('variants-clean.variants.html').replaceAll('<div>FIXTURE</div>', `<div>${fixture('clean-block.html')}</div>`));
    execFileSync('node', [join(skill, 'scripts/new-prototype.mjs'), join(dir, 'p-v1.variants.html')]);
    const built = join(dir, 'p-v1.html');
    writeFileSync(built, readFileSync(built, 'utf8').replace(/<link[^>]*typekit[^>]*>/, ''));
    const run = spawnSync('node', [join(skill, 'scripts/check-prototype.mjs'), built], { encoding: 'utf8' });
    assert.equal(run.status, 1, run.stdout);
    assert.match(run.stdout, /Typekit/);
});

test('tilt: -rotate-2 on a theme highlight doubles the tilt', () => {
    assert.ok(errors('<span class="heading-highlight -rotate-2">x</span>').includes('tilt'));
});

test('check-prototype: layout classes on a variant section are an error, overflow-hidden is not', () => {
    const dir = mkdtempSync(join(tmpdir(), 'tm-proto-'));
    const build = (section) => {
        writeFileSync(join(dir, 'p-v1.variants.html'), fixture('variants-clean.variants.html').replace('<section data-variant="A">', section));
        execFileSync('node', [join(skill, 'scripts/new-prototype.mjs'), join(dir, 'p-v1.variants.html')]);
        return spawnSync('node', [join(skill, 'scripts/check-prototype.mjs'), join(dir, 'p-v1.html')], { encoding: 'utf8' });
    };
    assert.match(build('<section data-variant="A" class="grid gap-4">').stdout, /layout classes on the section/);
    assert.doesNotMatch(build('<section data-variant="A" class="overflow-hidden">').stdout, /layout classes/);
});

test('purchase-path: a configurator action beside a cart action warns; either alone does not', () => {
    const warns = (html) => lint(html).filter((f) => f.level === 'warn').map((f) => f.rule);
    const configurator = '<a class="button button-primary" href="#">Stel je veranda samen</a>';
    const cart = '<button class="button button-secondary">In winkelwagen</button>';
    assert.ok(warns(configurator + cart).includes('purchase-path'));
    assert.ok(!warns(configurator).includes('purchase-path'));
    assert.ok(!warns(cart).includes('purchase-path'));
});

test('block.mjs prints a block by marker with its sheet notes, and fails on an unknown marker', () => {
    const script = join(skill, 'scripts/block.mjs');
    const out = execFileSync('node', [script, 'button-primary'], { encoding: 'utf8' });
    assert.match(out, /<!-- SHEET: button/);
    assert.match(out, /<!-- COMPONENT: button-primary/);
    assert.doesNotMatch(out, /COMPONENT: button-secondary/);
    assert.equal(spawnSync('node', [script, 'no-such-block']).status, 1);
});
