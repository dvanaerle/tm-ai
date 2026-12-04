// Numbered contact sheet of the JPGs in a folder, to choose photos.
// Usage: node contact-sheet.mjs <folder> [prefix] [out.png]
import { readdirSync, writeFileSync, rmSync } from 'node:fs';
import { join, resolve } from 'node:path';
import { tmpdir } from 'node:os';
import { pathToFileURL } from 'node:url';
import { playwright } from '../lib.mjs';

const [folderArg, prefix = '', outArg = 'contact-sheet.png'] = process.argv.slice(2);
const folder = resolve(folderArg);
const num = f => parseInt(f.match(/(\d+)\D*$/)?.[1] ?? '0', 10);
const files = readdirSync(folder).filter(f => f.startsWith(prefix) && /\.jpe?g$/i.test(f)).sort((a, b) => num(a) - num(b));
const html = `<body style="margin:0;display:grid;grid-template-columns:repeat(6,1fr);gap:3px;background:#fff">${files.map(f =>
  `<figure style="margin:0;position:relative;aspect-ratio:3/2;background:#ddd"><img src="${pathToFileURL(join(folder, f)).href}" style="width:100%;height:100%;object-fit:cover;display:block"><figcaption style="position:absolute;top:2px;left:2px;background:#fff;font:bold 13px sans-serif;padding:1px 3px">${f.replace(/\.jpe?g$/i, '').slice(-24)}</figcaption></figure>`).join('')}</body>`;
const tmp = join(tmpdir(), `contact-${Date.now()}.html`);
writeFileSync(tmp, html);
const { chromium } = await playwright();
const b = await chromium.launch({ args: ['--allow-file-access-from-files'] });
const p = await b.newPage({ viewport: { width: 1500, height: 900 } });
await p.goto(pathToFileURL(tmp).href, { waitUntil: 'load', timeout: 600000 });
await p.screenshot({ path: resolve(outArg), fullPage: true });
await b.close();
rmSync(tmp);
console.log(`${files.length} photos -> ${resolve(outArg)}`);
