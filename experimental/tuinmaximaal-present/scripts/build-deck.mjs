#!/usr/bin/env node
// Builds a deck from its source (a copy of assets/deck-source.html) and its data file:
//   node scripts/build-deck.mjs <deck.src.html> [--data data.json] [--out path/name]
// Writes name.html (one self-contained file: tokens, logo, images, data and the pinned chart scripts inlined; only the
// Typekit font stays remote), name.pdf and check/slide-N.png, then runs check-deck.mjs on the result. The data file
// defaults to data.json beside the source; the output to the source's own name without .src, beside it. Local paths
// resolve beside the source first, then in the skill's assets/ (tokens.css, logo.svg). Exit code 1 when the check finds anything.
import { existsSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { basename, dirname, extname, join, resolve } from 'node:path';
import { pathToFileURL } from 'node:url';
import { args, assetReader, openPage } from './lib.mjs';
import { checkDeck, checkRendered, report, themeTokens } from './check-deck.mjs';

const types = { '.svg': 'image/svg+xml', '.png': 'image/png', '.jpg': 'image/jpeg', '.jpeg': 'image/jpeg', '.webp': 'image/webp', '.gif': 'image/gif' };
const isLocal = (path) => !/^(https?:|data:|\/\/)/.test(path);
const isImage = (path) => Boolean(types[extname(path).toLowerCase()]);
const dataUri = (path, content) => `data:${types[extname(path).toLowerCase()]};base64,${Buffer.from(content).toString('base64')}`;
const REMOTE_SCRIPT = /<script src="(https:\/\/[^"]+)"><\/script>/g;

/** The remote scripts a source loads (the pinned chart libraries): fetch them and hand them to assemble(). */
export const remoteScripts = (source) => [...source.matchAll(REMOTE_SCRIPT)].map(([, url]) => url);

/**
 * The source as one file: `read(path)` returns a local file's content (string or Buffer), or undefined; `scripts` maps a
 * remote script's URL to its code. Images in the markup, in CSS url() and as paths in the data file are inlined; a src a
 * script fills in (`${…}`) is left to the script.
 */
export const assemble = (source, { read, data, scripts = {} }) => {
  const load = (path) => {
    const content = read(path);
    if (content === undefined) throw new Error(`build-deck: ${path} not found beside the source or in the skill's assets/`);
    return content;
  };
  const inlineDataImage = (key, value) => {
    if (typeof value !== 'string' || !isLocal(value) || !isImage(value)) return value;
    const content = read(value);
    return content === undefined ? value : dataUri(value, content);
  };
  return source
    .replace(/<link rel="stylesheet" href="([^"]+)">/g, (tag, href) => (isLocal(href) ? `<style>\n${load(href)}\n</style>` : tag))
    .replace(/(<img\b[^>]*?\bsrc=")([^"]+)"/g, (tag, start, src) => {
      if (!isLocal(src) || /\$\{|\{\{/.test(src)) return tag;
      if (!isImage(src)) throw new Error(`build-deck: ${src} is not an image type the deck can inline`);
      return `${start}${dataUri(src, load(src))}"`;
    })
    .replace(/url\((['"]?)([^'")]+)\1\)/g, (tag, quote, path) => (isLocal(path) && isImage(path) ? `url(${dataUri(path, load(path))})` : tag))
    .replace(REMOTE_SCRIPT, (tag, url) => (url in scripts ? `<script data-inlined="${url}">\n${scripts[url].replaceAll('</script', '<\\/script')}\n</script>` : tag))
    .replace('{{DATA}}', () => JSON.stringify(data ?? {}, inlineDataImage).replaceAll('</', '<\\/'));
};

/** Fetches each remote script once; a build that cannot reach one fails, rather than shipping a deck that needs the network. */
const fetchScripts = async (urls) => Object.fromEntries(await Promise.all(urls.map(async (url) => {
  const response = await fetch(url);
  if (!response.ok) throw new Error(`build-deck: ${url} answered ${response.status}`);
  return [url, await response.text()];
})));

if (import.meta.url === pathToFileURL(process.argv[1] ?? '').href) {
  const { flags, rest } = args();
  if (!rest[0]) {
    console.error('Usage: node scripts/build-deck.mjs <deck.src.html> [--data data.json] [--out path/name]');
    process.exit(2);
  }
  const sourceFile = resolve(rest[0]);
  const dir = dirname(sourceFile);
  const dataFile = flags.data ? resolve(flags.data) : join(dir, 'data.json');
  const data = existsSync(dataFile) ? JSON.parse(readFileSync(dataFile, 'utf8')) : {};
  const out = flags.out ? resolve(`${flags.out.replace(/\.html$/, '')}.html`) : join(dir, basename(sourceFile).replace(/(\.src)?\.html$/, '.html'));
  mkdirSync(dirname(out), { recursive: true });
  const source = readFileSync(sourceFile, 'utf8');
  const html = assemble(source, { read: assetReader(dir), data, scripts: await fetchScripts(remoteScripts(source)) });
  writeFileSync(out, html);
  const findings = checkDeck(html, { tokens: themeTokens(), data });

  const { browser, page, errors } = await openPage(out, { width: 1920, height: 1080, ready: true });
  const check = join(dirname(out), 'check');
  mkdirSync(check, { recursive: true });
  const count = await page.locator('.slide').count();
  for (let index = 0; index < count; index++) {
    await page.screenshot({ path: join(check, `slide-${index + 1}.png`) });
    await page.keyboard.press('ArrowRight');
  }
  await page.emulateMedia({ media: 'print' });
  findings.push(...errors.map((message) => ({ slide: 0, rule: 'script', message })), ...await checkRendered(page, { data }));
  await page.pdf({ path: out.replace(/\.html$/, '.pdf'), preferCSSPageSize: true, printBackground: true });
  await browser.close();
  console.log(`build-deck: ${count} slides -> ${out}, .pdf and check/`);
  process.exitCode = report(findings);
}
