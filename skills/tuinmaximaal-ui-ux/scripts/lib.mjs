// Shared helpers for shoot.mjs and the repo's tests. Playwright is never bundled: it is resolved from the
// current directory, then from this skill's own location (a repo that links the skill), then from the global
// packages, so no install is needed where the environment provides it.
import { execFileSync } from 'node:child_process';
import { realpathSync } from 'node:fs';
import { createRequire } from 'node:module';
import { join } from 'node:path';
import { pathToFileURL } from 'node:url';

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

// With { optional: true } a missing Playwright returns null instead of stopping the script.
export async function playwright({ optional = false } = {}) {
  const path = resolvePlaywright();
  if (path) {
    const mod = await import(pathToFileURL(path).href);
    return mod.chromium ? mod : mod.default;
  }
  if (optional) return null;
  console.error('Playwright not found. Install it once: npm i -D playwright && npx playwright install chromium (or run the checks through a browser tool)');
  process.exit(1);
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

// @tailwindcss/browser compiles after load and writes its CSS, headed by its licence banner, into a <style> it
// appends to the head. Resolves once that CSS is there; at once on a page without the browser build.
export function tailwindReady(page, timeout = 15000) {
  return page.waitForFunction(
    () => !document.querySelector('script[src*="@tailwindcss/browser"]') || [...document.querySelectorAll('style')].some((s) => s.textContent.includes('! tailwindcss v')),
    null,
    { timeout },
  );
}

// Long-string stress: puts the longest German product name in the visible variant's first h1 or h2 and returns
// how many pixels the page then overflows sideways.
export const LONG_DE = 'Aluminium-Terrassenüberdachung mit Schiebewänden aus Sicherheitsglas, anthrazit, 5,06 × 3,00 m';
export function longStringOverflow(page) {
  return page.evaluate((name) => {
    const scope = [...document.querySelectorAll('[data-variant]')].find((s) => s.getClientRects().length) || document.body;
    const heading = scope.querySelector('h1') || scope.querySelector('h2');
    if (!heading) return 0;
    heading.textContent = name;
    return document.documentElement.scrollWidth - window.innerWidth;
  }, LONG_DE);
}
