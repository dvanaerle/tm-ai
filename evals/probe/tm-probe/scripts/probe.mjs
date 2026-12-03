#!/usr/bin/env node
/**
 * Reports what this environment can run, for the tuinmaximaal-design plug-and-play decisions
 * (evals/probe/README.md). Node built-ins only.
 *
 * Usage: node probe.mjs <outdir>             report, and write <outdir>/probe.html and a marker
 *        node probe.mjs --persist <outdir>   report whether last turn's marker is still there
 */
import { execFileSync } from 'node:child_process';
import { existsSync, mkdirSync, readFileSync, readdirSync, writeFileSync } from 'node:fs';
import { createRequire } from 'node:module';
import { homedir } from 'node:os';
import { join } from 'node:path';

const args = process.argv.slice(2);
const persist = args[0] === '--persist';
const outdir = persist ? args[1] : args[0];
if (!outdir) {
    console.error('Usage: node probe.mjs <outdir> | node probe.mjs --persist <outdir>');
    process.exit(1);
}
const marker = join(outdir, 'probe-marker.txt');

if (persist) {
    if (existsSync(marker)) console.log(`PERSIST: yes, marker from ${readFileSync(marker, 'utf8').trim()}, now ${new Date().toISOString()}`);
    else console.log(`PERSIST: no, ${marker} is gone. ${outdir} holds: ${existsSync(outdir) ? readdirSync(outdir).join(', ') || '(empty)' : '(folder gone)'}`);
    process.exit(0);
}

const sh = (command) => {
    try {
        return execFileSync('sh', ['-c', command], { encoding: 'utf8', timeout: 20000, stdio: ['ignore', 'pipe', 'pipe'] }).trim() || '(no output)';
    } catch (error) {
        return `FAIL (${(error.stderr || error.message).toString().trim().split('\n')[0]})`;
    }
};

const report = [];
const line = (key, value) => report.push(`${key.padEnd(22)} ${value}`);

line('node', `${process.version} on ${process.platform}/${process.arch}`);
line('skill folder', import.meta.dirname);
line('cwd', process.cwd());
line('python3', sh('python3 --version'));
line('npm', sh('npm --version'));
line('curl', sh('curl --version | head -n 1'));

let playwright = 'not resolvable from cwd';
try {
    createRequire(`${process.cwd()}/`).resolve('playwright');
    playwright = 'resolvable from cwd';
} catch {}
line('playwright (require)', playwright);
line('global npm packages', sh('ls "$(npm root -g)" | tr "\n" " "'));
line('playwright (npx)', sh('npx --no-install playwright --version'));
line('browser binaries', sh('command -v chromium chromium-browser google-chrome google-chrome-stable firefox || echo none'));
const browsers = process.env.PLAYWRIGHT_BROWSERS_PATH || join(homedir(), '.cache/ms-playwright');
line('playwright browsers', `${browsers}: ${existsSync(browsers) ? readdirSync(browsers).join(', ') : 'none'}`);

// Names only: proxy values can carry credentials.
const proxies = Object.keys(process.env).filter((key) => /proxy/i.test(key));
line('proxy env vars', proxies.join(', ') || 'none');

const urls = {
    'npm registry iconify': 'https://registry.npmjs.org/@iconify-json/ri',
    'iconify api': 'https://api.iconify.design/ri.json?icons=check-line',
    'tuinmaximaal.nl': 'https://www.tuinmaximaal.nl/',
    'jsdelivr npm': 'https://cdn.jsdelivr.net/npm/@tailwindcss/browser@4.3.5',
    'unpkg': 'https://unpkg.com/react@18.3.1/umd/react.production.min.js',
    'github': 'https://github.com/',
};
for (const [name, url] of Object.entries(urls)) {
    let viaFetch;
    try {
        const response = await fetch(url, { method: 'GET', signal: AbortSignal.timeout(10000) });
        viaFetch = `HTTP ${response.status}`;
    } catch (error) {
        viaFetch = `FAIL (${error.cause?.code ?? error.name})`;
    }
    const viaCurl = sh(`curl -s -o /dev/null -w 'HTTP %{http_code}' --max-time 10 '${url}'`);
    line(`net ${name}`, `node fetch: ${viaFetch} | curl: ${viaCurl}`);
}

// A deterministic 60 KB filler, about the size of the inlined theme. The page hashes it on load: a
// mismatch means the file was retyped rather than published as written.
let seed = 20261203;
const random = () => ((seed = (seed * 1103515245 + 12345) % 2147483648) / 2147483648);
const filler = Array.from({ length: 60000 / 64 }, () => Array.from({ length: 64 }, () => '0123456789abcdef'[Math.floor(random() * 16)]).join('')).join('\n');
const fnv = (text) => {
    let hash = 0x811c9dc5;
    for (let i = 0; i < text.length; i++) hash = Math.imul(hash ^ text.charCodeAt(i), 0x01000193) >>> 0;
    return hash.toString(16);
};

const template = readFileSync(join(import.meta.dirname, '../assets/probe.html'), 'utf8');
const html = template.replace('{{FILLER}}', filler).replace('{{HASH}}', fnv(filler));
mkdirSync(outdir, { recursive: true });
writeFileSync(join(outdir, 'probe.html'), html);
writeFileSync(marker, `${new Date().toISOString()}\n`);
line('wrote', `${join(outdir, 'probe.html')} (${Math.round(html.length / 1024)} KB) and ${marker}`);

console.log(report.join('\n'));
