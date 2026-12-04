# Tuinmaximaal AI workspace

Agent skills for Tuinmaximaal and Gumax®, the tools that keep them in step with the theme, and their evaluations.

## Skills

| Skill | For | Download |
| --- | --- | --- |
| [tuinmaximaal-design](skills/tuinmaximaal-design/SKILL.md) | Design in the house style: web prototypes, emails, print, decks and bento sheets; new designs, feedback rounds and reviews | [zip](https://github.com/dvanaerle/tm-ai/releases/latest/download/tuinmaximaal-design.zip) |
| [tuinmaximaal-copy](skills/tuinmaximaal-copy/SKILL.md) | Copy in the brand voice: writing, localisation (DE, FR, EN, PL terms) and review; web, SEO, UX copy, social and webcare | [zip](https://github.com/dvanaerle/tm-ai/releases/latest/download/tuinmaximaal-copy.zip) |
| [tuinmaximaal-magento-content](skills/tuinmaximaal-magento-content/SKILL.md) | CMS and category pages, localisation, PageBuilder images and upload paths, email templates, campaigns, SEO/CRO and parity reviews | [zip](https://github.com/dvanaerle/tm-ai/releases/latest/download/tuinmaximaal-magento-content.zip) |
| [apple-hig](skills/apple-hig/SKILL.md) (personal) | Responsive web design and reviews by Apple’s Human Interface Guidelines | [zip](https://github.com/dvanaerle/tm-ai/releases/latest/download/apple-hig.zip) |

## Install

Claude uses an installed skill whenever a task fits. One the organization shares is already under **Customize → Skills**. For any other, in claude.ai or the desktop app:

1. Download its zip from the table above.
2. Open [**Customize → Skills**](https://claude.ai/customize/skills), then **+ Add → Upload skill**.

   ![Customize → Skills, with the Add menu open on Upload skill](docs/install/1-add-upload-skill.png)

3. Drop the zip in **Skill file** and click **Upload**.

   ![Upload a skill: drop the zip, then Upload](docs/install/2-drop-zip.png)

Each change on `main` publishes a [release](https://github.com/dvanaerle/tm-ai/releases/latest) whose notes list the changed zips. To update, take the skill's **⋯ → Remove**, then upload the new zip.

**Working on the skills (Claude Code):** link them, so the agent runs this repo's copy:

```
npm install
npx playwright install chromium   # once: the browser for the design skill's checks
npm run skills:install            # links into ~/.claude/skills, or the folders you pass
npm run skills:check              # the upload rules the release checks too
```

The organization's copies load next to your links. To keep only the links, set `"syncClaudeAiSkills": false` in `~/.claude/settings.json`.

## Design system sync

`tuinmaximaal-design` takes its DESIGN.md tokens, stylesheet (`assets/theme.css`) and logo from the `base` theme in `ecom2-m2-magento`. After a theme change, run:

```
npm run design:sync -- [themePath]   # default: ../ecom2-m2-magento/app/design/frontend/Tuinmaximaal/base
```

## Component sheets

`tuinmaximaal-design`'s markup lives in its `components/*.html` and `pages/*.html`, one sheet per reusable unit. Classes the theme lacks go in `tools/design-sync/components.css` (shared) or `tools/design-sync/components/<sheet>.css`; the sync merges them into `assets/theme.css`.

```
npm run sheets [-- <sheet>]                     # gallery in tmp/components/
npm run component:add -- <file>.proposal.html   # add a block proposed in a design session
```

Ask a design session anywhere to add a component, section or pattern to the skill and it writes a proposal file; in Claude Code on this repo, "add this proposal" adds it and opens a PR.

Left out of DESIGN.md on purpose:

- **Font sizes `text-6.5` and `text-7.5` to `text-15`**, and **`aspect-11/5`**: the cheatsheet lists them, but `tokens.css` doesn't define them, so they don't compile.
- **PageBuilder and content-type styles** and **module skins** (Amasty, Mirasvit, Fancybox, Swiper, the bamboo decking calculator): out of scope; their colours are covered as tokens.
- **Image utilities** (`bg-right-arrow`, `bg-close`, `bg-search`, the `content-chevron` family): they point at theme image files a prototype can't load.
- **New tokens:** the dev rules allow one only after agreement with the DEV/FED lead, recorded in the cheatsheet.

## Brand sources and glossary

`tuinmaximaal-copy` follows Marketing-Branding's brand story, brandbook extension, FAB sheet and social guidelines, and Legal's content rules. When one changes, update the skill to match.

For a new word list from Marketing, replace the `.xlsx` in `glossary/` (keep one file there) and run `npm run glossary:build`. [`glossary/aanvullingen.md`](glossary/aanvullingen.md) holds the brand and product terms the list lacks or gets wrong; delete a row once the build reports the list has caught up.

## Evaluations

[evals/tuinmaximaal-design.md](evals/tuinmaximaal-design.md) and [evals/tuinmaximaal-copy.md](evals/tuinmaximaal-copy.md): fixed prompts per skill, when to run them, and each run's results.
