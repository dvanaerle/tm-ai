# Tuinmaximaal AI workspace

Agent skills for Tuinmaximaal and Gumax®, the tools that keep them in step with the theme, and their evaluations.

## Skills

| Skill | For | Download |
| --- | --- | --- |
| [tuinmaximaal-design](skills/tuinmaximaal-design/SKILL.md) | Design in the house style: web prototypes, emails, print, decks and bento sheets; new designs, feedback rounds and reviews | [zip](https://github.com/dvanaerle/tm-ai/releases/latest/download/tuinmaximaal-design.zip) |
| [tuinmaximaal-copy](skills/tuinmaximaal-copy/SKILL.md) | Copy in the brand voice: writing, localisation (DE, FR, EN, PL terms) and review; web, SEO, UX copy, social and webcare | [zip](https://github.com/dvanaerle/tm-ai/releases/latest/download/tuinmaximaal-copy.zip) |
| [tuinmaximaal-magento-content](skills/tuinmaximaal-magento-content/SKILL.md) | CMS and category pages, localisation, PageBuilder images and upload paths, email templates, campaigns, SEO/CRO and parity reviews | [zip](https://github.com/dvanaerle/tm-ai/releases/latest/download/tuinmaximaal-magento-content.zip) |
| [apple-hig](skills/apple-hig/SKILL.md) (personal) | Responsive web design and reviews by Apple’s Human Interface Guidelines | [zip](https://github.com/dvanaerle/tm-ai/releases/latest/download/apple-hig.zip) |

`tuinmaximaal-magento-content` replaces `tuinmaximaal-asset-path`: install it first, then turn the old skill off or unlink it.

## Install

A skill the organization already shares shows under **Customize → Skills** as created by Tuinmaximaal; Claude uses it when a task fits. Any other skill, in claude.ai or the desktop app:

1. Download its zip from the table above.
2. Open [**Customize → Skills**](https://claude.ai/customize/skills), then **+ Add → Upload skill**.

   ![Customize → Skills, with the Add menu open on Upload skill](docs/install/1-add-upload-skill.png)

3. Drop the zip in **Skill file** and click **Upload**.

   ![Upload a skill: drop the zip, then Upload](docs/install/2-drop-zip.png)

To update, take the skill's **⋯ → Remove**, then upload the new zip. Each change on `main` publishes a [release](https://github.com/dvanaerle/tm-ai/releases/latest) whose notes list the zips that changed.

**Organization owner (Team plan):** share a skill with everyone, in claude.ai, the desktop app and Claude Code, under **Organization settings → Plugins & skills**:

- New skill: **Add → Upload a skill**, and pick the zip.
- Update: open the skill in **Inventory** → **Upload new version**. **Version history** on the same page rolls back.
- For `tuinmaximaal-design`, under **Organization settings → Capabilities**, set network egress to package managers plus specific domains, and add the shop domains (`tuinmaximaal.nl`, the other countries, `gumax.nl`). The skill then fetches the live page and its product photos itself; without them it asks for screenshots and draws photo placeholders.

**Working on the skills (Claude Code):** link them, so the agent runs this repo's copy:

```
npm install
npx playwright install chromium            # once: the browser for the design skill's checks
npm run skills:install                      # into $CLAUDE_CONFIG_DIR/skills or ~/.claude/skills
npm run skills:install -- <skills-dir> ...  # or into the given folders
npm run skills:check                        # the upload rules the release checks too
```

The organization's copies load next to your links. To keep only the links, set `"syncClaudeAiSkills": false` in `~/.claude/settings.json`.

## Design system sync

The `tuinmaximaal-design` skill's DESIGN.md front matter and generated prose regions, its prototype stylesheet (`assets/theme.css`) and its logo come from the Tuinmaximaal `base` theme (Tailwind CSS v4) in the `ecom2-m2-magento` repo. After a theme change, run:

```
npm run design:sync -- [themePath]   # default: ../ecom2-m2-magento/app/design/frontend/Tuinmaximaal/base
```

The sync only reads the theme. It fails when a value quoted in DESIGN.md's prose or a component sheet no longer matches the theme, when a sheet uses a class that produces no CSS, or when the stylesheet stops compiling.

## Component sheets

The skill's canonical markup lives in `skills/tuinmaximaal-design/components/*.html` and `pages/*.html`, one sheet per reusable unit, with a `<!-- COMPONENT: name -->` marker per variant or state; DESIGN.md references them as `` `@components/x.html` ``. Classes the theme lacks live in `tools/design-sync/components.css` (shared) and `tools/design-sync/components/<sheet>.css`; the sync merges them into `assets/theme.css`.

```
npm run sheets [-- <sheet>]              # viewable gallery in tmp/components/ (index.html, or <sheet>.html)
npm run component:add -- <file>.proposal.html   # add a block proposed in a design session
```

Ask a design session in any environment to add a component, section or pattern to the skill, and it writes a proposal file (`references/iterate.md` → Proposals for the skill). In a Claude Code session on this repo, "add this proposal" runs `component:add`, adds the when-to-use line to DESIGN.md, and opens a PR. `skills:check` fails on a broken sheet or `@`-reference, or a sheet DESIGN.md doesn't reference.

Left out of DESIGN.md on purpose, after checking the StyleGuide module, `tailwind.cheatsheet.md`, `tailwind.dev.rules.md`, `tailwind.spacing.md`, `tokens.css` and the component CSS:

- **Font sizes `text-6.5` and `text-7.5` to `text-15`**, and **`aspect-11/5`**: the cheatsheet lists them, but `tokens.css` doesn't define them, so they don't compile.
- **PageBuilder and content-type styles** and **module skins** (Amasty, Mirasvit, Fancybox, Swiper, the bamboo decking calculator): out of scope; their colours are covered as tokens.
- **Image utilities** (`bg-right-arrow`, `bg-close`, `bg-search`, the `content-chevron` family): they point at theme image files a prototype can't load.
- **New tokens:** the dev rules allow one only after agreement with the DEV/FED lead, recorded in the cheatsheet.

## Brand sources and glossary

The `tuinmaximaal-copy` skill follows Marketing-Branding's documents: the brand story, the brandbook extension, the FAB sheet, the social guidelines and Legal's content rules. When Marketing publishes a new version, update the skill's SKILL.md and references to match.

The glossaries in `skills/tuinmaximaal-copy/references/glossary/` are generated. To update them, replace the `.xlsx` in `glossary/` with Marketing's newest word list (keep one file there) and run:

```
npm run glossary:build
```

[`glossary/aanvullingen.md`](glossary/aanvullingen.md) holds corrections and webshop terms the word list lacks: brand and product terms only. The build warns when the word list has caught up with a row; delete that row then.

## Evaluations

[evals/tuinmaximaal-design.md](evals/tuinmaximaal-design.md) and [evals/tuinmaximaal-copy.md](evals/tuinmaximaal-copy.md): fixed prompts per skill and the results of each run. Rerun them after a change to the skill.
