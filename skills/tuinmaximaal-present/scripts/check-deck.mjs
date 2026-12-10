#!/usr/bin/env node
// Checks a deck against the rules that a script can see (SKILL.md, references/deck.md, the source's comments).
// build-deck.mjs runs it on every build; run it alone on a deck built elsewhere:
//   node scripts/check-deck.mjs <deck.html> [--data data.json]
// Static: off-theme hex, arrow glyphs as connectors, version suffixes in slide text, more than one highlight, a data
// slide without a source label, a plot without its data. Rendered (with Playwright): overflow past the slide, a
// highlight's plate touching its neighbours, the source label off the page number's baseline. Findings are by slide
// (0 = outside any slide); the exit code is 1 when there are any.
import { readFileSync } from 'node:fs';
import { join, resolve } from 'node:path';
import { pathToFileURL } from 'node:url';
import { args, assetsDir, openPage } from './lib.mjs';

const hexOf = (value) => value.toUpperCase().replace(/^#(\w)(\w)(\w)$/, '#$1$1$2$2$3$3');
const HEX = /(?<![&\w/])#(?:[0-9a-fA-F]{6}|[0-9a-fA-F]{3})(?![\w-])/g;
/** The plate must clear the words beside it by about 0.15em; below this it reads as touching. */
const MIN_CLEARANCE_EM = 0.1;

/** This skill's assets/tokens.css, the theme every colour must come from. */
export const themeTokens = () => readFileSync(join(assetsDir, 'tokens.css'), 'utf8');

/** The text a viewer reads on the slide: no markup, scripts, styles or speaker notes. */
const visibleText = (html) => html
  .replace(/<!--[\s\S]*?-->/g, '')
  .replace(/<(script|style)\b[\s\S]*?<\/\1>/gi, '')
  .replace(/<aside class="notes"[\s\S]*?<\/aside>/gi, '')
  .replace(/<[^>]+>/g, ' ');

const lookup = (data, path) => path.split('.').reduce((value, key) => (value == null ? undefined : value[key]), data);

/** Rules for one slide's HTML, source or rendered: each returns its messages. */
const slideRules = {
  'glyph-connector': ({ text }) => (/[→›]/.test(text) ? ['draw connectors as lines anchored to the shapes, not → or › in text'] : []),
  'version-in-text': ({ text }) => [...text.matchAll(/\S*-v\d+\b\S*/g)].map(([word]) => `a version suffix shows on the slide: ${word}`),
  'one-highlight': ({ html }) => ((html.match(/class="[^"]*\bhl\b/g) ?? []).length > 1 ? ['one highlight per slide, on the word that carries the claim'] : []),
  'source-label': ({ html }) => (/<(table|svg)\b|data-plot=/.test(html) && !/class="source"/.test(html) ? ['a slide with data names its source in <p class="source">'] : []),
  'plot-data': ({ html, data }) => [...html.matchAll(/data-plot="([^"]+)"/g)].filter(([, path]) => lookup(data, path) === undefined)
    .map(([, path]) => `data-plot="${path}" is not in the data file`),
};
const slideFindings = (html, { data }) => {
  const input = { html, data, text: visibleText(html) };
  return Object.entries(slideRules).flatMap(([rule, check]) => check(input).map((message) => [rule, message]));
};

