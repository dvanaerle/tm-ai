// Builds a bento: <dir>/source.html -> <dir>/<name>.html (icons and images inline), .png and .pdf.
// Without Playwright and Chromium it writes the .html only and says so.
// Usage: node build.mjs <dir> [--name <name>] [--variant <variant>]
// The canvas size is read from the .sheet element; {{prefix:icon}} comes from <dir>/icons.json.
import { existsSync, readFileSync, writeFileSync } from 'node:fs';
import { basename, join, resolve } from 'node:path';
import { pathToFileURL } from 'node:url';
import { args, playwright } from '../lib.mjs';

const { flags, rest } = args();
const dir = resolve(rest[0] || '.');
const variant = flags.variant;
const name = `${flags.name || basename(dir)}${variant ? `-${variant}` : ''}`;
const icons = existsSync(join(dir, 'icons.json')) ? JSON.parse(readFileSync(join(dir, 'icons.json'), 'utf8')) : {};
const mime = { png: 'image/png', jpg: 'image/jpeg', jpeg: 'image/jpeg', webp: 'image/webp', svg: 'image/svg+xml', gif: 'image/gif' };

const html = readFileSync(join(dir, 'source.html'), 'utf8')
  .replace('<html lang=', variant ? `<html data-variant="${variant}" lang=` : '<html lang=')
  .replace(/\{\{([\w:-]+)\}\}/g, (_, n) => {
    if (!icons[n]) throw new Error(`icon missing from icons.json: ${n} (node icons.mjs <dir> ${n})`);
    return icons[n];
  })
  .replace(/(src="|url\()(assets\/[^")]+\.(png|jpe?g|webp|svg|gif))/g, (_, pre, p, ext) =>
    `${pre}data:${mime[ext]};base64,${readFileSync(join(dir, p)).toString('base64')}`);
const out = join(dir, `${name}.html`);
writeFileSync(out, html);

const htmlOnly = (reason) => {
  console.log(`${name}: -> .html only (${reason}); the PNG and PDF need Playwright with Chromium`);
  process.exit(0);
};
const chromium = (await playwright({ optional: true }))?.chromium;
if (!chromium) htmlOnly('Playwright not found');
const browser = await chromium.launch().catch((error) => htmlOnly(error.message.split('\n')[0]));
const page = await browser.newPage({ viewport: { width: 2400, height: 2400 } });
await page.goto(pathToFileURL(out).href, { waitUntil: 'networkidle' });
await page.emulateMedia({ media: 'print' });
await page.evaluate(() => document.documentElement.style.setProperty('--s', '1'));
const sheet = await page.$('.sheet');
const box = await sheet.boundingBox();
await sheet.screenshot({ path: join(dir, `${name}.png`) });
await page.pdf({ path: join(dir, `${name}.pdf`), width: `${box.width}px`, height: `${box.height}px`, printBackground: true });
await browser.close();
console.log(`${name}: ${box.width}x${box.height} -> .html .png .pdf`);
