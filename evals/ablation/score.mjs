#!/usr/bin/env node
/**
 * Unblinds and tallies: per-condition medians (PREREGISTRATION.md → Prune rule) and how many A runs opened each
 * skill file. Reads <root>/sealed/{mapping,auto,transcripts-*}.json and <root>/blind/<id>/judge.json.
 *
 * Usage: node evals/ablation/score.mjs [root] [--ranked]
 * Ranked mode reads blind/<task>-judgment-{1,2}.json. Both files contain a ranking
 * of blind IDs from best to worst. The first file also contains scores by blind ID.
 */
import { existsSync, readdirSync, readFileSync } from 'node:fs';
import { join, resolve } from 'node:path';

const args = process.argv.slice(2);
const ranked = args.includes('--ranked');
const root = resolve(args.find((arg) => arg !== '--ranked') ?? join(import.meta.dirname, '../../../../.ablation'));
const read = (file) => JSON.parse(readFileSync(join(root, file), 'utf8'));
const mapping = read('sealed/mapping.json');
const auto = read('sealed/auto.json');
const transcripts = Object.assign({}, ...readdirSync(join(root, 'sealed')).filter((f) => /^transcripts-\d+\.json$/.test(f)).map((f) => read(`sealed/${f}`)));
const median = (values) => {
    const s = [...values].sort((a, b) => a - b);
    return s.length % 2 ? s[(s.length - 1) / 2] : (s[s.length / 2 - 1] + s[s.length / 2]) / 2;
};

const rankedScores = new Map();
if (ranked) {
    for (const task of Object.keys(mapping.tasks)) {
        const ids = mapping.runs.filter((run) => run.task === task).map((run) => auto[run.id]?.blindId);
        if (ids.length !== 9 || ids.some((id) => !id)) throw new Error(`${task} requires nine graded runs`);
        const first = read(`blind/${task}-judgment-1.json`);
        const second = read(`blind/${task}-judgment-2.json`);
        for (const { ranking } of [first, second]) {
            if (ranking.length !== ids.length || !ids.every((id) => ranking.includes(id))) {
                throw new Error(`${task} ranking must include every blind ID once`);
            }
        }
        for (const id of ids) {
            const { J1, J2 } = first.scores[id] ?? {};
            if (![0, 0.5, 1].includes(J1) || ![0, 0.5, 1].includes(J2)) {
                throw new Error(`Missing or invalid J1/J2 for ${id}`);
            }
            const quality = (ranking) => 2 - Math.floor(ranking.indexOf(id) / 3);
            rankedScores.set(id, { J1, J2, Q: (quality(first.ranking) + quality(second.ranking)) / 2 });
        }
    }
}

const judgeColumns = ranked ? ['J1', 'J2', 'Q'] : ['J1', 'J2', 'J3', 'J4'];

const rows = mapping.runs.map((run) => {
    const a = auto[run.id];
    const judgeFile = join(root, 'blind', a.blindId, 'judge.json');
    const j = ranked ? rankedScores.get(a.blindId) : existsSync(judgeFile) ? JSON.parse(readFileSync(judgeFile, 'utf8')) : {};
    const judge = judgeColumns.reduce((sum, k) => sum + (j[k] ?? 0), 0);
    return { ...run, ...a, judge, total: a.auto + judge, j, files: (transcripts[run.id]?.filesRead ?? []).map((p) => p.replace(/\\/g, '/')) };
});

const columns = ['Run', 'Cond', 'Task', 'P1', 'P2', 'P3', 'P4', ...judgeColumns, 'Total'];
const row = (cells) => `| ${cells.join(' | ')} |`;
console.log(row(columns));
console.log(row(columns.map(() => '---')));
for (const r of rows) console.log(row([r.id, r.condition, r.task, r.P1, r.P2, r.P3, r.P4, ...judgeColumns.map((key) => r.j[key] ?? '—'), r.total]));
const med = {};
console.log('\n| Condition | Median | T1 | T2 | Auto | Judge |\n|---|---|---|---|---|---|');
for (const c of ['A', 'B', 'C']) {
    const of = rows.filter((r) => r.condition === c);
    med[c] = median(of.map((r) => r.total));
    console.log(`| ${c} | ${med[c]} | ${median(of.filter((r) => r.task === 'T1').map((r) => r.total))} | ${median(of.filter((r) => r.task === 'T2').map((r) => r.total))} | ${median(of.map((r) => r.auto))} | ${median(of.map((r) => r.judge))} |`);
}
console.log(`\nA − B = ${med.A - med.B} (keep S if ≥ 2) · B − C = ${med.B - med.C} (keep D if ≥ 2) · A − C = ${med.A - med.C}`);

const designDir = join(root, 'src', 'A', 'design');
const skillFiles = readdirSync(designDir, { recursive: true }).map((file) => file.replace(/\\/g, '/')).filter((file) => file.endsWith('.md')).sort();
const fullRuns = rows.filter((r) => r.condition === 'A');
console.log('\n| File | A runs that opened it |\n|---|---|');
for (const f of skillFiles) console.log(`| ${f} | ${fullRuns.filter((r) => r.files.some((p) => p === `design/${f}` || p.endsWith(`/design/${f}`))).length}/${fullRuns.length} |`);
const scripts = rows.filter((r) => r.condition !== 'A').map((r) => r.files.filter((p) => /design\/(scripts|assets)\//.test(p)).length);
console.log(`\nB and C runs: script or asset files read per run, median ${median(scripts)}`);
