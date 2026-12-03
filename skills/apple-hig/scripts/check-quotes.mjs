// Check that every "quoted" phrase in SKILL.md and references/*.md appears word for word in source/.
// Usage, from the skill folder: node scripts/check-quotes.mjs   (exit 1 when a quote is missing)
import { readFile, readdir } from 'node:fs/promises';

const norm = t => t.replace(/[’‘]/g, "'").replace(/[“”]/g, '"').replace(/\*\*|_|`/g, '').replace(/\[([^\]]*)\]\([^)]*\)/g, '$1').replace(/\s+/g, ' ');
const src = norm((await Promise.all((await readdir('source')).filter(f => f.endsWith('.md')).map(f => readFile('source/' + f, 'utf8')))).join('\n'));
const docs = ['SKILL.md', ...(await readdir('references')).map(f => 'references/' + f)];
let missing = 0;
for (const doc of docs) {
  const text = (await readFile(doc, 'utf8')).replace(/^---[\s\S]*?---/, '');
  for (const [, q] of text.matchAll(/"([^"\n]+?)"/g)) {
    for (const part of q.split('…')) {
      const p = norm(part).trim().replace(/[.,:;]$/, '');
      if (p.length >= 10 && !src.includes(p)) { missing++; console.log(`${doc}: ${p}`); }
    }
  }
}
console.log(missing ? `${missing} quote(s) not found in source/` : 'all quotes found in source/');
process.exit(missing ? 1 : 0);
