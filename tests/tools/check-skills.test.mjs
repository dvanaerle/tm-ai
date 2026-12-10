// tools/check-skills.mjs gates every release. A colon-space in an unquoted description is not valid YAML, which
// claude.ai's upload refuses; apple-hig and tuinmaximaal-copy carried one until the check parsed strictly (#53).
import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import { mkdirSync, mkdtempSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { test } from 'node:test';

const check = join(import.meta.dirname, '../../tools/check-skills.mjs');
const skillWith = (description) => {
    const root = mkdtempSync(join(tmpdir(), 'tm-check-skills-'));
    mkdirSync(join(root, 'demo'));
    writeFileSync(join(root, 'demo/SKILL.md'), `---\nname: demo\ndescription: ${description}\n---\n\n# Demo\n`);
    return spawnSync('node', [check, root], { encoding: 'utf8' });
};

test('a colon-space in an unquoted description fails the check; the same text quoted passes', () => {
    const unquoted = skillWith('Copy in the brand voice: writing and review.');
    assert.equal(unquoted.status, 1);
    assert.match(unquoted.stderr, /^demo: front matter is not valid YAML/m);

    const quoted = skillWith('"Copy in the brand voice: writing and review."');
    assert.equal(quoted.status, 0, quoted.stderr);
    assert.match(quoted.stdout, /All skills pass\./);
});
