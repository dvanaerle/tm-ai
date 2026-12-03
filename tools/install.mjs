#!/usr/bin/env node
/**
 * Links every skill in skills/ into a skills folder, so the agent always runs the maintained copy.
 * An existing link is replaced; an existing real folder is left alone (remove it first).
 *
 * Usage: npm run skills:install -- [skills-dir ...]
 * Default: $CLAUDE_CONFIG_DIR/skills, else ~/.claude/skills.
 */
import { lstatSync, mkdirSync, readdirSync, rmSync, symlinkSync } from 'node:fs';
import { homedir } from 'node:os';
import { join, resolve } from 'node:path';

const source = resolve(import.meta.dirname, '../skills');
const targets = process.argv.slice(2);
if (targets.length === 0) targets.push(join(process.env.CLAUDE_CONFIG_DIR ?? join(homedir(), '.claude'), 'skills'));

const skills = readdirSync(source, { withFileTypes: true }).filter((entry) => entry.isDirectory()).map((entry) => entry.name);
let failed = false;
for (const dir of targets.map((target) => resolve(target))) {
    mkdirSync(dir, { recursive: true });
    for (const skill of skills) {
        const link = join(dir, skill);
        const existing = lstatSync(link, { throwIfNoEntry: false });
        if (existing && !existing.isSymbolicLink()) {
            console.error(`${link} exists and is not a link; remove it first.`);
            failed = true;
            continue;
        }
        if (existing) rmSync(link);
        symlinkSync(join(source, skill), link, 'junction');
        console.log(`Linked ${link} → ${join(source, skill)}`);
    }
}
process.exitCode = failed ? 1 : 0;
