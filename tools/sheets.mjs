#!/usr/bin/env node
/**
 * Builds one viewable gallery of the web design skill's component sheets (components/*.html and
 * pages/*.html) into tmp/components/index.html (one named sheet: tmp/components/<sheet>.html): the prototype skeleton's head (pinned Tailwind
 * browser build, assets/theme.css, the base layer), a logo bar, a nav of the sheets, and per sheet
 * its Use line and each COMPONENT block on white under its marker name. Repo-only; not shipped.
 *
 * Usage: npm run sheets -- [sheet]   (one sheet name, such as image-tile, builds only that one)
 * Then:  node <skill folder>/scripts/shoot.mjs tmp/components/index.html (the folder tools/design-skill.mjs names)
 */
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { execSync } from 'node:child_process';
import { createRequire } from 'node:module';
import { dirname, join, resolve } from 'node:path';
import { compile } from 'tailwindcss';
import { skillDir } from './design-skill.mjs';
import { composer, loadSheets } from './sheet-blocks.mjs';

const workspace = resolve(import.meta.dirname, '..');
const out = join(workspace, 'tmp/components');
const [only] = process.argv.slice(2);
const read = (file) => readFileSync(join(skillDir, file), 'utf8').replace(/\r\n/g, '\n');

const allSheets = loadSheets(skillDir, workspace);
if (allSheets.length === 0 || (only && !allSheets.some((sheet) => sheet.name === only))) {
    console.error(only ? `No sheet named ${only} in components/ or pages/` : 'No sheets in components/ or pages/');
    process.exit(1);
}

// The gallery shows a page sheet composed; the sheet file stays small.
const { compose } = composer(allSheets);
const sheets = allSheets.filter((sheet) => !only || sheet.name === only);
for (const sheet of sheets) if (sheet.file.includes('pages/')) for (const block of sheet.blocks) block.markup = compose(block.markup);

const escape = (text) => text.replace(/&/g, '&amp;').replace(/</g, '&lt;');
const skeleton = read('assets/prototype-skeleton.html');
const head = skeleton.slice(skeleton.indexOf('<html'), skeleton.indexOf('</head>'))
    .replace('PROTOTYPE', 'Component sheets')
    .replace('THEME_CSS', () => read('assets/theme.css').trim())
    .replace(/\n?HEAD_EXTRA/, '');
const logo = read('assets/logo.svg').trim().replace(/<svg\b/, '<svg class="h-11 w-auto" aria-hidden="true"');
// A logo bar of its own: the skeleton's HEADER is the Figma header, which new-prototype.mjs fills in
const header = `<header class="bg-header">
    <div class="container flex items-center justify-center lg:justify-start h-15">
        <a href="#" aria-label="Tuinmaximaal, naar de startpagina">${logo}</a>
    </div>
</header>`;

// The open desktop menu needs room below its strip and a containing block for its fixed scrim.
const sectionOf = ({ file, name, use, blocks }) => `
<section id="sheet-${name}" aria-labelledby="sheet-${name}-title" class="space-y-6">
    <header>
        <h2 id="sheet-${name}-title" class="heading-2">${name}</h2>
        <p class="text-3.5 text-tmx-neutral-darkGrey">${escape(file)}${use ? ` · ${escape(use)}` : ''}</p>
    </header>
${blocks.map((block) => `    <div class="space-y-2">
        <p class="text-3 font-semibold text-tmx-neutral-darkGrey">${block.name}</p>
        <div class="bg-white p-6${block.name === 'shell-menu' ? ' lg:min-h-120 lg:contain-paint' : ''}">
<!-- COMPONENT: ${block.name} -->
${block.markup}
        </div>
    </div>`).join('\n')}
</section>`;

const pageOf = (list, title) => `<!doctype html>
${head}</head>
<body class="bg-tmx-neutral-lightestGrey">
${header}

<main class="container py-8 space-y-12">
<h1 class="heading-1">${title}</h1>
<nav aria-label="Sheets">
    <ul class="flex flex-wrap gap-x-6 gap-y-2">
${list.map(({ name }) => `        <li><a href="#sheet-${name}" class="underline">${name}</a></li>`).join('\n')}
    </ul>
</nav>
${list.map(sectionOf).join('\n')}
</main>
</body>
</html>
`;

// Compile the Tailwind block here, so the gallery is plain HTML and CSS: it then renders in viewers that run
// no scripts (a phone's file preview) and needs no CDN.
const require = createRequire(import.meta.url);
const load = (id, base) => require.resolve(id === 'tailwindcss' ? 'tailwindcss/index.css' : id, { paths: [base] });
const styleBlock = /<script src="[^"]*@tailwindcss\/browser[^"]*"><\/script>\s*<style type="text\/tailwindcss">([\s\S]*?)<\/style>/;
const compiler = await compile(`@import "tailwindcss";\n${head.match(styleBlock)[1]}`, {
    base: workspace,
    loadStylesheet: async (id, base) => { const path = load(id, base); return { path, base: dirname(path), content: readFileSync(path, 'utf8') }; },
    loadModule: async (id, base) => { const path = load(id, base); return { path, base: dirname(path), module: require(path) }; },
});
// Every class-like token in the page is a candidate; the compiler ignores the ones that aren't utilities.
// Minified CSS and no HTML comments (the sheets keep them), so the files stay small enough for a phone preview.
const finish = (html) => {
    const css = compiler.build([...new Set(html.match(/[^\s"'<>`=]+/g))])
        .replace(/\/\*[\s\S]*?\*\//g, '').replace(/\s+/g, ' ').replace(/\s*([{};,>])\s*/g, '$1').replace(/;}/g, '}');
    return html.replace(styleBlock, () => `<style>${css}</style>`).replace(/<!--[\s\S]*?-->/g, '').replace(/\n\s*\n/g, '\n');
};

// One sheet goes to its own file, so builds of different sheets can run side by side. The full gallery also
// comes in parts of about 100 kB of markup each (phone-1.html, …): a phone preview refuses the one big file.
const pages = only ? [[`${only}.html`, finish(pageOf(sheets, 'Component sheets'))]] : [['index.html', finish(pageOf(sheets, 'Component sheets'))]];
if (!only) {
    const parts = [[]];
    for (const sheet of sheets) {
        const size = parts.at(-1).reduce((sum, s) => sum + sectionOf(s).length, 0);
        if (size > 100_000) parts.push([]);
        parts.at(-1).push(sheet);
    }
    parts.forEach((list, i) => pages.push([`phone-${i + 1}.html`, finish(pageOf(list, `Component sheets ${i + 1}/${parts.length}: ${list[0].name} – ${list.at(-1).name}`))]));
}

mkdirSync(out, { recursive: true });
// The thread's file viewer opens paths in the main checkout, so mirror the files there too (tmp/ is git-ignored)
const main = execSync('git worktree list --porcelain', { cwd: workspace, encoding: 'utf8' }).match(/^worktree (.+)$/m)?.[1];
const mirror = main && resolve(main) !== workspace ? join(main, 'tmp/components') : null;
if (mirror) mkdirSync(mirror, { recursive: true });
for (const [name, page] of pages) {
    writeFileSync(join(out, name), page);
    if (mirror) writeFileSync(join(mirror, name), page);
    console.log(`Wrote tmp/components/${name} (${Math.round(page.length / 1000)} kB)`);
}
console.log(`Sheets ${sheets.length}, components ${sheets.reduce((sum, sheet) => sum + sheet.blocks.length, 0)}`);
