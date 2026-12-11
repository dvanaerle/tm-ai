#!/usr/bin/env node
/**
 * Icons from Iconify, so a prototype draws no SVG paths of its own. The order is the skill's: MingCute, then
 * Remix where MingCute has no match.
 *
 * Search:  node icons.mjs <word> [word …]   prints matching names, MingCute first; names only, never SVG
 * Fill:    new-prototype.mjs calls fillIcons(): every {{mingcute:truck-line size-5}} in the variants file becomes
 *          an inline <svg data-icon="mingcute:truck-line" class="size-5">, cached in icons.json beside it.
 *          Without classes the icon is 1em, sized by the text around it.
 */
import { existsSync, readFileSync, writeFileSync } from 'node:fs';
import { resolve } from 'node:path';

const SETS = ['mingcute', 'ri'];
export const PLACEHOLDER = /\{\{((?:mingcute|ri):[a-z0-9-]+)((?:\s+[^\s{}]+)*)\s*\}\}/g;

async function fetchIcon(name) {
    const [set, icon] = name.split(':');
    const res = await fetch(`https://api.iconify.design/${set}/${icon}.svg`);
    const svg = await res.text();
    if (!res.ok || !svg.startsWith('<svg')) throw new Error(`no icon ${name}: search with node icons.mjs <word>`);
    return svg;
}

/** Replaces every icon placeholder in source; returns { html, used }. Fetches what the cache lacks. */
export async function fillIcons(source, cacheFile) {
    const cache = existsSync(cacheFile) ? JSON.parse(readFileSync(cacheFile, 'utf8')) : {};
    const names = [...new Set([...source.matchAll(PLACEHOLDER)].map(([, name]) => name))];
    const missing = names.filter((name) => !cache[name]);
    try {
        for (const name of missing) cache[name] = await fetchIcon(name);
    } catch (error) {
        if (error.message.startsWith('no icon')) throw error;
        throw new Error(`Iconify unreachable (${error.cause?.code ?? error.message}): use the closest block icon for ${missing.join(', ')} and name the gap in the hand-over`);
    }
    if (missing.length) writeFileSync(cacheFile, JSON.stringify(cache, null, 2));
    const html = source.replace(PLACEHOLDER, (_, name, classes) => {
        const cls = classes.trim();
        let svg = cache[name].replace('<svg', `<svg data-icon="${name}" aria-hidden="true"`);
        if (cls) svg = svg.replace(/ (?:width|height)="[^"]*"/g, '').replace('<svg', `<svg class="${cls}"`);
        return svg;
    });
    return { html, used: names };
}

if (import.meta.filename === resolve(process.argv[1] ?? '')) {
    const words = process.argv.slice(2);
    if (!words.length) {
        console.error('Usage: node icons.mjs <word> [word …]   e.g. truck, cart, check, ruler');
        process.exit(1);
    }
    for (const word of words) {
        let found = [];
        for (const set of SETS) {
            const res = await fetch(`https://api.iconify.design/search?query=${encodeURIComponent(word)}&prefix=${set}&limit=32`);
            found = (await res.json()).icons ?? [];
            if (found.length) break;
        }
        console.log(`${word}: ${found.length ? found.join(' ') : 'none; try a plainer word (truck, not delivery)'}`);
    }
}
