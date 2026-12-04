// Copies photos at a maximum long side (default 2400 px) as JPEG, for use in a bento.
// Usage: node resize.mjs <out-dir> <file>... [--max 2400]
import { mkdirSync, writeFileSync } from 'node:fs';
import { basename, join, resolve } from 'node:path';
import { pathToFileURL } from 'node:url';
import { args, playwright } from '../lib.mjs';

const { flags, rest: [outArg, ...files] } = args();
const out = resolve(outArg);
const max = Number(flags.max || 2400);
mkdirSync(out, { recursive: true });
const { chromium } = await playwright();
// File access lets the canvas export images loaded from disk.
const b = await chromium.launch({ args: ['--allow-file-access-from-files'] });
const p = await b.newPage();
await p.goto(pathToFileURL(resolve(files[0])).href);
for (const f of files) {
  const r = await p.evaluate(async ({ src, max }) => {
    const img = new Image(); img.src = src; await img.decode();
    const s = Math.min(1, max / Math.max(img.naturalWidth, img.naturalHeight));
    const c = document.createElement('canvas'); c.width = Math.round(img.naturalWidth * s); c.height = Math.round(img.naturalHeight * s);
    c.getContext('2d').drawImage(img, 0, 0, c.width, c.height);
    return { url: c.toDataURL('image/jpeg', 0.86), w: img.naturalWidth, h: img.naturalHeight, cw: c.width, ch: c.height };
  }, { src: pathToFileURL(resolve(f)).href, max });
  const name = basename(f).replace(/\.\w+$/, '.jpg');
  writeFileSync(join(out, name), Buffer.from(r.url.split(',')[1], 'base64'));
  console.log(`${name}: ${r.w}x${r.h} -> ${r.cw}x${r.ch} (${r.h > r.w ? 'portrait' : 'landscape'})`);
}
await b.close();
