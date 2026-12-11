# Tuinmaximaal AI workspace

Agent skills for Tuinmaximaal and Gumax®, the tools that keep them in step with the theme, and their evaluations.

## Skills

| Skill | For | Download |
| --- | --- | --- |
| [tuinmaximaal-web-design](skills/tuinmaximaal-web-design/SKILL.md) | Web pages, sections and components in the design system: an interview, a moodboard, then prototypes built from the component sheets, and feedback rounds | [zip](https://github.com/dvanaerle/tm-ai/releases/latest/download/tuinmaximaal-web-design.zip) |
| [tuinmaximaal-email](skills/tuinmaximaal-email/SKILL.md) | Marketing emails for Dynamics 365 Customer Insights and transactional templates for Magento, from a brief to a review page and paste-ready HTML; works without Node | [zip](https://github.com/dvanaerle/tm-ai/releases/latest/download/tuinmaximaal-email.zip) |
| [tuinmaximaal-present](skills/tuinmaximaal-present/SKILL.md) | Presentations in the house style: slide decks (case studies, reports, pitches) and bento sheets of what a finished project delivered | [zip](https://github.com/dvanaerle/tm-ai/releases/latest/download/tuinmaximaal-present.zip) |
| [tuinmaximaal-copy](skills/tuinmaximaal-copy/SKILL.md) | Copy in the brand voice: writing, localisation (DE, FR, EN, PL terms) and review; web, SEO, UX copy, social and webcare | [zip](https://github.com/dvanaerle/tm-ai/releases/latest/download/tuinmaximaal-copy.zip) |
| [tuinmaximaal-magento-content](skills/tuinmaximaal-magento-content/SKILL.md) | CMS and category pages, localisation, PageBuilder images and upload paths, email templates, campaigns, SEO/CRO and parity reviews | [zip](https://github.com/dvanaerle/tm-ai/releases/latest/download/tuinmaximaal-magento-content.zip) |
| [apple-hig](skills/apple-hig/SKILL.md) (personal) | Responsive web design and reviews by Apple’s Human Interface Guidelines | [zip](https://github.com/dvanaerle/tm-ai/releases/latest/download/apple-hig.zip) |

## Install

Claude and ChatGPT use an installed skill whenever a task fits. Download its zip from the table above, then upload it. Each change on `main` publishes a [release](https://github.com/dvanaerle/tm-ai/releases/latest) whose notes list the changed zips; to update, delete the skill and upload the new zip.

- **Claude or ChatGPT:** `tuinmaximaal-copy` and `tuinmaximaal-magento-content` work in both. For `tuinmaximaal-web-design` and `tuinmaximaal-present`, use Claude: it screenshots its own work and fixes the layout. ChatGPT runs their scripts but has no browser, so check every prototype and deck yourself at desktop and phone width.
- **Viewing a design:** Claude's and ChatGPT's file viewers show a fallback font instead of ArticulatCF and leave out the shop's photos. For the true look, download the HTML and open it in a browser on a computer, online: the theme and the font load from the web, so a phone's file preview shows it unstyled.

<details>
<summary><b>Claude</b> (claude.ai or the desktop app)</summary>

A skill the organization shares is already under **Customize → Skills**. For any other:

1. Open [**Customize → Skills**](https://claude.ai/customize/skills), then **+ Add → Upload skill**.

   ![Customize → Skills, with the Add menu open on Upload skill](docs/install/1-add-upload-skill.png)

2. Drop the zip in **Skill file** and click **Upload**.

   ![Upload a skill: drop the zip, then Upload](docs/install/2-drop-zip.png)

To delete: the skill's **⋯ → Remove**.

</details>

<details>
<summary><b>ChatGPT</b></summary>

1. Open [**Skills**](https://chatgpt.com/skills), then **Add → Upload from your computer**.

   ![ChatGPT Skills, with the Add menu open on Upload from your computer](docs/install/chatgpt-1-add-upload.png)

2. Drop the zip in the box. Once it says **Skill uploaded**, click **Done**.

   ![Upload a skill: drop the zip, then Done](docs/install/chatgpt-2-drop-zip.png)

To delete: the skill's **⋯ → Delete**.

</details>

<details>
<summary><b>Claude Code</b>, from this repo</summary>

To work on the skills, link them, so the agent runs this repo's copy:

```
npm install
npx playwright install chromium   # once: the browser for the design skills' checks
npm run skills:install            # links into ~/.claude/skills, or the folders you pass
npm run skills:check              # the upload rules the release checks too
```

The organization's copies load next to your links. To keep only the links, set `"syncClaudeAiSkills": false` in `~/.claude/settings.json`.

</details>

## Experimental

Skills on trial live in `experimental/`: held to the same checks, linked by `skills:install`, not released. Releasing one is a `git mv` of its folder to `skills/`, plus its paths in [`tools/design-skill.mjs`](tools/design-skill.mjs) and the tests if the tools use it.

## Design system sync

The web design skill takes its DESIGN.md tokens, stylesheet (`assets/theme.css`) and logo from the `base` theme in `ecom2-m2-magento`, and the present skill its `assets/tokens.css` (shared with the email skill) and `logo.svg` (the present scripts need Node and Playwright, which claude.ai has). After a theme change, run:

```
npm run design:sync -- [themePath]   # default: ../ecom2-m2-magento/app/design/frontend/Tuinmaximaal/base
```

DESIGN.md's Brand & Style section is the house style on every medium; the present and email skills carry a copy in their `references/design-system.md`, so each zip works alone. After editing the section, run `npm run design:brand` (no theme needed); `npm test` fails until the copies match.

The email skill's Customer Insights kit (`assets/customer-insights/`: the frame and the sections) is compiled from the Dynamics marketing Header and Footer in `tm-mjml` and the sections in [`tools/email-sync/sections.mjml`](tools/email-sync/sections.mjml); the frame's images are copied from `tm-mjml/img/` by the id in their library URL ([`tools/email-sync/frame-images.json`](tools/email-sync/frame-images.json)), so the skill's preview shows them offline. After a change to any of these (a new library URL means a new id in that file), run the line below and look at `tmp/email-kit.html` at 600 and 375px:

```
npm run email:sync -- [tmMjmlPath]   # default: ../tm-mjml
```

## Component sheets

The web design skill's markup lives in its `components/*.html` and `pages/*.html`, one sheet per reusable unit. Classes the theme lacks go in `tools/design-sync/components.css` (shared) or `tools/design-sync/components/<sheet>.css`; the sync merges them into `assets/theme.css`.

```
npm run sheets [-- <sheet>]                     # gallery in tmp/components/
npm run component:add -- <file>.proposal.html   # add a proposed block (format in tools/add-component.mjs)
```

When Figma changes a component, rebuild its sheet with [tools/design-sync/FIGMA.md](tools/design-sync/FIGMA.md). Where each sheet comes from, and the theme notes the skill leaves out, is in [tools/design-sync/SOURCES.md](tools/design-sync/SOURCES.md).

Left out of DESIGN.md on purpose:

- **Font sizes `text-6.5` and `text-7.5` to `text-15`**, and **`aspect-11/5`**: the cheatsheet lists them, but `tokens.css` doesn't define them, so they don't compile.
- **PageBuilder and content-type styles** and **module skins** (Amasty, Mirasvit, Fancybox, Swiper, the bamboo decking calculator): out of scope; their colours are covered as tokens.
- **Image utilities** (`bg-right-arrow`, `bg-close`, `bg-search`, the `content-chevron` family): they point at theme image files a prototype can't load.
- **New tokens:** the dev rules allow one only after agreement with the DEV/FED lead, recorded in the cheatsheet.

## Brand sources and glossary

`tuinmaximaal-copy` follows Marketing-Branding's brand story, brandbook extension, FAB sheet and social guidelines, and Legal's content rules. When one changes, update the skill to match.

For a new word list from Marketing, replace the `.xlsx` in `glossary/` (keep one file there) and run `npm run glossary:build`. [`glossary/aanvullingen.md`](glossary/aanvullingen.md) holds the brand and product terms the list lacks or gets wrong; delete a row once the build reports the list has caught up.

## Evaluations

[evals/tuinmaximaal-design.md](evals/tuinmaximaal-design.md) (the web design, present and email skills) and [evals/tuinmaximaal-copy.md](evals/tuinmaximaal-copy.md): fixed prompts per skill, when to run them, and each run's results.
