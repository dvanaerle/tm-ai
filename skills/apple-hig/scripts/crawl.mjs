// Crawl Apple's current HIG (the DocC JSON behind developer.apple.com) into markdown, one file per page.
// Usage, from the skill folder: node scripts/crawl.mjs source
// Only pages listed in scripts/keep.txt are written; the rest are traversed to find every page.
// _index.tsv lists every HIG page with "kept" or "skipped". Prints kept pages that changed, pages that failed to fetch,
// pages new at Apple and kept pages gone at Apple; exits 1 on a failed fetch or a kept page gone.
import { writeFile, mkdir, readFile, readdir, rm } from 'node:fs/promises';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

const out = process.argv[2];
const BASE = 'https://developer.apple.com/tutorials/data';
const ROOT = '/design/human-interface-guidelines';
await mkdir(out, { recursive: true });
const here = dirname(fileURLToPath(import.meta.url));
const KEEP = new Set((await readFile(join(here, 'keep.txt'), 'utf8')).split(/\r?\n/).map(l => l.trim()).filter(l => l && !l.startsWith('#')));
// The previous index's slugs, to tell pages new at Apple apart.
const before = new Set(await readFile(join(out, '_index.tsv'), 'utf8').then(
  t => t.split(/\r?\n/).filter(l => l && !l.startsWith('#')).map(l => l.split('\t')[0]),
  () => [],
));
const slugOf = path => path === ROOT ? 'index' : path.slice(ROOT.length + 1).replace(/\//g, '__');
// Sections that never apply to a website: per-OS considerations, Spotlight, and Apple's developer links and videos.
// "macOS, visionOS" stays: on Offering help it holds the tooltip rules, which apply to any desktop site.
// A dropped section runs until the next heading of the same or a higher level; the Change log stays.
const DROP = /^(iOS|iPadOS|iOS, iPadOS|macOS|tvOS|visionOS|watchOS|Systemwide search|Resources)$/;
function dropSections(lines) {
  const kept = [];
  let dropLevel = 0;
  for (const line of lines) {
    const h = /^(#+) (.*)$/.exec(line);
    if (h && dropLevel && h[1].length <= dropLevel) dropLevel = 0;
    if (h && !dropLevel && DROP.test(h[2].trim())) dropLevel = h[1].length;
    if (!dropLevel) kept.push(line);
  }
  return kept;
}

const old = new Map();
// Old files stay until the crawl ends; only a complete crawl removes any.
for (const f of await readdir(out)) if (f.endsWith('.md')) old.set(f.slice(0, -3), await readFile(join(out, f), 'utf8'));
const changed = [];
const failed = [];
const written = new Set();

const seen = new Set();
const queue = [ROOT];
const index = [];

function inline(nodes, refs) {
  return (nodes || []).map(n => {
    switch (n.type) {
      case 'text': return n.text;
      case 'emphasis': return '_' + inline(n.inlineContent, refs) + '_';
      case 'strong': return '**' + inline(n.inlineContent, refs) + '**';
      case 'codeVoice': return '`' + n.code + '`';
      case 'reference': {
        const r = refs[n.identifier];
        if (!r) return '';
        const title = n.overridingTitle || r.title || r.url;
        return `[${title}](${r.url})`;
      }
      case 'link': return `[${n.title || n.destination}](${n.destination})`;
      case 'image': return '';
      case 'newTerm': return inline(n.inlineContent, refs);
      default: return n.inlineContent ? inline(n.inlineContent, refs) : (n.text || '');
    }
  }).join('');
}

function blocks(content, refs, indent = '') {
  const lines = [];
  for (const b of content || []) {
    switch (b.type) {
      case 'heading': lines.push('', '#'.repeat(Math.min(b.level + 1, 6)) + ' ' + b.text, ''); break;
      case 'paragraph': lines.push(indent + inline(b.inlineContent, refs), ''); break;
      case 'unorderedList':
      case 'orderedList':
        b.items.forEach((it, i) => {
          const body = blocks(it.content, refs, indent + '  ').join('\n').trim();
          lines.push(indent + (b.type === 'orderedList' ? `${i + 1}. ` : '- ') + body);
        });
        lines.push('');
        break;
      case 'aside': lines.push(indent + '> **' + (b.name || b.style) + ':** ' + blocks(b.content, refs).join(' ').trim(), ''); break;
      case 'table': {
        const rows = (b.rows || []).map(r => '| ' + r.map(c => blocks(c, refs).join(' ').replace(/\n+/g, ' ').trim()).join(' | ') + ' |');
        if (rows.length) { lines.push(rows[0], '|' + ' --- |'.repeat(b.rows[0].length), ...rows.slice(1), ''); }
        break;
      }
      case 'row': for (const col of b.columns || []) lines.push(...blocks(col.content, refs, indent)); break;
      case 'tabNavigator': for (const t of b.tabs || []) { lines.push(`**${t.title}**`, ''); lines.push(...blocks(t.content, refs, indent)); } break;
      case 'links': for (const id of b.items || []) { const r = refs[id]; if (r) lines.push(`- [${r.title}](${r.url})`); } lines.push(''); break;
      case 'codeListing': lines.push('```', ...(b.code || []), '```', ''); break;
      default: if (b.inlineContent) lines.push(inline(b.inlineContent, refs), ''); else if (b.content) lines.push(...blocks(b.content, refs, indent));
    }
  }
  return lines;
}

// One retry after a pause: a single 429 or 5xx shouldn't fail the page.
async function getJson(url) {
  for (let attempt = 1; ; attempt++) {
    try {
      const res = await fetch(url, { signal: AbortSignal.timeout(30000) });
      if (!res.ok) throw new Error(String(res.status));
      return await res.json();
    } catch (e) {
      if (attempt === 2) throw e;
      await new Promise(r => setTimeout(r, 5000));
    }
  }
}

while (queue.length) {
  const path = queue.shift();
  if (seen.has(path)) continue;
  seen.add(path);
  const doc = await getJson(BASE + path + '.json').catch(e => { console.error('FAIL', e.message, path); failed.push(slugOf(path)); });
  if (!doc) continue;
  const refs = doc.references || {};
  const title = doc.metadata?.title || path;
  const lines = [`# ${title}`, '', `Source: https://developer.apple.com${path}`, ''];
  if (doc.abstract) lines.push(inline(doc.abstract, refs), '');
  for (const s of doc.primaryContentSections || []) lines.push(...blocks(s.content, refs));
  for (const ts of doc.topicSections || []) {
    lines.push('', `## ${ts.title || 'Topics'}`, '');
    for (const id of ts.identifiers) { const r = refs[id]; if (r) lines.push(`- [${r.title}](${r.url})`); }
  }
  const slug = slugOf(path);
  const kept = KEEP.has(slug);
  if (kept) {
    const text = dropSections(lines).join('\n').replace(/\n{3,}/g, '\n\n');
    if (old.has(slug) && old.get(slug).replace(/\r\n/g, '\n') !== text) changed.push(slug);
    await writeFile(join(out, slug + '.md'), text);
    written.add(slug);
  }
  index.push(`${slug}\t${kept ? 'kept' : 'skipped'}\t${title}`);
  // enqueue children under HIG
  const ids = [
    ...(doc.topicSections || []).flatMap(t => t.identifiers),
    ...Object.keys(refs),
  ];
  for (const id of ids) {
    const r = refs[id];
    if (r?.url?.startsWith(ROOT + '/') && r.type === 'topic' && !seen.has(r.url)) queue.push(r.url.split('#')[0]);
  }
}
// When a page fails, the crawler cannot tell whether its child pages still exist.
// It updates only the kept pages it fetched: no file is removed, and _index.tsv (with its crawl date) stays as it was.
if (failed.length) {
  console.log('failed to fetch:', failed.join(', '));
  console.log('crawl incomplete: kept pages that were fetched are updated; nothing removed, _index.tsv unchanged. Run it again later.');
  if (changed.length) console.log('kept pages that changed (update references/principles.md):', changed.join(', '));
  process.exitCode = 1;
} else {
  // Remove the files this crawl didn't rewrite: pages dropped from keep.txt or gone at Apple.
  for (const slug of old.keys()) if (!written.has(slug)) await rm(join(out, slug + '.md'));
  const date = new Date().toISOString().slice(0, 10);
  await writeFile(join(out, '_index.tsv'), [`# Crawled ${date} from https://developer.apple.com/design/human-interface-guidelines/`, ...index.sort()].join('\n') + '\n');
  const fresh = index.map(l => l.split('\t')[0]).filter(s => before.size && !before.has(s));
  const missing = [...KEEP].filter(s => !index.some(l => l.startsWith(s + '\t')));
  console.log('pages at Apple', index.length, '- kept', index.filter(l => l.includes('\tkept\t')).length);
  if (changed.length) console.log('kept pages that changed (update references/principles.md):', changed.join(', '));
  if (fresh.length) console.log('new pages at Apple (add to keep.txt if they explain the principles):', fresh.join(', '));
  if (missing.length) { console.log('in keep.txt but gone at Apple:', missing.join(', ')); process.exitCode = 1; }
}
