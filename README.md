# Tuinmaximaal AI workspace

Agent skills for Tuinmaximaal and Gumax®. Download a zip, upload it, and Claude or ChatGPT uses the skill whenever a task fits.

| Skill | For | In ChatGPT | Download |
| --- | --- | --- | --- |
| [tuinmaximaal-web-design](skills/tuinmaximaal-web-design/SKILL.md) | Prototypes of pages, sections and components from the design system, after an interview and a moodboard | Check every prototype yourself, at desktop and phone width | [zip](https://github.com/dvanaerle/tm-ai/releases/latest/download/tuinmaximaal-web-design.zip) |
| [tuinmaximaal-email](skills/tuinmaximaal-email/SKILL.md) | Paste-ready HTML for Customer Insights newsletters and Magento transactional templates, and the PDFs sent with them | Check every email yourself, at desktop and phone width | [zip](https://github.com/dvanaerle/tm-ai/releases/latest/download/tuinmaximaal-email.zip) |
| [tuinmaximaal-present](skills/tuinmaximaal-present/SKILL.md) | Slide decks (case studies, reports, pitches) and bento sheets of a finished project | Check every deck yourself, at desktop and phone width | [zip](https://github.com/dvanaerle/tm-ai/releases/latest/download/tuinmaximaal-present.zip) |
| [tuinmaximaal-copy](skills/tuinmaximaal-copy/SKILL.md) | Copy in the brand voice: writing, localisation (DE, FR, EN, PL) and review | Works | [zip](https://github.com/dvanaerle/tm-ai/releases/latest/download/tuinmaximaal-copy.zip) |
| [tuinmaximaal-magento-content](skills/tuinmaximaal-magento-content/SKILL.md) | CMS and category pages, PageBuilder images, email templates, campaigns, parity reviews | Works | [zip](https://github.com/dvanaerle/tm-ai/releases/latest/download/tuinmaximaal-magento-content.zip) |
| [apple-hig](skills/apple-hig/SKILL.md) (personal) | Responsive web UX by Apple's Human Interface Guidelines | — | [zip](https://github.com/dvanaerle/tm-ai/releases/latest/download/apple-hig.zip) |

The design skills belong in Claude: it screenshots its own work and fixes the layout, where ChatGPT has no browser.

**Viewing a design:** the chat's file viewer shows a fallback font and no shop photos. Download the HTML and open it in a browser on a computer, online: the theme and the font load from the web, so a phone's preview shows it unstyled.

**Updating:** every change to `skills/` on `main` publishes a [release](https://github.com/dvanaerle/tm-ai/releases/latest); its notes list the zips to upload again. Remove the skill, then upload the new zip.

<details>
<summary><b>Install in Claude</b> (claude.ai or the desktop app)</summary>

A skill the organization shares is already under **Customize → Skills**. For any other:

1. [**Customize → Skills**](https://claude.ai/customize/skills) → **+ Add → Upload skill**.

   ![Customize → Skills, with the Add menu open on Upload skill](docs/install/1-add-upload-skill.png)

2. Drop the zip in **Skill file** → **Upload**.

   ![Upload a skill: drop the zip, then Upload](docs/install/2-drop-zip.png)

Remove: the skill's **⋯ → Remove**.

</details>

<details>
<summary><b>Install in ChatGPT</b></summary>

1. [**Skills**](https://chatgpt.com/skills) → **Add → Upload from your computer**.

   ![ChatGPT Skills, with the Add menu open on Upload from your computer](docs/install/chatgpt-1-add-upload.png)

2. Drop the zip in the box; at **Skill uploaded** → **Done**.

   ![Upload a skill: drop the zip, then Done](docs/install/chatgpt-2-drop-zip.png)

Remove: the skill's **⋯ → Delete**.

</details>

## Maintaining

```
npm install
npx playwright install chromium   # the design skills' browser checks
npm run skills:install            # link skills/ and experimental/ into Claude Code
```

Claude Code loads the organization's copies next to your links; to keep only the links, set `"syncClaudeAiSkills": false` in `~/.claude/settings.json`. Before a PR, run `npm run skills:check` and `npm test`, as CI does.

A skill lives **on trial** in `experimental/` (checked and linked, never released) until a `git mv` moves it to `skills/`:

```mermaid
flowchart LR
  exp["experimental/<br>on trial"] -- "git mv, a row in the table above<br>(+ its paths in tools/design-skill.mjs and the tests, if the tools use it)" --> skills["skills/"]
  skills -- "push to main" --> rel["release<br>one zip per skill"] --> up["upload"]
```

Each skill copies its facts from a source; after the source changes, one step brings it back **in step**:

```mermaid
flowchart LR
  theme["ecom2-m2-magento<br>base theme"] -- "design:sync" --> web["web-design<br>DESIGN.md · theme.css · logo"]
  theme -- "design:sync" --> pe["present: tokens.css · logo<br>email: tokens.css"]
  web -- "Brand & Style<br>design:brand" --> pe
  mjml["tm-mjml"] -- "email:sync" --> email["email<br>Customer Insights kit"]
  xlsx["glossary/ xlsx<br>+ aanvullingen.md"] -- "glossary:build" --> copy["copy<br>glossary"]
```

| When this changes | Do | Details |
| --- | --- | --- |
| The theme | `npm run design:sync -- [themePath]` | [sync.mjs](tools/design-sync/sync.mjs), [SOURCES.md](tools/design-sync/SOURCES.md) |
| DESIGN.md's Brand & Style | `npm run design:brand` | [brand-style.mjs](tools/design-sync/brand-style.mjs) |
| tm-mjml's Header or Footer, the email sections | `npm run email:sync -- [tmMjmlPath]` | [email-sync/sync.mjs](tools/email-sync/sync.mjs) |
| A Figma component | Rebuild its sheet; `npm run sheets -- <sheet>` to look | [FIGMA.md](tools/design-sync/FIGMA.md) |
| A new block from a prototype | `npm run component:add -- <file>.proposal.html` | [add-component.mjs](tools/add-component.mjs) |
| Marketing's word list | Swap the xlsx, `npm run glossary:build` | [glossary.mjs](tools/glossary.mjs) |
| Marketing's brand story, brandbook extension, FAB sheet or social guidelines; Legal's content rules | Update `tuinmaximaal-copy` to match | [references/](skills/tuinmaximaal-copy/references) |
| A skill, before merging | Run its evals | [design](evals/tuinmaximaal-design.md), [copy](evals/tuinmaximaal-copy.md) |
| claude.ai | Run the probe | [probe/README.md](evals/probe/README.md) |
