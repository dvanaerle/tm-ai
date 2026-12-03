// Shared helpers for shoot.mjs and the bento scripts: Playwright is resolved from the current directory, not
// from this skill folder, so no install is needed where the environment provides it.
import { createRequire } from 'node:module';
import { pathToFileURL } from 'node:url';

// With { optional: true } a missing Playwright returns null instead of stopping the script.
export async function playwright({ optional = false } = {}) {
  try {
    const path = createRequire(`${process.cwd()}/`).resolve('playwright');
    const mod = await import(pathToFileURL(path).href);
    return mod.chromium ? mod : mod.default;
  } catch {
    if (optional) return null;
    console.error('Playwright not found from this directory. Run from a project that has it, or: npm i -D playwright && npx playwright install chromium');
    process.exit(1);
  }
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
