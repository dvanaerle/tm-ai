// The skill's text: links and script paths resolve, and SKILL.md stays within its budget.
import assert from 'node:assert/strict';
import { existsSync, readdirSync, readFileSync, statSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { test } from 'node:test';

const skill = join(import.meta.dirname, '../../skills/tuinmaximaal-design');
const docs = readdirSync(skill, { recursive: true }).filter((f) => f.endsWith('.md')).map((f) => join(skill, f));

test('every relative link in the skill resolves', () => {
    for (const doc of docs) {
        for (const [, target] of readFileSync(doc, 'utf8').matchAll(/\]\(((?!https?:|#)[^)#]+)(?:#[^)]*)?\)/g)) {
            assert.ok(existsSync(join(dirname(doc), target)), `${doc}: ${target}`);
        }
    }
});

test('every script the text names exists', () => {
    for (const doc of docs) {
        for (const [, script] of readFileSync(doc, 'utf8').matchAll(/\bscripts\/([\w/.-]+\.(?:mjs|js))/g)) {
            assert.ok(existsSync(join(skill, 'scripts', script)), `${doc}: scripts/${script}`);
        }
    }
});

test('SKILL.md does not grow (main: 6.2 KB): the rest belongs in a reference, a script or a check', () => {
    assert.ok(statSync(join(skill, 'SKILL.md')).size < 6300, `${statSync(join(skill, 'SKILL.md')).size} bytes`);
});

test('the purchase path is stated once, in SKILL.md: no reference offers a veranda a second buy action', () => {
    for (const doc of docs.filter((d) => !d.endsWith('SKILL.md'))) {
        assert.doesNotMatch(readFileSync(doc, 'utf8'), /add-to-cart \(secondary\)|two actions: the configurator/i, doc);
    }
});
