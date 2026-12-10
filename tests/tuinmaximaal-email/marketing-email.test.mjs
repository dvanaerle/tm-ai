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

test('the kit takes every design value from tokens.css, the one file the present skill shares', () => {
    const source = readFileSync(join(emailSkillDir, '../../tools/email-sync/sections.mjml'), 'utf8');
    assert.doesNotMatch(source, /(?<!&)#[0-9a-f]{3,6}\b/i, 'a colour is var(--name), never hex');
    assert.doesNotMatch(source, /(font-size|line-height|font-weight)(="|:)(?!var\()[\d]/, 'type is var(--h1-size) and the like');
    assert.equal(readFileSync(join(emailSkillDir, 'assets/tokens.css'), 'utf8'),
        readFileSync(join(emailSkillDir, '../tuinmaximaal-present/assets/tokens.css'), 'utf8'));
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

    const exported = readFileSync(join(dir, 'upload/links.txt'), 'utf8').split('\n').map((line) => line.trim()).filter(Boolean);
    assert.equal(exported[0], '01-hero.png');
    for (const name of exported.slice(1)) {
        assert.match(name, /^frame-/, 'after the body images come only Header/Footer images');
        assert.ok(existsSync(join(dir, 'upload', name)), name);
    }

    // Every Header/Footer image gets an uploaded link, whatever the export found: the frame then holds no old link
    const frameNames = Object.values(JSON.parse(readFileSync(join(kit, 'frame-images.json'), 'utf8'))).map((file) => `frame-${file.split('/').pop()}`);
    const link = 'https://www.tuinmaximaal.nl/media/wysiwyg/tm/global/icons/email-mail-white.png';
    writeFileSync(join(dir, 'upload/links.txt'), ['01-hero.png', ...frameNames].map((name) => `${name}: ${link}`).join('\n'));
    const final = run(['final', 'body.html', 'upload/links.txt', 'email.html'], dir);
    assert.equal(final.code, 0, final.out);
    const email = readFileSync(join(dir, 'email.html'), 'utf8');
    assert.doesNotMatch(email, /digitalassets\/images/, 'no Header/Footer image keeps its old library link');
    assert.doesNotMatch(email, /src="images\//, 'no image stays a local file');
});

test('final names the Header/Footer images to upload when their links are gone or unchecked', () => {
    const dir = mkdtempSync(join(tmpdir(), 'email-'));
    writeFileSync(join(dir, 'body.html'), fill(sections.hero, 'https://www.tuinmaximaal.nl/media/wysiwyg/tm/global/icons/email-mail-white.png'));
    writeFileSync(join(dir, 'links.txt'), '');
    const final = run(['final', 'body.html', 'links.txt', 'email.html'], dir);
    // The old library links are gone (404 since 2026-12), and offline they can't be checked: both ask for the uploads.
    // Once the frame holds working links again, final passes without them.
    if (final.code !== 0) assert.match(final.out, /frame-tm-logo\.png/);
    for (const line of final.out.split('\n').filter((l) => l.startsWith('ERROR'))) assert.match(line, /Header\/Footer/, line);
});
