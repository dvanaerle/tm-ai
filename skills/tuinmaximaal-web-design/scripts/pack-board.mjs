#!/usr/bin/env node
// A chat's file viewer (claude.ai, ChatGPT) shows the HTML file alone, without refs/: every image goes in as a data URI.
import { existsSync, readFileSync, statSync, writeFileSync } from 'node:fs';
import { dirname, resolve } from 'node:path';
import { parseArgs } from 'node:util';
import { playwright } from './lib.mjs';

const { values, positionals } = parseArgs({ allowPositionals: true, options: { out: { type: 'string' } } });
if (positionals.length !== 1) {
    console.error('Usage: node pack-board.mjs <board.html> [--out <packed.html>]   (default: the board itself, in place)');
    process.exit(1);
}
const board = resolve(positionals[0]);
const out = resolve(values.out ?? board);
const html = readFileSync(board, 'utf8');
const REF = /(\b(?:src|data-desktop)=")((?!data:|https?:|\/\/)[^"]+\.(?:png|jpe?g|webp))"/g;
const files = [...new Set([...html.matchAll(REF)].map((m) => m[2]))];
const missing = files.filter((file) => !existsSync(resolve(dirname(board), file)));
if (missing.length) {
    console.error(`Missing images: ${missing.join(', ')}`);
    process.exit(1);
}

const raw = (file) => `data:image/${file.endsWith('.png') ? 'png' : file.endsWith('.webp') ? 'webp' : 'jpeg'};base64,${readFileSync(resolve(dirname(board), file)).toString('base64')}`;
const uris = new Map(files.map((file) => [file, raw(file)]));

const pw = await playwright({ optional: true });
const browser = pw && (await pw.chromium.launch().catch(() => null));
if (browser) {
    const page = await browser.newPage();
    for (const [file, uri] of uris) {
        const webp = await page.evaluate(async (src) => {
            const img = new Image();
            img.src = src;
            await img.decode();
            const scale = Math.min(1, 1024 / img.naturalWidth);
            const canvas = Object.assign(document.createElement('canvas'), { width: Math.round(img.naturalWidth * scale), height: Math.round(img.naturalHeight * scale) });
            canvas.getContext('2d').drawImage(img, 0, 0, canvas.width, canvas.height);
            return canvas.toDataURL('image/webp', 0.7);
        }, uri);
        if (webp.startsWith('data:image/webp') && webp.length < uri.length) uris.set(file, webp);
    }
    await browser.close();
} else {
    console.warn('Playwright not found: the images go in as they are, so the file is larger');
}

writeFileSync(out, html.replace(REF, (_, attr, file) => `${attr}${uris.get(file)}"`));
console.log(`${out}: ${files.length} images inside, ${(statSync(out).size / 1e6).toFixed(1)} MB`);
