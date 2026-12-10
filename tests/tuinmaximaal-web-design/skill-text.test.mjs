// The skill's text: links and script paths resolve.
// Runs on every design skill.
import assert from 'node:assert/strict';
import { existsSync, readdirSync, readFileSync } from 'node:fs';
import { dirname, join, relative, sep } from 'node:path';
import { test } from 'node:test';

const root = join(import.meta.dirname, '../..');
// The design skills wherever they live, released (skills/) or on trial (experimental/), so a release moves no test
const design = ['tuinmaximaal-web-design', 'tuinmaximaal-email', 'tuinmaximaal-present'];
const skills = ['skills', 'experimental']
    .flatMap((folder) => design.map((name) => `${folder}/${name}`))
    .filter((dir) => existsSync(join(root, dir)));

// A link into a sibling skill (../tuinmaximaal-web-design/DESIGN.md) resolves wherever that skill lives here: installed,
// skills:install links every skill side by side.
const sibling = (skill, path) => {
    const rel = relative(dirname(skill), path);
    return !rel.startsWith('..') && ['skills', 'experimental'].some((folder) => existsSync(join(root, folder, rel)));
};

for (const dir of skills) {
    const skill = join(root, dir);
    const docs = readdirSync(skill, { recursive: true }).filter((f) => f.endsWith('.md')).map((f) => join(skill, f));

    test(`${dir}: every relative link resolves`, () => {
        for (const doc of docs) {
            for (const [, target] of readFileSync(doc, 'utf8').matchAll(/\]\(((?!https?:|#)[^)#]+)(?:#[^)]*)?\)/g)) {
                const path = join(dirname(doc), target);
                assert.ok(existsSync(path) || (relative(skill, path).startsWith(`..${sep}`) && sibling(skill, path)), `${doc}: ${target}`);
            }
        }
    });

    test(`${dir}: every script the text names exists`, () => {
        for (const doc of docs) {
            for (const [, script] of readFileSync(doc, 'utf8').matchAll(/\bscripts\/([\w/.-]+\.(?:mjs|js))/g)) {
                assert.ok(existsSync(join(skill, 'scripts', script)), `${doc}: scripts/${script}`);
            }
        }
    });
}
