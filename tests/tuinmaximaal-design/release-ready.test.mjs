// Releasing the web design skill is a git mv to skills/, the one path in tools/design-skill.mjs, and deleting the
// old skill: nothing outside the old skill's folder may still reach into it. evals/ keeps its history.
import assert from 'node:assert/strict';
import { existsSync, readdirSync, readFileSync, statSync } from 'node:fs';
import { join, relative, sep } from 'node:path';
import { test } from 'node:test';

const root = join(import.meta.dirname, '../..');
const old = ['skills', 'tuinmaximaal-design'].join('/');
// The README's skills table lists the released skill until the switch-over
const allowed = (file, line) => file === 'README.md' && line.startsWith('| [tuinmaximaal-design](');

const walk = (path) => {
    if (!existsSync(path)) return [];
    if (statSync(path).isFile()) return [path];
    return readdirSync(path).filter((name) => name !== 'node_modules').flatMap((name) => walk(join(path, name)));
};

test('nothing outside the old design skill points into it', () => {
    const files = ['tools', 'tests', 'experimental', '.github', 'package.json', 'README.md'].flatMap((path) => walk(join(root, path)));
    const hits = [];
    for (const path of files.filter((f) => /\.(?:mjs|js|json|md|html|ya?ml|css)$/.test(f))) {
        const file = relative(root, path).split(sep).join('/');
        readFileSync(path, 'utf8').split('\n').forEach((line, i) => {
            if (line.includes(old) && !allowed(file, line)) hits.push(`${file}:${i + 1}`);
        });
    }
    assert.deepEqual(hits, []);
});
