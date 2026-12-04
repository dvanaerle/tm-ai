#!/usr/bin/env node
/**
 * Unblinds and tallies: per-condition medians (PREREGISTRATION.md → Prune rule) and how many A runs opened each
 * skill file. Reads <root>/sealed/{mapping,auto,transcripts-*}.json and <root>/blind/<id>/judge.json.
 *
 * Usage: node evals/ablation/score.mjs [root]
 */
import { existsSync, readdirSync, readFileSync } from 'node:fs';
import { join, resolve } from 'node:path';

const root = resolve(process.argv[2] ?? join(import.meta.dirname, '../../../../.ablation'));
const read = (file) => JSON.parse(readFileSync(join(root, file), 'utf8'));
const mapping = read('sealed/mapping.json');
const auto = read('sealed/auto.json');
const transcripts = Object.assign({}, ...readdirSync(join(root, 'sealed')).filter((f) => /^transcripts-\d+\.json$/.test(f)).map((f) => read(`sealed/${f}`)));
const median = (values) => {
    const s = [...values].sort((a, b) => a - b);
    return s.length % 2 ? s[(s.length - 1) / 2] : (s[s.length / 2 - 1] + s[s.length / 2]) / 2;
};

const rows = mapping.runs.map((run) => {
    const a = auto[run.id];
    const judgeFile = join(root, 'blind', a.blindId, 'judge.json');
    const j = existsSync(judgeFile) ? JSON.parse(readFileSync(judgeFile, 'utf8')) : {};
    const judge = ['J1', 'J2', 'J3', 'J4'].reduce((sum, k) => sum + (j[k] ?? 0), 0);
    return { ...run, ...a, judge, total: a.auto + judge, j, files: (transcripts[run.id]?.filesRead ?? []).map((p) => p.replace(/\\/g, '/')) };
});

console.log('| Run | Cond | Task | P1 | P2 | P3 | P4 | J1 | J2 | J3 | J4 | Total |\n|---|---|---|---|---|---|---|---|---|---|---|---|');
for (const r of rows) console.log(`| ${r.id} | ${r.condition} | ${r.task} | ${r.P1} | ${r.P2} | ${r.P3} | ${r.P4} | ${r.j.J1} | ${r.j.J2} | ${r.j.J3} | ${r.j.J4} | ${r.total} |`);
const med = {};
console.log('\n| Condition | Median | T1 | T2 | Auto | Judge |\n|---|---|---|---|---|---|');
for (const c of ['A', 'B', 'C']) {
    const of = rows.filter((r) => r.condition === c);
    med[c] = median(of.map((r) => r.total));
    console.log(`| ${c} | ${med[c]} | ${median(of.filter((r) => r.task === 'T1').map((r) => r.total))} | ${median(of.filter((r) => r.task === 'T2').map((r) => r.total))} | ${median(of.map((r) => r.auto))} | ${median(of.map((r) => r.judge))} |`);
}
console.log(`\nA − B = ${med.A - med.B} (keep S if ≥ 2) · B − C = ${med.B - med.C} (keep D if ≥ 2) · A − C = ${med.A - med.C}`);

const skillFiles = ['SKILL.md', 'DESIGN.md', 'references/web/build.md', 'references/web/pdp.md', 'references/web/audit.md', 'references/iterate.md', 'references/email.md', 'references/print.md', 'references/deck.md', 'references/bento/bento.md', 'references/bento/style.md', 'references/bento/images.md'];
console.log('\n| File | A runs that opened it |\n|---|---|');
for (const f of skillFiles) console.log(`| ${f} | ${rows.filter((r) => r.condition === 'A' && r.files.some((p) => p.includes(`design/${f}`))).length}/6 |`);
const scripts = rows.filter((r) => r.condition !== 'A').map((r) => r.files.filter((p) => /design\/(scripts|assets)\//.test(p)).length);
console.log(`\nB and C runs: script or asset files read per run, median ${median(scripts)}`);
