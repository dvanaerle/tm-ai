// Runs axe-core (WCAG 2.x A/AA + best practice) on a built bento.
// Usage: node axe.mjs <file.html>
import { resolve } from 'node:path';
import { pathToFileURL } from 'node:url';
import { playwright } from './lib.mjs';

const { chromium } = await playwright();
const b = await chromium.launch();
const p = await b.newPage({ viewport: { width: 1600, height: 900 } });
await p.goto(pathToFileURL(resolve(process.argv[2])).href, { waitUntil: 'networkidle' });
await p.addScriptTag({ url: 'https://cdnjs.cloudflare.com/ajax/libs/axe-core/4.10.2/axe.min.js' });
const r = await p.evaluate(() => axe.run(document, { runOnly: ['wcag2a', 'wcag2aa', 'wcag21aa', 'best-practice'] }));
for (const v of r.violations) {
  console.log(`${v.id} (${v.impact}), ${v.nodes.length}×`);
  for (const n of v.nodes.slice(0, 4)) console.log(`  ${n.target.join(' ')}: ${(n.failureSummary || '').split('\n')[1]?.trim()}`);
}
console.log(`violations: ${r.violations.length}; needs a human look: ${r.incomplete.map(i => `${i.id} ${i.nodes.length}×`).join(', ') || 'none'}`);
await b.close();
