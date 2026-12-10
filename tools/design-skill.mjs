// The design skills' folders, for the sync, sheet and component tools. Releasing the email skill moves its folder and changes its line.
import { resolve } from 'node:path';

export const skillDir = resolve(import.meta.dirname, '../skills/tuinmaximaal-web-design');
export const emailSkillDir = resolve(import.meta.dirname, '../experimental/tuinmaximaal-email');
export const presentSkillDir = resolve(import.meta.dirname, '../skills/tuinmaximaal-present');
