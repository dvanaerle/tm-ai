// Shared helpers: Playwright is resolved from the current directory, not from this skill folder.
import { createRequire } from 'node:module';
import { pathToFileURL } from 'node:url';

export async function playwright() {
  try {
    const path = createRequire(`${process.cwd()}/`).resolve('playwright');
    const mod = await import(pathToFileURL(path).href);
    return mod.chromium ? mod : mod.default;
  } catch {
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
