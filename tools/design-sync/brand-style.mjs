#!/usr/bin/env node
/**
 * Copies the web design skill's DESIGN.md › Brand & Style section into the present and email skills'
 * references/design-system.md, so each skill carries the house style in its own zip.
 * Needs no theme: run it after editing the section (npm run design:brand); design:sync runs it too.
 */
import { readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { pathToFileURL } from 'node:url';
import { emailSkillDir, presentSkillDir, skillDir } from '../design-skill.mjs';

const open = '<!-- brand-style: copied from tuinmaximaal-web-design/DESIGN.md by npm run design:brand; edit it there -->';
const close = '<!-- /brand-style -->';

/** The Brand & Style section of a DESIGN.md, from its heading to the next section. */
export const brandStyle = (designMd) => {
    const text = designMd.replace(/\r\n/g, '\n');
    const start = text.indexOf('\n## Brand & Style\n');
    if (start < 0) throw new Error('DESIGN.md has no "## Brand & Style" section');
    const end = text.indexOf('\n## ', start + 1);
    return text.slice(start + 1, end < 0 ? undefined : end).trimEnd();
};

/** The target file with its brand-style region replaced by the section. */
export const withBrandStyle = (target, section) => {
    const text = target.replace(/\r\n/g, '\n');
    const start = text.indexOf(open);
    const end = text.indexOf(close);
    if (start < 0 || end < start) throw new Error(`Region ${open} … ${close} not found`);
    return `${text.slice(0, start + open.length)}\n${section}\n${text.slice(end)}`;
};

export const designPath = join(skillDir, 'DESIGN.md');
export const targets = [join(presentSkillDir, 'references/design-system.md'), join(emailSkillDir, 'references/design-system.md')];

export const syncBrandStyle = (from = designPath) => {
    const section = brandStyle(readFileSync(from, 'utf8'));
    for (const file of targets) writeFileSync(file, withBrandStyle(readFileSync(file, 'utf8'), section));
};

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
    syncBrandStyle();
    console.log(`Brand & Style copied into ${targets.length} skills.`);
}
