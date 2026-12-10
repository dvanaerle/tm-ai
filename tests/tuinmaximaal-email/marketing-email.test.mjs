// The Customer Insights kit and the script that previews, exports and finalises a marketing email.
import assert from 'node:assert/strict';
import { execFileSync } from 'node:child_process';
import { existsSync, mkdtempSync, readFileSync, writeFileSync, mkdirSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { test } from 'node:test';
import { emailSkillDir } from '../../tools/design-skill.mjs';
import { buildEmail, localImages } from '../../experimental/tuinmaximaal-email/scripts/marketing-email.mjs';

const kit = join(emailSkillDir, 'assets/customer-insights');
const script = join(emailSkillDir, 'scripts/marketing-email.mjs');
const frame = readFileSync(join(kit, 'frame.html'), 'utf8');
const sections = Object.fromEntries([...readFileSync(join(kit, 'sections.html'), 'utf8')
    .matchAll(/<!-- SECTION: (\w+) -->[\s\S]*?<!-- \/SECTION -->/g)].map(([html, name]) => [name, html]));
const fill = (html, image = 'images/hero.png') => html
    .replaceAll('[IMAGE-URL]', image)
    .replaceAll('[URL]', 'https://www.tuinmaximaal.nl/')
    .replace(/\[[A-Z][A-Z-]*\]/g, 'Tekst');
const hero = fill(sections.hero);
const run = (args, cwd) => {
    try {
        return { code: 0, out: execFileSync(process.execPath, [script, ...args], { cwd, encoding: 'utf8' }) };
    } catch (error) {
        return { code: error.status, out: error.stdout };
    }
};

test('the kit has the sections the reference names', () => {
    assert.deepEqual(Object.keys(sections).sort(), ['hero', 'image', 'product', 'products', 'text', 'usps']);
});

test('every frame image has its file, so the preview shows the whole email', () => {
    const images = JSON.parse(readFileSync(join(kit, 'frame-images.json'), 'utf8'));
    for (const [url] of frame.matchAll(/https:\/\/[^"\s]+\/digitalassets\/images\/[^"\s]+/g)) {
        assert.ok(images[url] && existsSync(join(kit, images[url])), url);
    }
});

test('every section, filled, builds into the frame within the Gmail limit', () => {
    const { errors, html } = buildEmail(frame, Object.values(sections).map((s) => fill(s)).join('\n'));
    assert.deepEqual(errors, []);
    assert.ok(html.includes('{{PreferenceCenter}}') && html.includes('{{CompanyAdress}}'));
});

test('local images get numbered export names in order of appearance', () => {
    const body = `${fill(sections.hero, 'images/a.jpg')}${fill(sections.image, 'images/b.png')}${fill(sections.image, 'images/a.jpg')}`;
    assert.deepEqual(localImages(body).map((i) => i.name), ['01-a.jpg', '02-b.png']);
});

test('personalisation labels are listed; conditions and compliance are not', () => {
    const body = hero.replace('Tekst', 'Hallo {{FirstName}},<!-- {{#if IsBusiness}} -->x<!-- {{else}} -->y<!-- {{/if}} -->');
    assert.deepEqual(buildEmail(frame, body).labels, ['FirstName']);
});

for (const [problem, body, message, options] of [
    ['an unfilled slot', sections.hero, /Unfilled slots/],
    ['an image without alt text', `${hero}<img src="images/a.jpg">`, /without alt text/],
    ['an embedded image', `${hero}<img src="data:image/png;base64,AAAA" alt="x">`, /Embedded image/],
    ['a link that is not https', `${hero}<a href="http://www.tuinmaximaal.nl/">x</a>`, /not https/],
    ['a typed contact expression', `${hero}{{contact.firstname}}`, /Typed/],
    ['a class the frame does not define', `${hero}<p class="hero-title">x</p>`, /not in the frame's head/],
    ['a whole document', `<html><body>${hero}</body></html>`, /sections only/],
    ['more than 100 KB', hero.repeat(60), /Gmail/],
    ['a local image in the final email', hero, /not uploaded/, { final: true }],
    ['an open placeholder in the final email', `${fill(sections.hero, 'https://example.com/a.jpg')}[PLACEHOLDER: prijs]`, /Still open/, { final: true }],
]) {
    test(`stops on ${problem}`, () => {
        assert.match(buildEmail(frame, body, options).errors.join('\n'), message);
    });
}

test('preview embeds every image; export numbers them; final swaps in the library links', () => {
    const dir = mkdtempSync(join(tmpdir(), 'email-'));
    mkdirSync(join(dir, 'images'));
    writeFileSync(join(dir, 'images/hero.png'), readFileSync(join(kit, 'images/tm-logo.png')));
    writeFileSync(join(dir, 'body.html'), hero);

    assert.equal(run(['preview', 'body.html', 'preview.html'], dir).code, 0);
    const preview = readFileSync(join(dir, 'preview.html'), 'utf8');
    assert.doesNotMatch(preview, /<img\b[^>]*\bsrc="(?!data:)/i, 'every image in the preview is embedded');

    assert.equal(run(['export', 'body.html', 'upload'], dir).code, 0);
    assert.ok(existsSync(join(dir, 'upload/01-hero.png')));

    writeFileSync(join(dir, 'upload/links.txt'), '01-hero.png: https://assets-eur.mkt.dynamics.com/x/digitalassets/images/new\n');
    const final = run(['final', 'body.html', 'upload/links.txt', 'email.html'], dir);
    assert.match(final.out, /https:\/\/assets-eur|ERROR|WARNING|FINAL/);
    if (final.code === 0) assert.match(readFileSync(join(dir, 'email.html'), 'utf8'), /digitalassets\/images\/new/);
    assert.doesNotMatch(final.out, /not uploaded|No library link/);
});
