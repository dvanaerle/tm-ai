// The skill's text: links and script paths resolve.
// Runs on the released skill and on its experimental rework.
import assert from 'node:assert/strict';
import { existsSync, readdirSync, readFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { test } from 'node:test';

const root = join(import.meta.dirname, '../..');
// The design skills wherever they live, released (skills/) or on trial (experimental/), so a release moves no test
const design = ['tuinmaximaal-design', 'tuinmaximaal-web-design', 'tuinmaximaal-email', 'tuinmaximaal-present'];
const skills = ['skills', 'experimental']
    .flatMap((folder) => design.map((name) => `${folder}/${name}`))
    .filter((dir) => existsSync(join(root, dir)));

for (const dir of skills) {
    const skill = join(root, dir);
    const docs = readdirSync(skill, { recursive: true }).filter((f) => f.endsWith('.md')).map((f) => join(skill, f));

    test(`${dir}: every relative link resolves`, () => {
        for (const doc of docs) {
            for (const [, target] of readFileSync(doc, 'utf8').matchAll(/\]\(((?!https?:|#)[^)#]+)(?:#[^)]*)?\)/g)) {
                assert.ok(existsSync(join(dirname(doc), target)), `${doc}: ${target}`);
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
