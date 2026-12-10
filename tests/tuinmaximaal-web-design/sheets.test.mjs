// The component-sheet gallery (tools/sheets.mjs) builds from the prototype skeleton; a skeleton change broke it
// unnoticed once (its <header> became the HEADER marker).
import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { test } from 'node:test';

const root = join(import.meta.dirname, '../..');

test('sheets.mjs builds one sheet with the logo bar and each of its blocks', () => {
    const run = spawnSync('node', [join(root, 'tools/sheets.mjs'), 'button'], { cwd: root, encoding: 'utf8' });
    assert.equal(run.status, 0, run.stderr);
    const html = readFileSync(join(root, 'tmp/components/button.html'), 'utf8');
    assert.match(html, /<header class="bg-header">[\s\S]*?<svg class="h-11 w-auto"[\s\S]*?<\/header>/);
    assert.match(html, />button-primary<\/p>/);
});
