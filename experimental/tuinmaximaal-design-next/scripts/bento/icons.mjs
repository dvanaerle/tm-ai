// Fetches Iconify icons into <dir>/icons.json, keyed as written in the source: {{ri:check-line}}.
// Usage: node icons.mjs <dir> ri:check-line circle-flags:nl ...   (browse sets at https://icon-sets.iconify.design)
import { existsSync, readFileSync, writeFileSync } from 'node:fs';
import { join, resolve } from 'node:path';

const [dirArg, ...names] = process.argv.slice(2);
const file = join(resolve(dirArg), 'icons.json');
const icons = existsSync(file) ? JSON.parse(readFileSync(file, 'utf8')) : {};
for (const n of names) {
  const [prefix, icon] = n.split(':');
  const res = await fetch(`https://api.iconify.design/${prefix}/${icon}.svg`);
  const svg = await res.text();
  if (!res.ok || !svg.startsWith('<svg')) throw new Error(`not found: ${n}`);
  // No fixed size: the CSS sizes the icon. Decorative by default.
  icons[n] = svg.replace(/ (width|height)="[^"]*"/g, '').replace('<svg', '<svg aria-hidden="true"');
}
writeFileSync(file, JSON.stringify(icons, null, 2));
console.log(`${Object.keys(icons).length} icons in ${file}`);
