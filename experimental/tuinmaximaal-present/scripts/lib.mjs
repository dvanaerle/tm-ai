// Shared helpers for the bento and deck scripts. Playwright is never bundled: it is resolved from the
// current directory, then from this skill's own location (a repo that links the skill), then from the global
// packages, so no install is needed where the environment provides it.
import { execFileSync } from 'node:child_process';
import { existsSync, readFileSync, realpathSync } from 'node:fs';
import { createRequire } from 'node:module';
import { join } from 'node:path';
import { pathToFileURL } from 'node:url';

/** This skill's assets/: tokens.css, logo.svg and the sources. */
export const assetsDir = join(import.meta.dirname, '../assets');

/** Reads a local file beside the source first, then in this skill's assets/; undefined when neither has it. */
export const assetReader = (dir) => (path) => {
  const file = [join(dir, path), join(assetsDir, path)].find((candidate) => existsSync(candidate));
  return file && readFileSync(file);
};

function resolvePlaywright() {
  const globalRoot = () => execFileSync('npm', ['root', '-g'], { encoding: 'utf8', shell: true }).trim();
  const bases = [() => `${process.cwd()}/`, () => realpathSync(import.meta.filename), () => join(globalRoot(), 'noop.js')];
  for (const base of bases) {
    try {
      return createRequire(base()).resolve('playwright');
    } catch {}
  }
  return null;
}

export async function playwright() {
  const path = resolvePlaywright();
  if (path) {
    const mod = await import(pathToFileURL(path).href);
    return mod.chromium ? mod : mod.default;
  }
  console.error('Playwright not found. Install it once in the working folder: npm i -D playwright && npx playwright install chromium');
  process.exit(1);
}

/**
 * Opens a built file in Chromium at the given viewport, fonts loaded. `ready` waits for the deck script to set
 * data-ready (its charts drawn). Script errors collect in `errors`; close `browser` when done.
 */
export async function openPage(file, { width, height, ready = false }) {
  const { chromium } = await playwright();
  const browser = await chromium.launch();
  const page = await browser.newPage({ viewport: { width, height } });
  const errors = [];
  page.on('pageerror', (error) => errors.push(error.message));
  await page.goto(pathToFileURL(file).href, { waitUntil: 'networkidle' });
  if (ready) await page.waitForFunction(() => document.documentElement.dataset.ready === '1', null, { timeout: 15000 });
  await page.evaluate(() => document.fonts.ready);
  return { browser, page, errors };
}

export function args(argv = process.argv.slice(2)) {
  const flags = {};
  const rest = [];
  for (let i = 0; i < argv.length; i++) {
    if (argv[i].startsWith('--')) flags[argv[i].slice(2)] = argv[i + 1]?.startsWith('--') || argv[i + 1] === undefined ? true : argv[++i];
    else rest.push(argv[i]);
  }
  return { flags, rest };
}
