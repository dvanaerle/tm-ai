#!/usr/bin/env node
/**
 * Builds a self-contained prototype from a variants file: the skeleton with the theme stylesheet,
 * the logo, the switcher and the variants inlined. Edit the variants file and run this again; never
 * edit the output.
 *
 * Usage: node new-prototype.mjs <name>.variants.html [out.html] [--shell "<breadcrumb label>"]   (default out: <name>.html)
 *        --shell: the live header, menu and footer instead of the Figma header, only for a question about the live menu or footer
 *
 * The variants file holds, in any order:
 *   <script type="application/json" id="prototype-variants">[{ "key": "A", "name": "…", "tradeoff": "…" }]</script>
 *   <section data-variant="A">…</section>                       one per registry entry; name and tradeoff are optional
 *   <!-- PLAN: … -->                                            optional: the plan the user confirmed
 *   {{mingcute:truck-line size-5}}                              an icon, inlined from Iconify (cached in icons.json beside the file)
 * With one entry the switcher stays hidden.
 * Optional: <style type="text/tailwindcss"> blocks and <script src> tags (moved into <head>), and
 * inline scripts such as a React root in <script type="text/babel"> (kept after the sections).
 */
import { readFileSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { parseArgs } from 'node:util';

import { fillIcons } from './icons.mjs';

const { values, positionals } = parseArgs({ allowPositionals: true, options: { shell: { type: 'string' } } });
const [input, output = input?.replace(/\.variants\.html$/, '.html')] = positionals;
if (!input || output === input) {
    console.error('Usage: node new-prototype.mjs <name>.variants.html [out.html] [--shell "<breadcrumb label>"]');
    process.exit(1);
}

const assets = join(import.meta.dirname, '../assets');
const asset = (file) => readFileSync(join(assets, file), 'utf8').replace(/\r\n/g, '\n');
const icons = await fillIcons(readFileSync(input, 'utf8').replace(/\r\n/g, '\n'), join(dirname(input), 'icons.json'));
let source = icons.html;

const take = (pattern) => {
    const found = source.match(pattern) ?? [];
    source = source.replace(pattern, '');
    return found;
};

const [plan] = take(/<!--\s*PLAN:[\s\S]*?-->\n?/);
const [registry] = take(/<script type="application\/json" id="prototype-variants">[\s\S]*?<\/script>\n?/);
if (!registry) throw new Error(`${input}: no prototype-variants registry`);
JSON.parse(registry.replace(/^<script[^>]*>|<\/script>\s*$/g, ''));
const headExtra = take(/<style[\s\S]*?<\/style>\n?|<script\b[^>]*\bsrc=[^>]*><\/script>\n?/g);

const logo = asset('logo.svg').trim().replace(/<svg\b/, '<svg class="h-11 w-auto" aria-hidden="true"');
const fill = (text, marker, value) => text.replace(marker, () => value);

// Without an asset's leading comment, which describes the asset rather than the page
const body = (file) => asset(file).replace(/^<!--[\s\S]*?-->\s*/, '');
// The Figma header's and footer's images (and the theme's logo.svg), inlined as data URIs so the prototype stays one file
const figma = (file) => body(file).trim().replace(/src="((?:(?:header|footer)\/)?[\w-]+\.(svg|webp))"/g, (_, path, type) =>
    `src="${type === 'svg'
        ? `data:image/svg+xml,${encodeURIComponent(asset(path).trim())}`
        : `data:image/webp;base64,${readFileSync(join(assets, path)).toString('base64')}`}"`);

let html = asset('prototype-skeleton.html');
if (values.shell !== undefined) {
    // Only for a question about the live menu or footer: the live site's full shell replaces the Figma header and footer
    const shell = body('page-shell.html');
    const top = fill(shell.slice(shell.indexOf('<header'), shell.indexOf('<main')).trim(), 'BREADCRUMB', values.shell);
    const footer = shell.slice(shell.indexOf('<footer'), shell.indexOf('</footer>') + '</footer>'.length);
    html = fill(fill(html, 'HEADER', top), 'FOOTER', footer);
} else {
    html = fill(fill(html, 'HEADER', figma('header.html')), 'FOOTER', figma('footer.html'));
}
html = fill(html, '<!-- PLAN: PLAN_LINE -->', plan?.trim() ?? '');
html = fill(html, 'THEME_CSS', asset('theme.css').trim());
html = fill(html, 'HEAD_EXTRA', headExtra.map((part) => part.trim()).join('\n'));
html = fill(html, 'REGISTRY', registry.replace(/^<script[^>]*>\n?|\n?<\/script>\s*$/g, '').trim());
html = fill(html, 'LOGO_SVG', logo);
html = fill(html, 'VARIANTS', source.trim());

writeFileSync(output, html);
console.log(`Wrote ${output}`);
const remix = icons.used.filter((name) => name.startsWith('ri:'));
if (remix.length) console.log(`Remix icons, to name in the hand-over: ${remix.join(', ')}`);

// Every slot a block brought takes a stand-in: copy, a live-shop photo, or the block laid out without the image
const slots = [...source.matchAll(/\[PLACEHOLDER:[^\]]*\]|class="[^"]*\b(?:image-placeholder|pdp-slot)\b/g)].map(([slot]) => slot);
if (slots.length) console.warn(`${slots.length} slots still unfilled:\n${[...new Set(slots)].map((slot) => `  ${slot}`).join('\n')}`);
