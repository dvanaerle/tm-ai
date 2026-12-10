#!/usr/bin/env node
/**
 * Builds a Customer Insights marketing email in three steps. The body holds sections from
 * assets/customer-insights/sections.html, filled in; its images are files beside it (src="images/hero.jpg").
 *
 *   preview <body.html> <preview.html>   the whole email with every image embedded, to look at in Claude or a browser
 *   export  <body.html> <folder>         the body's images, numbered (01-hero.jpg …), for the Customer Insights library,
 *                                        plus each Header/Footer image whose link is gone (frame-tm-logo.png …),
 *                                        or all of them when the links can't be checked
 *   final   <body.html> <links.txt> <email.html>
 *                                        the email to paste: each image's library link from links.txt
 *                                        (one "01-hero.jpg https://…" per line), checked
 *
 * Each step prints ERROR lines (exit 1, nothing written), WARNING lines, and what it wrote.
 */
import { copyFileSync, existsSync, mkdirSync, readFileSync, statSync, writeFileSync } from 'node:fs';
import { basename, dirname, extname, join, resolve } from 'node:path';
import { pathToFileURL } from 'node:url';

const GMAIL_CLIP = 100 * 1024;
const COMPLIANCE = ['{{PreferenceCenter}}', '{{CompanyAdress}}'];
const MIME = { '.png': 'image/png', '.jpg': 'image/jpeg', '.jpeg': 'image/jpeg', '.gif': 'image/gif', '.webp': 'image/webp' };
const kit = join(import.meta.dirname, '../assets/customer-insights');

