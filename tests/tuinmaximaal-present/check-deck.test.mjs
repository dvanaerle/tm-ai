// The present skill's deck check (scripts/check-deck.mjs): the rules a source or a built deck breaks, by slide.
import assert from 'node:assert/strict';
import { test } from 'node:test';
import { join } from 'node:path';
import { pathToFileURL } from 'node:url';
import { presentSkillDir } from '../../tools/design-skill.mjs';

const { checkDeck, chipClearance } = await import(pathToFileURL(join(presentSkillDir, 'scripts/check-deck.mjs')).href);
const tokens = ':root { --green: #003017; --orange: #FF8000; --white: #FFFFFF; }';
const deck = (...slides) => `<style>.a{color:var(--green)}</style><main>${slides.map((s) => `<section class="slide">${s}</section>`).join('')}</main>`;
const rules = (html, data) => checkDeck(html, { tokens, data }).map((f) => `${f.slide}:${f.rule}`);

test('a clean deck has no findings', () => {
    const html = deck('<h1>Ruim boven <span class="hl">plan</span></h1><div data-plot="sales"></div><p class="source">Sales Totaal</p><aside class="notes">v2 → v3</aside>');
    assert.deepEqual(rules(html, { sales: [1] }), []);
});

test('flags a hex that is not a theme colour, and accepts theme hexes in any case or length', () => {
    assert.deepEqual(rules('<style>.a{color:#003017;background:#fff;border-color:#C9BFB4}</style>' + deck('')), ['0:off-theme-hex']);
});

test('flags arrow glyphs used as connectors in slide text, not in speaker notes', () => {
    assert.deepEqual(rules(deck('<p>13 → 5</p>', '<p>Stap 1 › stap 2</p>', '<aside class="notes">13 → 5</aside>')), ['1:glyph-connector', '2:glyph-connector']);
});

test('reads comments as source notes and a section nested in a slide as part of it', () => {
    assert.deepEqual(rules(deck('<!-- rail: 1 → 2 --><section><p>a</p></section><p>b → c</p>')), ['1:glyph-connector']);
});

test('flags a version suffix in slide text', () => {
    assert.deepEqual(rules(deck('<p>home-open-v6.png</p>')), ['1:version-in-text']);
});

test('flags a second highlight on one slide', () => {
    assert.deepEqual(rules(deck('<h1><span class="hl">a</span> en <span class="hl">b</span></h1>')), ['1:one-highlight']);
});

test('flags a data slide without a source label', () => {
    assert.deepEqual(rules(deck('<table><tr><td>1</td></tr></table>', '<svg></svg><p class="source">Bron</p>')), ['1:source-label']);
});

test('flags a plot whose values are not in the data file', () => {
    const html = deck('<div data-plot="sales.months"></div><p class="source">Bron</p>', '<div data-plot="traffic"></div><p class="source">Bron</p>');
    assert.deepEqual(rules(html, { sales: { months: [] } }), ['2:plot-data']);
});

test('measures the drawn plate, tilt included, against the words beside it on its line', () => {
    // A 50px word at x 100–200; the plate reaches 9px (0.18em) past it on each side and tilts −2°, adding 22.5 · sin 2° ≈ 0.79px
    const word = { left: 100, right: 200, top: 0, bottom: 50 };
    const inset = { left: -9, right: -9, top: 4, bottom: 1 };
    const gap = chipClearance({ word, inset, angle: -2, before: { left: 40, right: 85, top: 0, bottom: 50 }, after: { left: 220, right: 300, top: 0, bottom: 50 } });
    assert.ok(Math.abs(gap - 5.215) < 0.01, `gap ${gap}`);
});

test('ignores a neighbour on another line, and a side with none', () => {
    const word = { left: 100, right: 200, top: 0, bottom: 50 };
    const inset = { left: -9, right: -9, top: 4, bottom: 1 };
    assert.equal(chipClearance({ word, inset, angle: 0, before: { left: 1500, right: 1600, top: -60, bottom: -10 }, after: null }), Infinity);
});

test('a glyph on the next line counts as off the line even where the line boxes overlap', () => {
    const word = { left: 100, right: 200, top: 0, bottom: 50 };
    const inset = { left: -9, right: -9, top: 4, bottom: 1 };
    assert.equal(chipClearance({ word, inset, angle: 0, before: null, after: { left: 0, right: 40, top: 45, bottom: 105 } }), Infinity);
});

test('reads no colours inside a library the build inlined', () => {
    assert.deepEqual(rules('<script data-inlined="https://cdn.jsdelivr.net/npm/d3">var c = "#4269d0";</script>' + deck('')), []);
});
