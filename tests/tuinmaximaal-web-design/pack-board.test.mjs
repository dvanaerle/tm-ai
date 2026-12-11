// The web design skill's board packing (scripts/pack-board.mjs): every refs/ image, src and data-desktop,
// goes into the file as a data URI, so a chat's file viewer shows it; a missing image stops it.
import assert from 'node:assert/strict';
import { execFileSync } from 'node:child_process';
import { mkdirSync, mkdtempSync, readFileSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { test } from 'node:test';
import { skillDir as skill } from '../../tools/design-skill.mjs';

const png = Buffer.from('iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mP8z8BQDwAEhQGAhKmMIQAAAABJRU5ErkJggg==', 'base64');
const pack = (...args) => execFileSync('node', [join(skill, 'scripts/pack-board.mjs'), ...args], { encoding: 'utf8', stdio: 'pipe' });

function board() {
    const dir = mkdtempSync(join(tmpdir(), 'tm-pack-'));
    mkdirSync(join(dir, 'refs'));
    writeFileSync(join(dir, 'refs/a.png'), png);
    writeFileSync(join(dir, 'refs/b.png'), png);
    return dir;
}

test('pack-board: every refs/ image goes inside the file, links and remote images stay', () => {
    const dir = board();
    writeFileSync(join(dir, 'board.html'), '<figure data-desktop="refs/b.png"><img src="refs/a.png"></figure><img src="refs/a.png"><img src="https://example.com/x.png">');
    pack(join(dir, 'board.html'), '--out', join(dir, 'packed.html'));
    const packed = readFileSync(join(dir, 'packed.html'), 'utf8');
    assert.doesNotMatch(packed, /refs\//);
    assert.equal(packed.match(/="data:image\/(png|webp);base64,/g).length, 3);
    assert.match(packed, /src="https:\/\/example\.com\/x\.png"/);
    assert.match(readFileSync(join(dir, 'board.html'), 'utf8'), /refs\/a\.png/, 'the board itself stays as it was with --out');
});

test('pack-board: a missing image stops it', () => {
    const dir = board();
    writeFileSync(join(dir, 'board.html'), '<img src="refs/gone.png">');
    assert.throws(() => pack(join(dir, 'board.html')), /Missing images: refs\/gone\.png/);
});
