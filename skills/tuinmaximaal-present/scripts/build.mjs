// Builds a bento: <dir>/source.html -> <dir>/<name>.html (icons, tokens and images inline, by the deck's assemble()), .png and .pdf.
// Usage: node build.mjs <dir> [--name <name>] [--variant <variant>]
// The canvas size is read from the .sheet element; {{prefix:icon}} comes from <dir>/icons.json. tokens.css and logo.svg
// resolve beside the source first, then in the skill's assets/. A colour outside the theme fails the build.
import { existsSync, readFileSync, writeFileSync } from 'node:fs';
import { basename, join, resolve } from 'node:path';
import { args, assetReader, openPage } from './lib.mjs';
import { assemble } from './build-deck.mjs';
import { checkTheme, report, themeTokens } from './check-deck.mjs';

const { flags, rest } = args();
const dir = resolve(rest[0] || '.');
const variant = flags.variant;
const name = `${flags.name || basename(dir)}${variant ? `-${variant}` : ''}`;
const icons = existsSync(join(dir, 'icons.json')) ? JSON.parse(readFileSync(join(dir, 'icons.json'), 'utf8')) : {};

const source = readFileSync(join(dir, 'source.html'), 'utf8')
  .replace('<html lang=', variant ? `<html data-variant="${variant}" lang=` : '<html lang=')
  .replace(/\{\{([\w:-]+)\}\}/g, (_, n) => {
    if (!icons[n]) throw new Error(`icon missing from icons.json: ${n} (node icons.mjs <dir> ${n})`);
    return icons[n];
  });
const html = assemble(source, { read: assetReader(dir) });
const findings = checkTheme(html, { tokens: themeTokens() });
const out = join(dir, `${name}.html`);
writeFileSync(out, html);

const { browser, page } = await openPage(out, { width: 2400, height: 2400 });
await page.emulateMedia({ media: 'print' });
await page.evaluate(() => document.documentElement.style.setProperty('--s', '1'));
const sheet = await page.$('.sheet');
const box = await sheet.boundingBox();
await sheet.screenshot({ path: join(dir, `${name}.png`) });
await page.pdf({ path: join(dir, `${name}.pdf`), width: `${box.width}px`, height: `${box.height}px`, printBackground: true });
await browser.close();
console.log(`${name}: ${box.width}x${box.height} -> .html .png .pdf`);
process.exitCode = report(findings);
