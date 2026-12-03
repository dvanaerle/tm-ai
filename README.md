# Tuinmaximaal AI workspace

Agent skills for Tuinmaximaal and Gumax®, the tools that keep them in step with the theme, and their evaluations.

## Skills

| Skill | For |
| --- | --- |
| [tuinmaximaal-design](skills/tuinmaximaal-design/SKILL.md) | Design in the house style: web prototypes, emails, print, decks and bento sheets; new designs, feedback rounds and reviews |
| [tuinmaximaal-copy](skills/tuinmaximaal-copy/SKILL.md) | Copy in the house tone of voice, with the word lists |
| [tuinmaximaal-translator](skills/tuinmaximaal-translator/SKILL.md) | Brand-sensitive translation (EN, FR, NL, DE) |
| [tuinmaximaal-asset-path](skills/tuinmaximaal-asset-path/SKILL.md) | Upload paths and filenames for CMS assets |

Install them as links, so the agent always runs this repo's copy:

```
npm install
npm run skills:install                      # into $CLAUDE_CONFIG_DIR/skills or ~/.claude/skills
npm run skills:install -- <skills-dir> ...  # or into the given folders
```

## Design system sync

The `tuinmaximaal-design` skill's DESIGN.md front matter and generated prose regions, its prototype stylesheet (`assets/theme.css`) and its logo come from the Tuinmaximaal `base` theme (Tailwind CSS v4) in the `ecom2-m2-magento` repo. After a theme change, run:

```
npm run design:sync -- [themePath]   # default: ../ecom2-m2-magento/app/design/frontend/Tuinmaximaal/base
```

The sync only reads the theme. It fails when a value quoted in DESIGN.md's prose no longer matches the theme, or when the stylesheet stops compiling.

## Evaluations

[evals/tuinmaximaal-design.md](evals/tuinmaximaal-design.md): fixed prompts per output and the results of each run. Rerun them after a change to the skill.
