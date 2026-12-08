#!/usr/bin/env node
/**
 * Captures reference pages for a moodboard: per URL and width a full-page screenshot, one slice per top-level
 * section with its heading as label, and the page's section sequence. Writes refs/index.json (merged with earlier
 * runs) and numbered contact sheets of this run's slices, so the agent judges many slices in one look.
 * Cookie banners are accepted or removed (shadow DOM included); a bot wall or an error is reported and skipped.
 *
 * Usage: node capture-ref.mjs <url> [<url> ...] [--out refs] [--widths 390,1440]
 * Needs Playwright with Chromium, resolved from the current directory or the environment.
 */
import { existsSync, mkdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { join, resolve } from 'node:path';
import { pathToFileURL } from 'node:url';
import { parseArgs } from 'node:util';
import { playwright } from './lib.mjs';

const { values, positionals: urls } = parseArgs({
    allowPositionals: true,
    options: {
        out: { type: 'string', default: 'refs' },
        widths: { type: 'string', default: '390,1440' },
    },
});
if (!urls.length) {
    console.error('Usage: node capture-ref.mjs <url> [<url> ...] [--out refs] [--widths 390,1440]');
    process.exit(1);
}
const out = resolve(values.out);
mkdirSync(out, { recursive: true });
const widths = values.widths.split(',').map(Number);
const MAX_HEIGHT = 16000;
const WALL = /access denied|captcha|are you a robot|verify you are human|just a moment|attention required|request blocked|forbidden/i;

const nameOf = (url) => {
    const u = new URL(url);
    if (u.protocol === 'file:') return u.pathname.split('/').pop().replace(/\.html?$/, '');
    return (u.hostname.replace(/^www\./, '') + u.pathname).replace(/\W+/g, '-').replace(/-$/, '');
};

// In the page: accept a consent dialog, else remove it; then any fixed layer still covering the screen.
async function clearOverlays(page) {
    const accept = /^(alles? accepteren|accepteer( alles| alle cookies)?|akkoord|alle cookies toestaan|accept( all)?( cookies)?|allow all( cookies)?|agree|i agree|ok(é|ay)?|got it|alle akzeptieren|akzeptieren|tout accepter|accepter)$/i;
    for (const frame of page.frames()) {
        const button = frame.getByRole('button', { name: accept }).first();
        if (await button.isVisible({ timeout: 500 }).catch(() => false)) {
            await button.click({ timeout: 2000 }).catch(() => {});
            await page.waitForLoadState('domcontentloaded').catch(() => {});
            await page.waitForTimeout(800);
            break;
        }
    }
    await page.evaluate(removeOverlays);
}

// In the page: removes consent layers (shadow DOM included) and fixed layers covering a third of the screen,
// never the page itself (html, body, or an ancestor of <main>).
function removeOverlays() {
    const all = (root) => [...root.querySelectorAll('*')].flatMap((el) => (el.shadowRoot ? [el, ...all(el.shadowRoot)] : [el]));
    const area = (el) => el.getBoundingClientRect().width * el.getBoundingClientRect().height;
    const page = (el) => el === document.body || el === document.documentElement || el.contains(document.querySelector('main'));
    const consent = (el) => /cookie|consent|gdpr|onetrust|didomi|cookiebot|usercentrics|cmp/.test(`${el.id} ${el.className} ${el.tagName}`.toLowerCase()) && area(el) > 0;
    const covering = (el) => getComputedStyle(el).position === 'fixed' && area(el) > innerWidth * innerHeight * 0.3 && !el.querySelector('nav, header');
    all(document).filter((el) => !page(el) && (consent(el) || covering(el))).forEach((el) => el.remove());
    for (const el of [document.documentElement, document.body]) if (el) el.style.overflow = 'visible';
}

// In the page: the top-level sections. From <main> (or <body>), a block holding most of its parent's height splits
// into its own children, so page wrappers give way to the sections inside; every visible block at least 120 px
// tall is a section, labelled by its first heading, else its first words.
function sections() {
    const visible = (el) => el.getBoundingClientRect().height >= 120 && getComputedStyle(el).display !== 'none';
    const split = (el, depth) => {
        const kids = [...el.children].filter(visible);
        const tall = el.getBoundingClientRect().height;
        if (depth > 8 || !kids.length) return [el];
        return kids.flatMap((kid) => (kid.getBoundingClientRect().height > tall * 0.6 || kids.length === 1 ? split(kid, depth + 1) : [kid]));
    };
    const root = document.querySelector('main') ?? document.body;
    const blocks = split(root, 0);
    const header = document.querySelector('header');
    if (header && !root.contains(header) && visible(header)) blocks.unshift(header);
    return blocks.map((el) => {
        const box = el.getBoundingClientRect();
        const words = (text) => text?.trim().replace(/\s+/g, ' ').slice(0, 60);
        const label = words(el.querySelector('h1, h2, h3, [role=heading]')?.textContent) || el.getAttribute('aria-label') || words(el.innerText) || el.tagName.toLowerCase();
        return { top: Math.round(box.top + scrollY), height: Math.round(box.height), label };
    });
}

const pw = await playwright();
const browser = await pw.chromium.launch({ args: ['--disable-blink-features=AutomationControlled'] });
const userAgent = (await browser.newPage().then(async (p) => [await p.evaluate(() => navigator.userAgent), await p.close()]))[0].replace('HeadlessChrome', 'Chrome');
const indexFile = join(out, 'index.json');
const index = existsSync(indexFile) ? JSON.parse(readFileSync(indexFile, 'utf8')) : [];
const slices = [];

for (const url of urls) {
    const name = nameOf(url);
    for (const width of widths) {
        const phone = width < 768;
        const context = await browser.newContext({ viewport: { width, height: phone ? 844 : 900 }, isMobile: phone, hasTouch: phone, userAgent, locale: 'nl-NL' });
        const page = await context.newPage();
        const entry = { url, name, width };
        try {
            const response = await page.goto(url, { waitUntil: 'domcontentloaded', timeout: 30000 });
            await page.waitForLoadState('networkidle', { timeout: 8000 }).catch(() => {});
            const text = `${await page.title()} ${(await page.locator('body').innerText().catch(() => '')).slice(0, 400)}`;
            if ((response && response.status() >= 400) || WALL.test(text)) throw new Error(`bot wall or error page (${response?.status()}): ${text.trim().slice(0, 80)}`);
            // A page served without its styles (default serif type) is a quieter bot wall
            if (await page.evaluate(() => /^"?times/i.test(getComputedStyle(document.body).fontFamily))) throw new Error('served unstyled: likely a bot wall');
            await clearOverlays(page);
            // Scroll through once so lazy images load, then settle at the top
            for (let y = 0; y < Math.min(MAX_HEIGHT, await page.evaluate(() => document.body.scrollHeight)); y += 600) {
                await page.evaluate((top) => scrollTo(0, top), y);
                await page.waitForTimeout(120);
            }
            await page.evaluate(() => scrollTo(0, 0));
            await page.waitForTimeout(600);
            await clearOverlays(page);
            const height = Math.min(MAX_HEIGHT, await page.evaluate(() => document.documentElement.scrollHeight));
            entry.title = await page.title();
            entry.file = `${name}-${width}.png`;
            await page.screenshot({ path: join(out, entry.file), fullPage: true, clip: { x: 0, y: 0, width, height } });
            entry.sections = (await page.evaluate(sections)).filter((s) => s.top < height).map((s, i) => ({ n: i + 1, ...s, height: Math.min(s.height, height - s.top) }));
            for (const s of entry.sections) {
                s.file = `${name}-${width}-s${String(s.n).padStart(2, '0')}.png`;
                await page.screenshot({ path: join(out, s.file), fullPage: true, clip: { x: 0, y: s.top, width, height: s.height } });
                slices.push({ file: s.file, caption: `${name} ${width} s${s.n} · ${s.label}` });
            }
            console.log(`${name} @${width}: ${entry.sections.length} sections · ${entry.sections.map((s) => s.label).join(' › ')}`);
        } catch (error) {
            entry.blocked = error.message.split('\n')[0];
            console.log(`${name} @${width}: skipped, ${entry.blocked}`);
        }
        await context.close();
        const at = index.findIndex((e) => e.url === url && e.width === width);
        if (at >= 0) index[at] = entry;
        else index.push(entry);
    }
}
writeFileSync(indexFile, JSON.stringify(index, null, 2));

// Contact sheets: this run's slices, 20 per sheet, numbered in the order the index lists them
const page = await browser.newPage({ viewport: { width: 1500, height: 900 } });
for (let sheet = 0; sheet * 20 < slices.length; sheet++) {
    const tiles = slices.slice(sheet * 20, sheet * 20 + 20).map((s, i) => `<figure><b>${sheet * 20 + i + 1}</b><img src="${s.file}"><figcaption>${s.caption.replace(/</g, '&lt;')}</figcaption></figure>`).join('');
    const html = `<!doctype html><style>body{margin:12px;font:13px system-ui;display:grid;grid-template-columns:repeat(5,1fr);gap:12px;align-items:start}figure{margin:0;position:relative}img{width:100%;max-height:420px;object-fit:cover;object-position:top;display:block;border:1px solid #ddd}b{position:absolute;top:4px;left:4px;background:#000;color:#fff;padding:2px 6px}figcaption{margin-top:4px}</style>${tiles}`;
    const file = `contact-${sheet + 1}.png`;
    writeFileSync(join(out, '.contact.html'), html);
    await page.goto(pathToFileURL(join(out, '.contact.html')).href, { waitUntil: 'load' });
    await page.screenshot({ path: join(out, file), fullPage: true });
    console.log(`contact sheet: ${join(out, file)}`);
}
rmSync(join(out, '.contact.html'), { force: true });
await browser.close();