const isLocal = (src) => !/^(https?:|data:|\{\{)/i.test(src);

/** The body's local images in order of appearance, each with its export name (01-hero.jpg). */
export function localImages(body) {
    const sources = [...new Set([...body.matchAll(/<img\b[^>]*\bsrc="([^"]+)"/gi)].map((m) => m[1]).filter(isLocal))];
    return sources.map((src, index) => ({ src, name: `${String(index + 1).padStart(2, '0')}-${basename(src)}` }));
}

/** Puts body into frame and checks it. final: every image must be online (no local files). */
export function buildEmail(frame, body, { final = false } = {}) {
    const errors = [];
    const warnings = [];
    if (!frame.includes('<!-- BODY -->')) errors.push('The frame has no <!-- BODY --> marker: run npm run email:sync');
    if (!body.trim()) errors.push('The body is empty');
    if (/<\/?(html|head|body)\b/i.test(body)) errors.push('The body holds <html>, <head> or <body>: it takes sections only');
    const html = frame.replace('<!-- BODY -->', body.trim());

    const slots = [...new Set(body.match(/\[[A-Z][A-Z-]*\]/g) ?? [])];
    if (slots.length) errors.push(`Unfilled slots: ${slots.join(', ')}`);
    for (const [tag] of body.matchAll(/<img\b[^>]*>/gi)) {
        const src = tag.match(/\bsrc="([^"]*)"/i)?.[1] ?? '';
        if (!/\balt="[^"]+"/i.test(tag)) errors.push(`Image without alt text: ${src || tag.slice(0, 80)}`);
        if (/^data:/i.test(src)) errors.push('Embedded image in the body: put the file in images/ and use its path; preview embeds it');
        else if (final && isLocal(src)) errors.push(`Image not uploaded: ${src} has no library link`);
        else if (/^http:/i.test(src)) errors.push(`Image that is not https: ${src}`);
    }
    for (const [, href] of body.matchAll(/\bhref="([^"]*)"/gi)) {
        if (!/^(https:\/\/|mailto:|tel:|\{\{)/.test(href)) errors.push(`Link that is not https: ${href || '(empty)'}`);
    }
    if (/\{\{\s*contact\./i.test(body)) errors.push('Typed {{contact.…}} expression: real-time journeys need a {{Label}} bound in the Personalize tab');
    for (const label of COMPLIANCE) if (!html.includes(label)) errors.push(`${label} is missing: keep the frame's Footer`);
    const defined = new Set((frame.match(/<style[\s\S]*?<\/style>/gi) ?? []).join('').match(/\.[\w-]+/g)?.map((c) => c.slice(1)));
    for (const [, list] of body.matchAll(/\bclass="([^"]*)"/gi)) {
        for (const name of list.split(/\s+/).filter(Boolean)) if (!defined.has(name)) errors.push(`Class ${name} is not in the frame's head: use a kit section or inline styles`);
    }
    const compact = html.replace(/\n[ \t]+/g, '\n').replace(/\n{2,}/g, '\n');
    const size = Buffer.byteLength(compact);
    if (size > GMAIL_CLIP) errors.push(`${Math.round(size / 1024)} KB: Gmail cuts emails off above 100 KB; drop or shorten a section`);

    const facts = body.match(/\[PLACEHOLDER:[^\]]*\]/g) ?? [];
    if (facts.length) (final ? errors : warnings).push(`Still open: ${facts.join(', ')}`);
    const labels = [...new Set([...body.matchAll(/\{\{\s*(?![#/]|else\b)([\w.]+)\s*\}\}/g)].map((m) => m[1]))];
    return { html: compact, errors: [...new Set(errors)], warnings, labels, size };
}

/** Swaps each image source in html by replace(src) → new src, or keeps it. */
const swapImages = (html, replace) => html.replace(/(<img\b[^>]*\bsrc=")([^"]+)(")/gi, (all, open, src, close) => `${open}${replace(src) ?? src}${close}`);
const dataUri = (file) => `data:${MIME[extname(file).toLowerCase()] ?? 'application/octet-stream'};base64,${readFileSync(file).toString('base64')}`;

function preview(bodyPath, outPath) {
    const body = readFileSync(bodyPath, 'utf8');
    const result = buildEmail(readFileSync(join(kit, 'frame.html'), 'utf8'), body);
    for (const { src } of localImages(body)) {
        if (!existsSync(resolve(dirname(bodyPath), src))) result.errors.push(`Image file not found: ${src}`);
    }
    const remote = [...body.matchAll(/<img\b[^>]*\bsrc="(https:[^"]+)"/gi)].map((m) => m[1]);
    if (remote.length) result.warnings.push(`Online images stay online and depend on that site: ${[...new Set(remote)].join(', ')}; a file in images/ goes to the library instead`);
    if (!report(result)) return;
    const frameImages = JSON.parse(readFileSync(join(kit, 'frame-images.json'), 'utf8'));
    const html = swapImages(result.html, (src) => {
        if (frameImages[src]) return dataUri(join(kit, frameImages[src]));
        if (isLocal(src)) return dataUri(resolve(dirname(bodyPath), src));
        return undefined;
    });
    writeFileSync(outPath, html);
    console.log(`PREVIEW  ${outPath}: the email as it will look, images embedded (${Math.round(Buffer.byteLength(html) / 1024)} KB, for viewing only)`);
}

/** 'ok', 'gone' (404/410) or 'unknown' (no network) for an image link. */
export async function linkState(url) {
    try {
        const response = await fetch(url, { method: 'HEAD', signal: AbortSignal.timeout(5000) });
        return response.status === 404 || response.status === 410 ? 'gone' : 'ok';
    } catch {
        return 'unknown';
    }
}

/** The frame's images ({ url, file, name }) whose library link is gone, or all of them when the links can't be checked. */
async function frameImagesToUpload() {
    const frameImages = Object.entries(JSON.parse(readFileSync(join(kit, 'frame-images.json'), 'utf8')))
        .map(([url, file]) => ({ url, file: join(kit, file), name: `frame-${basename(file)}` }));
    const states = await Promise.all(frameImages.map(({ url }) => linkState(url)));
    const unchecked = states.includes('unknown');
    return { images: frameImages.filter((_, index) => unchecked || states[index] === 'gone'), unchecked };
}

async function exportImages(bodyPath, folder) {
    const images = localImages(readFileSync(bodyPath, 'utf8')).map((image) => ({ ...image, file: resolve(dirname(bodyPath), image.src) }));
    const errors = images.filter(({ file }) => !existsSync(file)).map(({ src }) => `Image file not found: ${src}`);
    if (!report({ errors, warnings: [] })) return;
    const frame = await frameImagesToUpload();
    if (frame.unchecked) console.log('WARNING  Could not check the Header/Footer links from here: their images are in the export too, to be safe');
    else if (frame.images.length) console.log(`WARNING  ${frame.images.length} Header/Footer images are gone from the library: they are in the export, to upload with the rest`);
    mkdirSync(folder, { recursive: true });
    for (const { file, name } of [...images, ...frame.images]) {
        copyFileSync(file, join(folder, name));
        const kb = Math.round(statSync(file).size / 1024);
        console.log(`IMAGE    ${name} (${kb} KB)${kb > 1024 ? ': WARNING over 1 MB loads slowly; resize it to about 1200px wide' : ''}`);
    }
    writeFileSync(join(folder, 'links.txt'), [...images, ...frame.images].map(({ name }) => `${name} `).join('\n') + '\n');
    console.log(`EXPORT   ${images.length + frame.images.length} images in ${folder}, with links.txt to fill in`);
}

async function final(bodyPath, linksPath, outPath) {
    const body = readFileSync(bodyPath, 'utf8');
    const links = Object.fromEntries(readFileSync(linksPath, 'utf8').split(/\r?\n/)
        .map((line) => line.trim().match(/^(\S+?):?\s+(https:\/\/\S+)$/)).filter(Boolean).map((m) => [m[1], m[2]]));
    const byName = Object.fromEntries(localImages(body).map(({ src, name }) => [src, links[name]]));
    const linked = swapImages(body, (src) => byName[src]);
    // A Header/Footer image the marketer uploaded (frame-<file> in links.txt) replaces the frame's own link
    const frameImages = JSON.parse(readFileSync(join(kit, 'frame-images.json'), 'utf8'));
    const frameLinks = Object.fromEntries(Object.entries(frameImages).map(([url, file]) => [url, links[`frame-${basename(file)}`]]));
    const frame = swapImages(readFileSync(join(kit, 'frame.html'), 'utf8'), (src) => frameLinks[src]);
    const result = buildEmail(frame, linked, { final: true });
    for (const { name } of localImages(body)) if (!links[name]) result.errors.push(`No library link for ${name} in ${basename(linksPath)}`);
    const sources = [...new Set([...result.html.matchAll(/<img\b[^>]*\bsrc="(https:[^"]+)"/gi)].map((m) => m[1].replaceAll('&amp;', '&')))];
    const states = await Promise.all(sources.map(linkState));
    sources.forEach((src, index) => {
        if (states[index] !== 'gone') return;
        result.errors.push(frameImages[src]
            ? `Header/Footer image ${basename(frameImages[src])} is gone from the library: upload frame-${basename(frameImages[src])} from the export and add its link`
            : `Image link does not exist: ${src}`);
    });
    if (states.includes('unknown')) {
        const missing = Object.entries(frameLinks).filter(([, link]) => !link).map(([url]) => `frame-${basename(frameImages[url])}`);
        if (missing.length) result.errors.push(`Could not check the Header/Footer links from here, so they need their uploaded links too: ${missing.join(', ')}`);
        result.warnings.push('Could not reach the image links from here: the test send shows whether they load');
    }
    if (!report(result)) return;
    writeFileSync(outPath, result.html);
    console.log(`FINAL    ${outPath}: ${Math.round(result.size / 1024)} KB of 100 KB, ready to paste`);
    console.log(`LABELS   ${result.labels.length ? result.labels.join(', ') : 'none'}`);
}

/** Prints errors and warnings; true when there are no errors. */
function report({ errors, warnings }) {
    for (const error of errors) console.log(`ERROR    ${error}`);
    for (const warning of [...new Set(warnings)]) console.log(`WARNING  ${warning}`);
    if (errors.length) process.exitCode = 1;
    return !errors.length;
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
    const [command, ...args] = process.argv.slice(2);
    const steps = { preview: [preview, 2], export: [exportImages, 2], final: [final, 3] };
    if (!steps[command] || args.length !== steps[command][1]) {
        console.error('Usage: node scripts/marketing-email.mjs preview <body.html> <preview.html>\n'
            + '       node scripts/marketing-email.mjs export <body.html> <folder>\n'
            + '       node scripts/marketing-email.mjs final <body.html> <links.txt> <email.html>');
        process.exit(2);
    }
    await steps[command][0](...args);
}
