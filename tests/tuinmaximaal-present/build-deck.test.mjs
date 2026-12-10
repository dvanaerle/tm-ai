// The present skill's deck build: the source becomes one self-contained HTML file before it is rendered.
import assert from 'node:assert/strict';
import { test } from 'node:test';
import { join } from 'node:path';
import { pathToFileURL } from 'node:url';
import { presentSkillDir } from '../../tools/design-skill.mjs';

const { assemble, remoteScripts } = await import(pathToFileURL(join(presentSkillDir, 'scripts/build-deck.mjs')).href);
const files = { 'tokens.css': ':root { --green: #003017; }', 'logo.svg': '<svg xmlns="http://www.w3.org/2000/svg"/>', 'img/a.png': Buffer.from([1, 2, 3]) };
const read = (path) => files[path];

test('inlines the token stylesheet in place of its link', () => {
    const html = assemble('<link rel="stylesheet" href="tokens.css"><style>a{}</style>', { read });
    assert.equal(html, '<style>\n:root { --green: #003017; }\n</style><style>a{}</style>');
});

test('inlines local images as data URIs and leaves remote ones alone', () => {
    const html = assemble('<img src="logo.svg" alt="Tuinmaximaal"><img src="img/a.png"><img src="https://x.test/b.png">', { read });
    assert.match(html, /<img src="data:image\/svg\+xml;base64,[^"]+" alt="Tuinmaximaal">/);
    assert.match(html, /<img src="data:image\/png;base64,AQID">/);
    assert.match(html, /<img src="https:\/\/x\.test\/b\.png">/);
});

test('fills the data block, escaped so a closing tag in a value cannot end the script', () => {
    const html = assemble('<script id="data" type="application/json">{{DATA}}</script>', { read, data: { note: '</script>' } });
    assert.equal(html, '<script id="data" type="application/json">{"note":"<\\/script>"}</script>');
});

test('leaves a src a script fills in, and inlines the local images the data file names', () => {
    const html = assemble('<script>`<img src="${p.img}">`</script><script id="data" type="application/json">{{DATA}}</script>', { read, data: { posts: [{ img: 'img/a.png', title: 'img.png' }] } });
    assert.match(html, /<img src="\$\{p\.img\}">/);
    assert.match(html, /"img":"data:image\/png;base64,AQID","title":"img.png"/);
});

test('inlines the remote scripts it was handed, escaped, and names the ones it needs', () => {
    const plot = 'https://cdn.jsdelivr.net/npm/@observablehq/plot@0.6.19/dist/plot.umd.min.js';
    const source = `<script src="${plot}"></script><script type="module">x</script>`;
    assert.deepEqual(remoteScripts(source), [plot]);
    const html = assemble(source, { read, scripts: { [plot]: 'var Plot = "</script>";' } });
    assert.equal(html, `<script data-inlined="${plot}">\nvar Plot = "<\\/script>";\n</script><script type="module">x</script>`);
});

test('inlines a local image in a CSS url()', () => {
    assert.equal(assemble('<style>.a { background: url(img/a.png) }</style>', { read }), '<style>.a { background: url(data:image/png;base64,AQID) }</style>');
});

test('names the asset it cannot find', () => {
    assert.throws(() => assemble('<img src="img/missing.png">', { read }), /img\/missing\.png/);
});

test('marks an inlined library with the URL it came from', () => {
    const url = 'https://cdn.jsdelivr.net/npm/d3@7.9.2/dist/d3.min.js';
    assert.match(assemble(`<script src="${url}"></script>`, { read, scripts: { [url]: 'x' } }), /^<script data-inlined="https:\/\/cdn\.jsdelivr\.net\/npm\/d3@7\.9\.2\/dist\/d3\.min\.js">/);
});