/** The theme rule alone, for any page built from tokens.css (the bento too): a hex that is not a theme colour. */
export const checkTheme = (html, { tokens }) => {
  const theme = new Set([...tokens.matchAll(HEX)].map(([hex]) => hexOf(hex)));
  const own = html.replace(/<script data-inlined[\s\S]*?<\/script>/g, '').replace(/data:[^"')]+/g, '');
  const offTheme = [...new Set([...own.matchAll(HEX)].map(([hex]) => hex).filter((hex) => !theme.has(hexOf(hex))))];
  return offTheme.length ? [{ slide: 0, rule: 'off-theme-hex', message: `not a theme colour: ${offTheme.join(', ')}; use a variable from tokens.css` }] : [];
};

/** Every finding in a deck's HTML: `tokens` is assets/tokens.css, `data` the deck's data file. */
export const checkDeck = (html, { tokens, data = {} }) => {
  const findings = checkTheme(html, { tokens });
  // A slide runs to the next one, so a section nested inside it stays part of it
  const starts = [...html.matchAll(/<section class="slide\b/g)].map((match) => match.index);
  const slides = starts.map((start, index) => html.slice(start, starts[index + 1]));
  slides.forEach((slide, index) => slideFindings(slide, { data })
    .forEach(([rule, message]) => findings.push({ slide: index + 1, rule, message })));
  return findings;
};

/**
 * How far the highlight's drawn plate stays from the glyphs beside it on its line, in px (Infinity with none there).
 * `word` is the highlighted word's box, `inset` the plate's offsets from it (negative reaches outward), `angle` its tilt
 * in degrees, `before` / `after` the boxes of the nearest glyph on each side, or null.
 */
export const chipClearance = ({ word, inset, angle, before, after }) => {
  const tilt = ((word.bottom - inset.bottom) - (word.top + inset.top)) / 2 * Math.abs(Math.sin(angle * Math.PI / 180));
  const plate = { left: word.left + inset.left - tilt, right: word.right - inset.right + tilt };
  // Line boxes can overlap, so a glyph is on the word's line when its middle is
  const onLine = (box) => box && (box.top + box.bottom) / 2 > word.top && (box.top + box.bottom) / 2 < word.bottom;
  return Math.min(onLine(before) ? plate.left - before.right : Infinity, onLine(after) ? after.left - plate.right : Infinity);
};

/** In the page: each highlight's box, its plate's offsets and tilt, and the nearest glyph on each side within its block. */
const highlightGeometry = (slide) => [...slide.querySelectorAll('.hl')].map((hl) => {
  const box = (rect) => ({ left: rect.left, right: rect.right, top: rect.top, bottom: rect.bottom });
  const plate = getComputedStyle(hl, '::before');
  const [a, b] = (plate.transform.match(/matrix\(([^)]+)\)/)?.[1] ?? '1, 0').split(',').map(Number);
  const glyph = (node, index) => { const range = document.createRange(); range.setStart(node, index); range.setEnd(node, index + 1); return box(range.getBoundingClientRect()); };
  const walker = document.createTreeWalker(hl.parentElement, NodeFilter.SHOW_TEXT);
  let before = null, after = null;
  for (let node = walker.nextNode(); node; node = walker.nextNode()) {
    if (hl.contains(node)) continue;
    const text = node.textContent;
    if (hl.compareDocumentPosition(node) & Node.DOCUMENT_POSITION_PRECEDING) {
      const index = text.search(/\S\s*$/);
      if (index >= 0) before = glyph(node, index);
    } else if (!after) {
      const index = text.search(/\S/);
      if (index >= 0) after = glyph(node, index);
    }
  }
  return {
    text: hl.textContent, fontSize: parseFloat(getComputedStyle(hl).fontSize), word: box(hl.getBoundingClientRect()),
    inset: { left: parseFloat(plate.left), right: parseFloat(plate.right), top: parseFloat(plate.top), bottom: parseFloat(plate.bottom) },
    angle: Math.atan2(b, a) * 180 / Math.PI, before, after,
  };
});

/** Rendered rules, on a page showing the deck (every slide laid out, as in print). */
export const checkRendered = async (page, { data = {} } = {}) => {
  const slides = await page.evaluate((geometry) => {
    const highlights = new Function(`return (${geometry})`)();
    return [...document.querySelectorAll('.slide')].map((slide) => {
      const box = slide.getBoundingClientRect();
      const overflow = [...slide.querySelectorAll('*')]
        .filter((el) => !el.closest('[data-bleed]') && !el.closest('.notes'))
        // An element inside a clipping box is judged by that box, which is checked itself
        .filter((el) => { for (let up = el.parentElement; up && up !== slide; up = up.parentElement) if (getComputedStyle(up).overflow !== 'visible') return false; return true; })
        .filter((el) => { const r = el.getBoundingClientRect(); return r.width && (r.bottom > box.bottom + 1 || r.right > box.right + 1 || r.left < box.left - 1); })
        .map((el) => el.id || el.getAttribute('class') || el.tagName.toLowerCase()).slice(0, 3);
      const source = slide.querySelector('.source')?.getBoundingClientRect(), pageNo = slide.querySelector('.page-no')?.getBoundingClientRect();
      return { html: slide.outerHTML, overflow, highlights: highlights(slide), baseline: source && pageNo ? Math.abs(source.bottom - pageNo.bottom) : 0 };
    });
  }, highlightGeometry.toString());
  const findings = [];
  slides.forEach(({ html, overflow, highlights, baseline }, index) => {
    const add = (rule, message) => findings.push({ slide: index + 1, rule, message });
    slideFindings(html, { data }).forEach(([rule, message]) => add(rule, message));
    if (overflow.length) add('overflow', `past the slide edge: ${overflow.join(', ')} (mark a deliberate bleed with data-bleed)`);
    for (const highlight of highlights) {
      const clearance = chipClearance(highlight) / highlight.fontSize;
      if (clearance < MIN_CLEARANCE_EM) add('highlight-gap', `the plate on "${highlight.text}" clears its neighbours by ${clearance.toFixed(2)}em; it needs about 0.15em`);
    }
    if (baseline > 2) add('footer-baseline', `the source label sits ${baseline.toFixed(0)}px off the page number's baseline`);
  });
  return findings;
};

export const report = (findings) => {
  for (const { slide, rule, message } of findings) console.log(`error   slide ${slide} ${rule}: ${message}`);
  console.log(`check-deck: ${findings.length} finding${findings.length === 1 ? '' : 's'}`);
  return findings.length ? 1 : 0;
};

if (import.meta.url === pathToFileURL(process.argv[1] ?? '').href) {
  const { flags, rest } = args();
  if (!rest[0]) {
    console.error('Usage: node scripts/check-deck.mjs <deck.html> [--data data.json]');
    process.exit(2);
  }
  const file = resolve(rest[0]);
  const data = flags.data ? JSON.parse(readFileSync(resolve(flags.data), 'utf8')) : {};
  const findings = checkDeck(readFileSync(file, 'utf8'), { tokens: themeTokens(), data });
  const { browser, page, errors } = await openPage(file, { width: 1920, height: 1080, ready: true });
  await page.emulateMedia({ media: 'print' });
  findings.push(...errors.map((message) => ({ slide: 0, rule: 'script', message })), ...await checkRendered(page, { data }));
  await browser.close();
  process.exitCode = report(findings);
}
