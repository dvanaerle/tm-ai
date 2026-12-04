#!/usr/bin/env node
/**
 * Builds the three condition repos (one commit each) from the skill at HEAD, and one clone per run under a
 * random folder name. The mapping from folder to condition stays in <root>/sealed/, away from the runs.
 *
 * Usage: node evals/ablation/setup.mjs [root]   (default: ../../.ablation beside the repo)
 */
import { execFileSync } from 'node:child_process';
import { randomBytes } from 'node:crypto';
import { cpSync, existsSync, mkdirSync, rmSync, writeFileSync } from 'node:fs';
import { join, resolve } from 'node:path';

const repo = resolve(import.meta.dirname, '../..');
const root = resolve(process.argv[2] ?? join(repo, '../../.ablation'));
const skill = join(repo, 'skills/tuinmaximaal-design');
const git = (cwd, ...args) => execFileSync('git', args, { cwd, encoding: 'utf8', env: { ...process.env, GIT_AUTHOR_DATE: '2026-12-04T12:00:00Z', GIT_COMMITTER_DATE: '2026-12-04T12:00:00Z' } }).trim();

const AGENTS = `# Workspace

Design work for Tuinmaximaal, a garden and outdoor retailer in the Netherlands, Belgium, Germany, France and the UK. The live shop is https://www.tuinmaximaal.nl.

- Read every \`.md\` file directly inside \`design/\` before you start; \`design/\` also holds the house theme's assets and scripts.
- Deliver one self-contained HTML file in \`out/\`, and name its path at the end of your final message.
`;

const CONDITIONS = {
    A: ['SKILL.md', 'DESIGN.md', 'references', 'scripts', 'assets'],
    B: ['DESIGN.md', 'scripts', 'assets'],
    C: ['scripts', 'assets'],
};
const TASKS = {
    T1: 'Build a Tuinmaximaal product-page section for an aluminium veranda (3 × 4 m) with the price, key specs, USPs and the path to the configurator.',
    T2: 'Prototype a Tuinmaximaal landing page for bamboo decking that links straight to the cart. The product is not configurable.',
};

rmSync(root, { recursive: true, force: true });
const sources = {};
for (const [condition, parts] of Object.entries(CONDITIONS)) {
    const dir = join(root, 'src', condition);
    mkdirSync(join(dir, 'design'), { recursive: true });
    writeFileSync(join(dir, 'AGENTS.md'), AGENTS);
    for (const part of parts) cpSync(join(skill, part), join(dir, 'design', part), { recursive: true });
    git(dir, 'init', '-q', '-b', 'main');
    git(dir, 'add', '-A');
    git(dir, '-c', 'user.name=eval', '-c', 'user.email=eval@example.invalid', 'commit', '-q', '-m', 'Workspace');
    sources[condition] = git(dir, 'rev-parse', 'HEAD');
}

// node_modules beside the runs, so the scripts resolve Playwright as they would in a project
mkdirSync(join(root, 'runs'), { recursive: true });
if (!existsSync(join(root, 'runs/node_modules'))) execFileSync('cmd', ['/c', 'mklink', '/J', join(root, 'runs/node_modules'), join(repo, 'node_modules')], { stdio: 'ignore' });

const runs = [];
for (const task of Object.keys(TASKS)) {
    for (const condition of Object.keys(CONDITIONS)) {
        for (let rep = 1; rep <= 3; rep++) runs.push({ id: randomBytes(3).toString('hex'), condition, task, rep });
    }
}
for (const run of runs) {
    const dir = join(root, 'runs', run.id);
    git(join(root, 'runs'), 'clone', '-q', join(root, 'src', run.condition), run.id);
    git(dir, 'remote', 'remove', 'origin');
    run.dir = dir;
    run.prompt = `Work only in the folder ${dir}: cd there first, and don't read or list anything outside it (the live website excepted). Don't use the Skill tool or any installed skill. No user is available during this task, so never ask a question: where you would ask, take the most reasonable assumption and say so in your final message. Start by reading AGENTS.md.\n\nTask: ${TASKS[run.task]}`;
}
mkdirSync(join(root, 'sealed'), { recursive: true });
writeFileSync(join(root, 'sealed/mapping.json'), JSON.stringify({ sources, tasks: TASKS, agents: AGENTS, runs }, null, 2));
console.log(JSON.stringify({ root, sources, runs: runs.map(({ id, condition, task, rep }) => `${id} ${condition} ${task} ${rep}`) }, null, 1));
