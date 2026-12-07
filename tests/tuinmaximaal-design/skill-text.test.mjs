// The skill's text: links and script paths resolve, and SKILL.md stays within its budget.
// Runs on the released skill and on its experimental rework.
import assert from 'node:assert/strict';
import { existsSync, readdirSync, readFileSync, statSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { test } from 'node:test';

const root = join(import.meta.dirname, '../..');
// The design skills wherever they live, released (skills/) or on trial (experimental/), so a release moves no test
const design = { 'tuinmaximaal-design': 'SKILL.md', 'tuinmaximaal-web-design': 'SKILL.md', 'tuinmaximaal-email': undefined, 'tuinmaximaal-present': undefined };
const skills = ['skills', 'experimental']
    .flatMap((folder) => Object.keys(design).map((name) => ({ dir: `${folder}/${name}`, purchasePath: design[name] })))
    .filter(({ dir }) => existsSync(join(root, dir)));

for (const { dir, purchasePath } of skills) {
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

    test(`${dir}: SKILL.md does not grow (main: 6.2 KB): the rest belongs in a reference, a script or a check`, () => {
        assert.ok(statSync(join(skill, 'SKILL.md')).size < 6300, `${statSync(join(skill, 'SKILL.md')).size} bytes`);
    });

    if (purchasePath) test(`${dir}: the purchase path is stated once, in ${purchasePath}: no reference offers a veranda a second buy action`, () => {
        for (const doc of docs.filter((d) => !d.endsWith(purchasePath))) {
            assert.doesNotMatch(readFileSync(doc, 'utf8'), /add-to-cart \(secondary\)|two actions: the configurator/i, doc);
        }
    });
}
