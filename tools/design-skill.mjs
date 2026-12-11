// The design skills' folders, for the sync, sheet and component tools. A design skill released from experimental/ changes its line here and its paths in the tests.
import { resolve } from 'node:path';

export const skillDir = resolve(import.meta.dirname, '../skills/tuinmaximaal-web-design');
export const emailSkillDir = resolve(import.meta.dirname, '../skills/tuinmaximaal-email');
export const presentSkillDir = resolve(import.meta.dirname, '../skills/tuinmaximaal-present');
