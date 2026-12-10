// DESIGN.md › Brand & Style and its copies in the present and email skills (tools/design-sync/brand-style.mjs).
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { relative } from 'node:path';
import { test } from 'node:test';
import { brandStyle, designPath, targets, withBrandStyle } from '../../tools/design-sync/brand-style.mjs';

test('takes the section from its heading to the next one', () => {
    const md = '# System\n\n## Brand & Style\n\n- **Green** is structure.\n\n## Colors\n\nMore.\n';
    assert.equal(brandStyle(md), '## Brand & Style\n\n- **Green** is structure.');
});

test('refuses a DESIGN.md without the section, and a target without the region', () => {
    assert.throws(() => brandStyle('# System\n\n## Colors\n'), /Brand & Style/);
    assert.throws(() => withBrandStyle('# Design system\n', '## Brand & Style'), /not found/);
});

const section = brandStyle(readFileSync(designPath, 'utf8'));
for (const file of targets) {
    test(`${relative(process.cwd(), file)} carries DESIGN.md's Brand & Style as it stands`, () => {
        const text = readFileSync(file, 'utf8').replace(/\r\n/g, '\n');
        assert.equal(withBrandStyle(text, section), text, 'out of date: run npm run design:brand');
    });
}
