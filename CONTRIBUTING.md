# Maintaining the skills

```
npm install
npx playwright install chromium   # the design skills' browser checks
npm run skills:install            # link skills/ and experimental/ into Claude Code
```

Claude Code loads the organization's copies next to your links; to keep only the links, set `"syncClaudeAiSkills": false` in `~/.claude/settings.json`.

A skill **on trial** goes in `experimental/`: checked and linked, never released.

| When this changes | Do | Details |
| --- | --- | --- |
| The theme | `npm run design:sync` | [sync.mjs](tools/design-sync/sync.mjs), [SOURCES.md](tools/design-sync/SOURCES.md) |
| DESIGN.md's Brand & Style | `npm run design:brand` | [brand-style.mjs](tools/design-sync/brand-style.mjs) |
| tm-mjml's Header or Footer, the email sections | `npm run email:sync` | [email-sync/sync.mjs](tools/email-sync/sync.mjs) |
| A Figma component | Rebuild its sheet, check it with `npm run sheets` | [FIGMA.md](tools/design-sync/FIGMA.md) |
| A new block from a prototype | `npm run component:add -- <file>.proposal.html` | [add-component.mjs](tools/add-component.mjs) |
| Marketing's word list | Swap the xlsx, `npm run glossary:build` | [glossary.mjs](tools/glossary.mjs) |
| Marketing's brand story, brandbook extension, FAB sheet or social guidelines; Legal's content rules | Update `tuinmaximaal-copy` to match | [references/](skills/tuinmaximaal-copy/references) |
| A skill, before merging | Run its evals | [design](evals/tuinmaximaal-design.md), [copy](evals/tuinmaximaal-copy.md) |
